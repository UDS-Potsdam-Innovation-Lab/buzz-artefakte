import 'dart:convert';

import 'package:buzz_extension_api/buzz_extension_api.dart';
import 'package:buzz_extension_api/testing.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:uds_tickets/src/boards_page.dart';

final _me = ExtensionIdentity(pubkey: 'a' * 64, relayUrl: 'wss://uds.example');

/// CollabHub mit einem Board im Kanal `c1`.
class _Server {
  final tickets = <Map<String, Object?>>[
    {
      'id': 'raaaaaa1111',
      'Name': 'Beamer bestellen',
      'Status': 'Offen',
      'Zuständig': 'Mia',
      '_seite': 'Bis Freitag',
    },
    {
      'id': 'rbbbbbb2222',
      'Name': 'Angebot holen',
      'Status': 'Erledigt',
      'Übergeordnet': '#aaaaaa',
    },
  ];
  http.Response? login;
  var expireOnce = false;
  var logins = 0;
  String? relay;

  http.Client client() => MockClient((request) async {
    Object? body;
    if (request.body.isNotEmpty) body = jsonDecode(request.body);
    switch (request.url.path) {
      case '/api/nostr/challenge':
        return _json({'challenge': 'c', 'secret': 's', 'origin': 'o'});
      case '/api/nostr/login':
        logins++;
        final event = (body! as Map)['event'] as Map;
        expect((body as Map)['secret'], 's');
        expect(event['content'], isNot(contains('"s"')));
        return login ??
            _json({
              'token': 'nt_$logins',
              'person': {'name': 'Mia', 'kind': 'human'},
            });
    }
    if (expireOnce) {
      expireOnce = false;
      return _json({'error': 'abgelaufen'}, 401);
    }
    expect(request.headers['authorization'], 'Bearer nt_$logins');
    if (request.url.path == '/api/buzz/docs') {
      relay = request.url.queryParameters['relay'];
      return _json({
        'docs': [
          {'id': 'd1', 'channel': 'c1', 'title': 'Tickets'},
          {'id': 'd2', 'channel': 'c2', 'title': 'Inventar'},
        ],
        'hidden': 1,
      });
    }
    final args = (body! as Map)['args'] as Map;
    for (final op in (args['ops'] as List?) ?? const []) {
      final values = Map<String, Object?>.from((op as Map)['values'] as Map);
      op['op'] == 'add'
          ? tickets.add({'id': 'rcccccc3333', ...values})
          : tickets.firstWhere((t) => t['id'] == op['record']).addAll(values);
    }
    return _json({
      'text': jsonEncode({
        'felder': [
          {
            'name': 'Status',
            'options': ['Offen', 'In Arbeit', 'Erledigt'],
          },
        ],
        'eintraege': tickets,
      }),
      'isError': false,
    });
  });

  static http.Response _json(Object value, [int status = 200]) =>
      http.Response.bytes(
        utf8.encode(jsonEncode(value)),
        status,
        headers: {'content-type': 'application/json; charset=utf-8'},
      );
}

Future<FakeExtensionHost> _open(WidgetTester tester, _Server server) async {
  final host = FakeExtensionHost(identity: _me);
  await tester.pumpWidget(
    MaterialApp(
      home: Scaffold(
        body: BoardsPage(host: host, createClient: server.client),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return host;
}

void main() {
  testWidgets('vom Kanal zum Ticket: lesen, Status ändern, neu anlegen', (
    tester,
  ) async {
    final server = _Server();
    final host = await _open(tester, server);
    expect(server.relay, 'wss://uds.example');
    expect(host.published.single.kind, 30078);
    host.subscriptions.single.add(
      ExtensionEvent(
        id: '1' * 64,
        pubkey: 'b' * 64,
        kind: 39000,
        createdAt: 1,
        tags: const [
          ['d', 'c1'],
          ['name', 'einkauf'],
        ],
        content: '',
        sig: '',
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Kanal'), findsNothing, reason: 'nur Ticket-Boards');
    expect(find.textContaining('noch nicht freigegeben'), findsOneWidget);

    await tester.tap(find.text('einkauf'));
    await tester.pumpAndSettle();
    expect(find.text('Offen 1'), findsOneWidget);
    expect(find.text('#aaaaaa · Mia'), findsOneWidget);
    expect(find.text('Angebot holen'), findsNothing);

    await tester.tap(find.text('Beamer bestellen'));
    await tester.pumpAndSettle();
    expect(find.text('Bis Freitag'), findsOneWidget);
    expect(find.text('Angebot holen'), findsOneWidget);
    await tester.tap(find.text('In Arbeit'));
    await tester.pumpAndSettle();
    expect(server.tickets.first['Status'], 'In Arbeit');

    await tester.pageBack();
    await tester.pumpAndSettle();
    expect(find.text('Offen 0'), findsOneWidget);
    expect(find.text('In Arbeit 1'), findsOneWidget);

    await tester.tap(find.byTooltip('Neues Ticket'));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField).first, 'Kabel kaufen');
    await tester.pump();
    await tester.tap(find.text('Sichern'));
    await tester.pumpAndSettle();
    expect(server.tickets.last, containsPair('Status', 'Offen'));
    expect(find.text('Kabel kaufen'), findsOneWidget);
  });

  testWidgets('ein unverbundenes Konto bekommt den Link zum Verbinden', (
    tester,
  ) async {
    final server = _Server()
      ..login = _Server._json({
        'error': 'nicht verbunden',
        'link': 'https://collabhub.pansophia.de/nostr/verbinden?r=1',
      }, 403);
    await _open(tester, server);
    expect(find.text('Verbinden'), findsOneWidget);

    server.login = null;
    await tester.tap(find.text('Noch einmal versuchen'));
    await tester.pumpAndSettle();
    expect(find.text('Kanal'), findsOneWidget);
  });

  testWidgets('ein fremder Link wird nicht angeboten', (tester) async {
    final server = _Server()
      ..login = _Server._json({
        'error': 'nicht verbunden',
        'link': 'https://example.org/x',
      }, 403);
    await _open(tester, server);
    expect(find.text('Verbinden'), findsNothing);
    expect(find.text('nicht verbunden'), findsOneWidget);
  });

  testWidgets(
    'meldet sich nach Ablauf neu an, Agenten-Schlüssel wird erklärt',
    (tester) async {
      final server = _Server()..expireOnce = true;
      final host = await _open(tester, server);
      expect(server.logins, 2);
      expect(find.text('Kanal'), findsOneWidget);

      server.login = _Server._json({
        'token': 'wk_1',
        'person': {'name': 'Lisa', 'kind': 'agent'},
      });
      host.identity = ExtensionIdentity(
        pubkey: 'c' * 64,
        relayUrl: 'wss://uds.example',
      );
      await tester.pumpAndSettle();
      expect(find.textContaining('als Agent „Lisa“'), findsOneWidget);
    },
  );
}

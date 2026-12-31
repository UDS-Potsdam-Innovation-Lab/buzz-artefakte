import 'dart:async';
import 'dart:convert';

import 'package:buzz_extension_api/buzz_extension_api.dart';
import 'package:http/http.dart' as http;

import 'ticket.dart';

/// Adresse von CollabHub, beim Bauen mit `--dart-define=COLLABHUB_URL=…` änderbar.
const collabHubUrl = String.fromEnvironment(
  'COLLABHUB_URL',
  defaultValue: 'https://collabhub.pansophia.de',
);

/// Ein Fehler mit einem Text für die Person vor dem Bildschirm.
class CollabHubException implements Exception {
  const CollabHubException(this.message, {this.link, this.linkLabel});

  final String message;

  /// Seite, auf der die Person das Problem selbst löst.
  final Uri? link;
  final String? linkLabel;

  @override
  String toString() => message;
}

/// Ein Board in der Liste eines Kanals.
class BoardInfo {
  const BoardInfo({required this.id, required this.channelId, this.updated});

  final String id;
  final String channelId;
  final DateTime? updated;

  Uri get url => Uri.parse('$collabHubUrl/d/$id');
}

class BoardList {
  const BoardList(this.boards, {required this.hidden});

  final List<BoardInfo> boards;

  /// Boards in Kanälen dieser Community, auf die die Person (noch) keinen Zugriff hat.
  final int hidden;
}

/// Spricht mit CollabHub im Namen einer Buzz-Identität.
///
/// Die Anmeldung läuft über ein von Buzz signiertes Ereignis. Der Schlüssel für
/// CollabHub bleibt im Speicher und endet mit der Sitzung der App.
class CollabHub {
  CollabHub(this._host, this.identity, {http.Client? client})
    : _client = client ?? http.Client();

  final ExtensionHost _host;
  final ExtensionIdentity identity;
  final http.Client _client;
  Future<String>? _token;

  static const _timeout = Duration(seconds: 20);

  void close() => _client.close();

  Future<BoardList> boards() async {
    final relay = Uri.parse(identity.relayUrl);
    final json = await _authorized(
      'GET',
      '/api/buzz/docs?kind=db&relay='
          '${Uri.encodeQueryComponent('wss://${relay.authority}')}',
    );
    final docs = json['docs'];
    return BoardList([
      if (docs is List)
        for (final doc in docs.whereType<Map<String, dynamic>>())
          if ('${doc['title']}'.startsWith('Tickets') && doc['channel'] != null)
            BoardInfo(
              id: '${doc['id']}',
              channelId: '${doc['channel']}',
              updated: DateTime.tryParse('${doc['updated']}')?.toLocal(),
            ),
    ], hidden: json['hidden'] is int ? json['hidden'] as int : 0);
  }

  Future<Board> read(String boardId) => _tool(boardId, 'read', const {});

  Future<Board> create(String boardId, Map<String, Object?> values) =>
      _tool(boardId, 'db_edit', {
        'ops': [
          {'op': 'add', 'values': values},
        ],
      });

  Future<Board> update(
    String boardId,
    String ticketId,
    Map<String, Object?> values,
  ) => _tool(boardId, 'db_edit', {
    'ops': [
      {'op': 'update', 'record': ticketId, 'values': values},
    ],
  });

  Future<Board> _tool(
    String boardId,
    String name,
    Map<String, Object?> args,
  ) async {
    final json = await _authorized('POST', '/api/tool', {
      'doc': boardId,
      'name': name,
      'args': {'id': boardId, ...args},
    });
    final text = '${json['text'] ?? ''}';
    if (json['isError'] == true) throw CollabHubException(text);
    final board = _decode(text);
    if (board == null) {
      throw const CollabHubException('CollabHub hat unerwartet geantwortet.');
    }
    return Board.fromJson(board);
  }

  /// Ruft [path] angemeldet auf und meldet sich einmal neu an, wenn der Schlüssel abgelaufen ist.
  Future<Map<String, dynamic>> _authorized(
    String method,
    String path, [
    Object? body,
  ]) async {
    var response = await _send(method, path, body, await _signedIn());
    if (response.statusCode == 401) {
      _token = null;
      response = await _send(method, path, body, await _signedIn());
    }
    return _json(response);
  }

  Future<String> _signedIn() {
    final pending = _token ??= _signIn();
    return pending.catchError((Object error) {
      // Ein Fehlschlag soll den nächsten Versuch nicht verhindern.
      if (identical(_token, pending)) _token = null;
      throw error;
    });
  }

  Future<String> _signIn() async {
    final challenge = _json(await _send('GET', '/api/nostr/challenge'));
    final ExtensionEvent event;
    try {
      // Das Ereignis liegt danach auf dem Relay. Einlösen kann es nur, wer auch
      // das Geheimnis kennt, und das geht allein an CollabHub.
      event = await _host.publish(
        ExtensionUnsignedEvent(
          kind: 30078,
          tags: const [
            ['d', 'collabhub-login'],
          ],
          content: jsonEncode({
            'challenge': challenge['challenge'],
            'origin': challenge['origin'],
          }),
        ),
      );
    } on ExtensionRelayUnavailable {
      throw const CollabHubException('Buzz ist gerade nicht verbunden.');
    } on ExtensionPublishRejected catch (error) {
      throw CollabHubException('Buzz lehnt die Anmeldung ab: ${error.message}');
    }
    if (event.pubkey != identity.pubkey) {
      throw const CollabHubException('Das Konto in Buzz hat gewechselt.');
    }
    final response = await _send('POST', '/api/nostr/login', {
      'secret': challenge['secret'],
      'event': {
        'id': event.id,
        'pubkey': event.pubkey,
        'kind': event.kind,
        'created_at': event.createdAt,
        'tags': event.tags,
        'content': event.content,
        'sig': event.sig,
      },
    });
    final link = _ownLink(_decode(response.body)?['link']);
    if (response.statusCode == 403 && link != null) {
      throw CollabHubException(
        'Dein Buzz-Konto ist noch nicht mit CollabHub verbunden. '
        'Das geht einmal im Browser.',
        link: link,
        linkLabel: 'Verbinden',
      );
    }
    final json = _json(response);
    final person = json['person'];
    if (person is Map && person['kind'] == 'agent') {
      throw CollabHubException(
        'Dein Buzz-Konto ist in CollabHub als Agent „${person['name']}“ '
        'verbunden. Trenne es dort und verbinde es neu als „ich“.',
        link: Uri.parse('$collabHubUrl/agenten'),
        linkLabel: 'In CollabHub öffnen',
      );
    }
    return '${json['token']}';
  }

  Future<http.Response> _send(
    String method,
    String path, [
    Object? body,
    String? token,
  ]) async {
    final request = http.Request(method, Uri.parse('$collabHubUrl$path'))
      ..headers['accept'] = 'application/json'
      // Der Schlüssel darf keiner Umleitung folgen.
      ..followRedirects = false;
    if (token != null) request.headers['authorization'] = 'Bearer $token';
    if (body != null) {
      request.headers['content-type'] = 'application/json';
      request.body = jsonEncode(body);
    }
    try {
      return await _client
          .send(request)
          .then(http.Response.fromStream)
          .timeout(_timeout);
    } on TimeoutException {
      throw const CollabHubException('CollabHub antwortet nicht.');
    } on http.ClientException {
      throw const CollabHubException('CollabHub ist nicht erreichbar.');
    }
  }

  static Map<String, dynamic> _json(http.Response response) {
    final json = _decode(response.body);
    if (response.statusCode >= 200 && response.statusCode < 300) {
      if (json != null) return json;
      throw const CollabHubException('CollabHub hat unerwartet geantwortet.');
    }
    throw CollabHubException(
      '${json?['error'] ?? 'CollabHub meldet Fehler ${response.statusCode}.'}',
    );
  }

  static Map<String, dynamic>? _decode(String text) {
    try {
      final value = jsonDecode(text);
      return value is Map<String, dynamic> ? value : null;
    } on FormatException {
      return null;
    }
  }

  /// [value] als Adresse, aber nur, wenn sie zu CollabHub selbst führt.
  static Uri? _ownLink(Object? value) {
    final uri = Uri.tryParse('${value ?? ''}');
    return uri != null &&
            uri.hasAuthority &&
            uri.origin == Uri.parse(collabHubUrl).origin
        ? uri
        : null;
  }
}

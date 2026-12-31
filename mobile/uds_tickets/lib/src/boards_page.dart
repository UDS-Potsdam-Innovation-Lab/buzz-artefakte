import 'dart:async';

import 'package:buzz_extension_api/buzz_extension_api.dart';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

import 'board_page.dart';
import 'collabhub.dart';
import 'problem_view.dart';

/// Alle Ticket-Boards der Community, eines je Kanal.
class BoardsPage extends StatefulWidget {
  const BoardsPage({required this.host, this.createClient, super.key});

  final ExtensionHost host;
  final http.Client Function()? createClient;

  @override
  State<BoardsPage> createState() => _BoardsPageState();
}

class _BoardsPageState extends State<BoardsPage> {
  late final StreamSubscription<void> _identityChanges;
  StreamSubscription<ExtensionEvent>? _channels;
  final _names = <String, ({String name, int at})>{};
  CollabHub? _hub;
  BoardList? _list;
  Object? _error;

  @override
  void initState() {
    super.initState();
    _identityChanges = widget.host.identityChanges.listen((_) => _connect());
    _connect();
  }

  @override
  void dispose() {
    unawaited(_identityChanges.cancel());
    unawaited(_channels?.cancel());
    _hub?.close();
    super.dispose();
  }

  void _connect() {
    unawaited(_channels?.cancel());
    _channels = null;
    _hub?.close();
    final identity = widget.host.identity;
    _hub = identity == null
        ? null
        : CollabHub(widget.host, identity, client: widget.createClient?.call());
    _names.clear();
    _list = null;
    unawaited(_load());
  }

  Future<void> _load() async {
    final hub = _hub;
    if (mounted) setState(() => _error = null);
    if (hub == null) return;
    try {
      final list = await hub.boards();
      if (!mounted || hub != _hub) return;
      setState(() => _list = list);
      _watchNames([for (final board in list.boards) board.channelId]);
    } on Object catch (error) {
      if (mounted && hub == _hub) setState(() => _error = error);
    }
  }

  void _watchNames(List<String> channelIds) {
    unawaited(_channels?.cancel());
    _channels = null;
    if (channelIds.isEmpty) return;
    _channels = widget.host
        .subscribe([
          ExtensionFilter(kinds: const [39000], tags: {'d': channelIds}),
        ])
        .listen((event) {
          final id = _tag(event, 'd');
          final name = _tag(event, 'name');
          if (id == null || name == null || !mounted) return;
          if ((_names[id]?.at ?? 0) > event.createdAt) return;
          setState(() => _names[id] = (name: name, at: event.createdAt));
        }, onError: (Object _) {});
  }

  static String? _tag(ExtensionEvent event, String name) {
    for (final tag in event.tags) {
      if (tag.length > 1 && tag[0] == name) return tag[1];
    }
    return null;
  }

  @override
  Widget build(BuildContext context) {
    final hub = _hub;
    final list = _list;
    if (_error case final error?) {
      return ProblemView(error: error, onRetry: _load);
    }
    if (hub == null || list == null) {
      return const Center(child: CircularProgressIndicator());
    }
    return RefreshIndicator(
      onRefresh: _load,
      child: ListView(
        physics: const AlwaysScrollableScrollPhysics(),
        children: [
          for (final board in list.boards)
            ListTile(
              leading: const Icon(Icons.view_kanban_outlined),
              title: Text(_names[board.channelId]?.name ?? 'Kanal'),
              subtitle: switch (board.updated) {
                final at? => Text('Geändert am ${shortDate(at)}'),
                null => null,
              },
              trailing: const Icon(Icons.chevron_right),
              onTap: () => Navigator.of(context).push(
                MaterialPageRoute<void>(
                  builder: (_) => BoardPage(
                    host: widget.host,
                    hub: hub,
                    board: board,
                    title: _names[board.channelId]?.name ?? 'Tickets',
                  ),
                ),
              ),
            ),
          if (list.boards.isEmpty)
            const Padding(
              padding: EdgeInsets.all(32),
              child: Text(
                'Noch keine Ticket-Boards. Ein Board entsteht, wenn jemand '
                'in Buzz am Computer in einem Kanal „Tickets“ öffnet.',
                textAlign: TextAlign.center,
              ),
            ),
          if (list.hidden > 0)
            Padding(
              padding: const EdgeInsets.all(16),
              child: Text(
                list.hidden == 1
                    ? 'Ein weiteres Board ist für dich noch nicht freigegeben.'
                    : '${list.hidden} weitere Boards sind für dich noch nicht '
                          'freigegeben.',
                style: Theme.of(context).textTheme.bodySmall,
                textAlign: TextAlign.center,
              ),
            ),
        ],
      ),
    );
  }
}

String shortDate(DateTime date) => '${date.day}.${date.month}.${date.year}';

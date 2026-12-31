import 'dart:async';

import 'package:buzz_extension_api/buzz_extension_api.dart';
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import 'boards_page.dart' show shortDate;
import 'collabhub.dart';
import 'problem_view.dart';
import 'status_chip.dart';
import 'ticket.dart';
import 'ticket_editor.dart';
import 'ticket_page.dart';

/// Ein Board: je Status eine Liste, weil Spalten auf dem Telefon zu schmal sind.
class BoardPage extends StatefulWidget {
  const BoardPage({
    required this.host,
    required this.hub,
    required this.board,
    required this.title,
    super.key,
  });

  final ExtensionHost host;
  final CollabHub hub;
  final BoardInfo board;
  final String title;

  @override
  State<BoardPage> createState() => _BoardPageState();
}

class _BoardPageState extends State<BoardPage> {
  /// Geteilt mit der offenen Ticket-Seite, damit beide denselben Stand zeigen.
  final _board = ValueNotifier<Board?>(null);
  late final StreamSubscription<void> _identityChanges;
  late final Timer _refresh;
  Object? _error;
  String? _status;
  var _requests = 0;

  @override
  void initState() {
    super.initState();
    // Ein anderes Konto darf dieses Board nicht weiter bearbeiten.
    _identityChanges = widget.host.identityChanges.listen((_) {
      if (!mounted) return;
      final route = ModalRoute.of(context);
      if (route == null || !route.isActive) return;
      Navigator.of(context)
        ..popUntil((other) => other == route)
        ..pop();
    });
    _refresh = Timer.periodic(const Duration(seconds: 20), (_) {
      if (WidgetsBinding.instance.lifecycleState == AppLifecycleState.resumed) {
        unawaited(_load(quiet: true));
      }
    });
    unawaited(_load());
  }

  @override
  void dispose() {
    unawaited(_identityChanges.cancel());
    _refresh.cancel();
    _board.dispose();
    super.dispose();
  }

  Future<void> _load({bool quiet = false}) async {
    final request = ++_requests;
    if (!quiet) setState(() => _error = null);
    try {
      final board = await widget.hub.read(widget.board.id);
      // Eine Änderung, die inzwischen lief, hat den neueren Stand.
      if (mounted && request == _requests) _show(board);
    } on Object catch (error) {
      if (mounted && !quiet && request == _requests) {
        setState(() => _error = error);
      }
    }
  }

  void _show(Board board) => setState(() {
    _board.value = board;
    _error = null;
    if (!board.statuses.contains(_status)) {
      _status = board.statuses.firstOrNull;
    }
  });

  /// Führt [change] aus und zeigt den neuen Stand. Sagt, wenn es nicht geklappt hat.
  Future<bool> _change(Future<Board> Function() change) async {
    final messenger = ScaffoldMessenger.of(context);
    _requests++;
    try {
      final board = await change();
      _requests++;
      if (mounted) _show(board);
      return true;
    } on Object catch (error) {
      messenger.showSnackBar(
        SnackBar(
          content: Text(
            error is CollabHubException
                ? error.message
                : 'Das ließ sich nicht speichern.',
          ),
        ),
      );
      return false;
    }
  }

  Future<bool> _update(Ticket ticket, Map<String, Object?> values) =>
      _change(() => widget.hub.update(widget.board.id, ticket.id, values));

  Future<void> _add() => showTicketEditor(
    context,
    onSave: (title, description) => _change(
      () => widget.hub.create(widget.board.id, {
        'Name': title,
        'Status': ?_status,
        if (description.isNotEmpty) '_seite': description,
      }),
    ),
  );

  void _open(Ticket ticket) => Navigator.of(context).push(
    MaterialPageRoute<void>(
      builder: (_) => TicketPage(
        host: widget.host,
        board: _board,
        ticketId: ticket.id,
        onUpdate: _update,
      ),
    ),
  );

  @override
  Widget build(BuildContext context) {
    final board = _board.value;
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.title),
        actions: [
          IconButton(
            tooltip: 'In CollabHub öffnen',
            icon: const Icon(Icons.open_in_new),
            onPressed: () => launchUrl(
              widget.board.url,
              mode: LaunchMode.externalApplication,
            ),
          ),
        ],
      ),
      floatingActionButton: board == null
          ? null
          : FloatingActionButton(
              tooltip: 'Neues Ticket',
              onPressed: _add,
              child: const Icon(Icons.add),
            ),
      body: switch ((board, _error)) {
        (_, final error?) => ProblemView(error: error, onRetry: _load),
        (null, _) => const Center(child: CircularProgressIndicator()),
        (final board?, _) => _columns(board),
      },
    );
  }

  Widget _columns(Board board) {
    final status = _status;
    final tickets = status == null ? board.tickets : board.withStatus(status);
    return Column(
      children: [
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          child: Row(
            spacing: 8,
            children: [
              for (final option in board.statuses)
                StatusChip(
                  label: '$option ${board.withStatus(option).length}',
                  selected: option == status,
                  onSelected: () => setState(() => _status = option),
                ),
            ],
          ),
        ),
        Expanded(
          child: RefreshIndicator(
            onRefresh: () => _load(quiet: true),
            child: ListView.separated(
              physics: const AlwaysScrollableScrollPhysics(),
              // Platz für den Knopf „Neues Ticket“.
              padding: const EdgeInsets.only(bottom: 96),
              itemCount: tickets.isEmpty ? 1 : tickets.length,
              separatorBuilder: (_, _) => const Divider(height: 1),
              itemBuilder: (_, index) => tickets.isEmpty
                  ? const Padding(
                      padding: EdgeInsets.all(32),
                      child: Text(
                        'Hier gibt es gerade keine Tickets.',
                        textAlign: TextAlign.center,
                      ),
                    )
                  : TicketTile(
                      ticket: tickets[index],
                      onTap: () => _open(tickets[index]),
                    ),
            ),
          ),
        ),
      ],
    );
  }
}

class TicketTile extends StatelessWidget {
  const TicketTile({
    required this.ticket,
    required this.onTap,
    this.showStatus = false,
    super.key,
  });

  final Ticket ticket;
  final VoidCallback onTap;
  final bool showStatus;

  @override
  Widget build(BuildContext context) => ListTile(
    contentPadding: const EdgeInsets.symmetric(horizontal: 16),
    title: Text(ticket.title, maxLines: 3, overflow: TextOverflow.ellipsis),
    subtitle: Text(
      [
        ticket.shortId,
        if (showStatus) ?ticket.status,
        ?ticket.assignees,
        if (ticket.due case final due?) 'fällig ${shortDate(due)}',
      ].join(' · '),
    ),
    onTap: onTap,
  );
}

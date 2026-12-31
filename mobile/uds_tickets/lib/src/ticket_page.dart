import 'dart:async';

import 'package:buzz_extension_api/buzz_extension_api.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

import 'board_page.dart' show TicketTile;
import 'boards_page.dart' show shortDate;
import 'status_chip.dart';
import 'ticket.dart';
import 'ticket_editor.dart';

/// Ein Ticket mit Status, Beschreibung und Untertickets.
class TicketPage extends StatefulWidget {
  const TicketPage({
    required this.host,
    required this.board,
    required this.ticketId,
    required this.onUpdate,
    super.key,
  });

  final ExtensionHost host;
  final ValueListenable<Board?> board;
  final String ticketId;
  final Future<bool> Function(Ticket ticket, Map<String, Object?> values)
  onUpdate;

  @override
  State<TicketPage> createState() => _TicketPageState();
}

class _TicketPageState extends State<TicketPage> {
  /// Der gewählte Status, solange er noch gespeichert wird.
  String? _saving;

  Future<void> _setStatus(Ticket ticket, String status) async {
    setState(() => _saving = status);
    await widget.onUpdate(ticket, {'Status': status});
    if (mounted) setState(() => _saving = null);
  }

  Future<void> _setDue(Ticket ticket) async {
    final now = DateTime.now();
    final day = await showDatePicker(
      context: context,
      initialDate: ticket.due ?? now,
      firstDate: DateTime(2020),
      lastDate: DateTime(now.year + 10),
    );
    if (day == null) return;
    await widget.onUpdate(ticket, {
      'Fällig': day.toIso8601String().substring(0, 10),
    });
  }

  void _edit(Ticket ticket) => showTicketEditor(
    context,
    title: ticket.title,
    description: ticket.description ?? '',
    onSave: (title, description) => widget.onUpdate(ticket, {
      // Nur was sich geändert hat, damit fremde Änderungen stehen bleiben.
      if (title != ticket.title) 'Name': title,
      if (description != (ticket.description ?? ''))
        '_seite': description.isEmpty ? null : description,
    }),
  );

  void _open(Ticket ticket) => Navigator.of(context).push(
    MaterialPageRoute<void>(
      builder: (_) => TicketPage(
        host: widget.host,
        board: widget.board,
        ticketId: ticket.id,
        onUpdate: widget.onUpdate,
      ),
    ),
  );

  @override
  Widget build(BuildContext context) => ValueListenableBuilder(
    valueListenable: widget.board,
    builder: (context, board, _) {
      final ticket = board?.tickets
          .where((ticket) => ticket.id == widget.ticketId)
          .firstOrNull;
      return Scaffold(
        appBar: AppBar(
          title: Text(ticket?.shortId ?? 'Ticket'),
          actions: [
            if (ticket != null)
              IconButton(
                tooltip: 'Bearbeiten',
                icon: const Icon(Icons.edit_outlined),
                onPressed: () => _edit(ticket),
              ),
          ],
        ),
        body: board == null || ticket == null
            ? const Center(child: Text('Dieses Ticket gibt es nicht mehr.'))
            : _details(context, board, ticket),
      );
    },
  );

  Widget _details(BuildContext context, Board board, Ticket ticket) {
    final theme = Theme.of(context).textTheme;
    final children = board.childrenOf(ticket);
    final parent = board.tickets
        .where((other) => other.shortId == ticket.parent)
        .firstOrNull;
    final status = _saving ?? ticket.status ?? board.statuses.firstOrNull;
    return ListView(
      padding: const EdgeInsets.symmetric(vertical: 16),
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            spacing: 16,
            children: [
              SelectableText(ticket.title, style: theme.titleLarge),
              Wrap(
                spacing: 8,
                children: [
                  for (final option in board.statuses)
                    StatusChip(
                      label: option,
                      selected: option == status,
                      onSelected: () {
                        if (_saving != null || option == status) return;
                        unawaited(_setStatus(ticket, option));
                      },
                    ),
                ],
              ),
              if (ticket.description case final text?)
                widget.host.widgets.markdown(text),
            ],
          ),
        ),
        const SizedBox(height: 8),
        if (ticket.assignees case final names?)
          ListTile(
            contentPadding: const EdgeInsets.symmetric(horizontal: 16),
            leading: const Icon(Icons.person_outline),
            title: Text(names),
            subtitle: const Text('Zuständig'),
          ),
        ListTile(
          contentPadding: const EdgeInsets.symmetric(horizontal: 16),
          leading: const Icon(Icons.event_outlined),
          title: Text(switch (ticket.due) {
            final due? => shortDate(due),
            null => 'Kein Datum',
          }),
          subtitle: const Text('Fällig'),
          onTap: () => _setDue(ticket),
        ),
        if (parent != null) ...[
          const _Heading('Gehört zu'),
          TicketTile(
            ticket: parent,
            showStatus: true,
            onTap: () => _open(parent),
          ),
        ],
        if (children.isNotEmpty) ...[
          const _Heading('Untertickets'),
          for (final child in children)
            TicketTile(
              ticket: child,
              showStatus: true,
              onTap: () => _open(child),
            ),
        ],
      ],
    );
  }
}

class _Heading extends StatelessWidget {
  const _Heading(this.text);

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(16, 16, 16, 0),
    child: Text(text, style: Theme.of(context).textTheme.titleSmall),
  );
}

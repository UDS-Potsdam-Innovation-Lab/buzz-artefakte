import 'package:flutter/material.dart';

/// Titel und Beschreibung eines neuen oder vorhandenen Tickets.
///
/// Schließt sich erst, wenn [onSave] geklappt hat, damit kein Text verloren geht.
Future<void> showTicketEditor(
  BuildContext context, {
  required Future<bool> Function(String title, String description) onSave,
  String title = '',
  String description = '',
}) => Navigator.of(context).push(
  MaterialPageRoute<void>(
    fullscreenDialog: true,
    builder: (_) =>
        _TicketEditor(onSave: onSave, title: title, description: description),
  ),
);

class _TicketEditor extends StatefulWidget {
  const _TicketEditor({
    required this.onSave,
    required this.title,
    required this.description,
  });

  final Future<bool> Function(String title, String description) onSave;
  final String title;
  final String description;

  @override
  State<_TicketEditor> createState() => _TicketEditorState();
}

class _TicketEditorState extends State<_TicketEditor> {
  late final _title = TextEditingController(text: widget.title);
  late final _description = TextEditingController(text: widget.description);
  var _saving = false;

  @override
  void dispose() {
    _title.dispose();
    _description.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    setState(() => _saving = true);
    final saved = await widget.onSave(
      _title.text.trim(),
      _description.text.trim(),
    );
    if (!mounted) return;
    if (saved) return Navigator.of(context).pop();
    setState(() => _saving = false);
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(
      title: Text(widget.title.isEmpty ? 'Neues Ticket' : 'Ticket bearbeiten'),
      actions: [
        ValueListenableBuilder(
          valueListenable: _title,
          builder: (_, value, _) => TextButton(
            onPressed: _saving || value.text.trim().isEmpty ? null : _save,
            child: const Text('Sichern'),
          ),
        ),
      ],
    ),
    body: ListView(
      padding: const EdgeInsets.all(16),
      children: [
        TextField(
          controller: _title,
          autofocus: widget.title.isEmpty,
          textCapitalization: TextCapitalization.sentences,
          decoration: const InputDecoration(labelText: 'Titel'),
        ),
        const SizedBox(height: 16),
        TextField(
          controller: _description,
          minLines: 6,
          maxLines: null,
          textCapitalization: TextCapitalization.sentences,
          decoration: const InputDecoration(
            labelText: 'Beschreibung',
            alignLabelWithHint: true,
          ),
        ),
      ],
    ),
  );
}

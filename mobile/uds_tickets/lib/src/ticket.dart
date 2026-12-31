/// Ein Ticket-Board, wie CollabHub es liefert (Datenbank mit Feldern und Einträgen).
class Board {
  const Board({required this.statuses, required this.tickets});

  /// Die Auswahl des Feldes „Status“, in der Reihenfolge des Boards.
  final List<String> statuses;
  final List<Ticket> tickets;

  factory Board.fromJson(Map<String, dynamic> json) {
    final fields = _maps(json['felder']);
    final status = fields.where((f) => f['name'] == 'Status').firstOrNull;
    final options = status?['options'];
    return Board(
      statuses: [
        if (options is List)
          for (final option in options) '$option',
      ],
      tickets: [
        for (final record in _maps(json['eintraege'])) Ticket._(record),
      ],
    );
  }

  /// Tickets mit [status]; ein Ticket ohne Status zählt zur ersten Spalte.
  List<Ticket> withStatus(String status) => [
    for (final ticket in tickets)
      if ((ticket.status ?? statuses.firstOrNull) == status) ticket,
  ];

  List<Ticket> childrenOf(Ticket parent) => [
    for (final ticket in tickets)
      if (ticket.parent == parent.shortId) ticket,
  ];
}

class Ticket {
  Ticket._(Map<String, dynamic> record)
    : id = '${record['id']}',
      title = _text(record['Name']) ?? 'Ohne Titel',
      status = _text(record['Status']),
      assignees = _text(record['Zuständig']) ?? _text(record['Verantwortlich']),
      due = DateTime.tryParse(_text(record['Fällig']) ?? ''),
      parent = _text(record['Übergeordnet']),
      description = _text(record['_seite']);

  final String id;
  final String title;
  final String? status;
  final String? assignees;
  final DateTime? due;

  /// Kurz-ID des übergeordneten Tickets, mit `#`.
  final String? parent;
  final String? description;

  /// Dieselbe Kurz-ID wie im Tickets-Plugin der Desktop-App.
  String get shortId {
    final hex = id.startsWith('r') ? id.substring(1) : id;
    return '#${hex.length > 6 ? hex.substring(0, 6) : hex}';
  }
}

List<Map<String, dynamic>> _maps(Object? value) =>
    value is List ? value.whereType<Map<String, dynamic>>().toList() : const [];

String? _text(Object? value) {
  final text = value?.toString().trim() ?? '';
  return text.isEmpty ? null : text;
}

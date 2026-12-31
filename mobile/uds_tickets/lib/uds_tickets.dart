/// Ticket-Boards aus CollabHub für Buzz Mobile (docs/adr/0009 in buzz-mobile).
library;

import 'package:buzz_extension_api/buzz_extension_api.dart';
import 'package:flutter/material.dart';

import 'src/boards_page.dart';

final class UdsTicketsExtension extends BuzzExtension {
  const UdsTicketsExtension();

  @override
  String get id => 'uds.tickets';

  @override
  List<ExtensionDestination> destinations(ExtensionHost host) => [
    ExtensionDestination(
      id: 'boards',
      label: 'Tickets',
      icon: Icons.view_kanban_outlined,
      builder: (_) => BoardsPage(host: host),
    ),
  ];
}

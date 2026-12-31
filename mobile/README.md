# Buzz Mobile: Erweiterungen

Dart-Pakete, die beim Bauen in die Buzz-App für Telefone kommen
([Build-time extensions](https://github.com/block/buzz-mobile/blob/main/docs/adr/0009-build-time-extensions.md)).
Es wird nichts zur Laufzeit nachgeladen.

## `uds_tickets`

Zeigt die Ticket-Boards der Community, dieselben wie im Plugin `tickets/` am Computer.
Die Daten liegen in CollabHub. Lesen, anlegen, Titel, Beschreibung, Status und Fälligkeit ändern;
Zuständige, Untertickets und Löschen gehen weiter am Computer.

- Anmeldung: Buzz signiert ein Ereignis (Kind 30078, `d=collabhub-login`), CollabHub gibt dafür einen
  Schlüssel, der nur im Arbeitsspeicher liegt. Ein noch nicht verbundenes Konto bekommt einen Link.
- Andere Adresse: `--dart-define=COLLABHUB_URL=https://…`
- Ein Board entsteht beim ersten Öffnen am Computer, nicht am Telefon.

Einbauen (in einem Checkout von `block/buzz-mobile`): Paket in `pubspec.yaml` eintragen,
`pubspec_overrides.yaml` für `buzz_extension_api` anlegen und in `lib/extensions.dart`
`const [UdsTicketsExtension()]` zurückgeben.

Testen: `flutter test` im Paketordner.

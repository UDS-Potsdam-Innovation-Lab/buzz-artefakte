# UI-Test Kalender

Wie `tickets/test/README.md`: Ordner als `.caltest/` in den buzz-app-Worktree (Tag desktop-v1.0.11) kopieren,
`ARTEFAKTE_DIR=<dieser Checkout> npx vite --config .caltest/vite.config.mjs` (Port 5197, weicht bei Belegung aus),
dann `cp .caltest/run.mjs .caltest-run.mjs && PORT=<port> node .caltest-run.mjs [dark]`.
Der Lauf legt Termine per Dialog, per Klick auf einen Tag (ganztägig) und per Agent-Werkzeug an, sagt zu,
prüft Monat, Liste, Detail, Vollbild, die Termin-Karten im Chat (`?chat=1`) und den Knopf „Termin“ im Eingabefeld.
Screenshots: `$SHOTS` (Standard `~/.buzz/OUTBOX`), Dateien `kalender_*.png`.

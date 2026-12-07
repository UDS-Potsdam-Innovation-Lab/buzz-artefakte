# UI-Test Tickets

Wie `whiteboard/test/README.md`, aber eigener Port 5198:
Ordner als `.tktest/` in den buzz-app-Worktree (Tag desktop-v1.0.11) kopieren,
`npx vite --config .tktest/vite.config.mjs`, dann `cp .tktest/run.mjs .tktest-run.mjs && node .tktest-run.mjs [dark]`.
Der Lauf legt Tickets an, weist Mensch und Agent zu, verschiebt per Menü und Drag & Drop,
ruft die Agent-Werkzeuge (signieren als Agent) auf und prüft Vollbild.
Screenshots: `$SHOTS` (Standard `~/.buzz/OUTBOX`), Dateien `tickets_*.png`.

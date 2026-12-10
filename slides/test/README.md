# UI-Test Folien

Wie `calendar/test/README.md`, aber gegen Buzz 1.0.14: buzz-app-Worktree auf Tag `desktop-v1.0.14`
(`pnpm install`, Node 24), diesen Ordner als `.slidestest/` hineinkopieren,
`ARTEFAKTE_DIR=<dieser Checkout> npx vite --config .slidestest/vite.config.mjs` (Port 5193, weicht bei Belegung aus),
dann `cp .slidestest/run.mjs .slidestest-run.mjs && PORT=<port> node .slidestest-run.mjs [dark]`.
Der Lauf legt einen Foliensatz per Agent-Werkzeug an, bearbeitet Texte direkt auf der Folie, fügt Folien hinzu,
wechselt das Design, präsentiert, exportiert PowerPoint (prüft die .pptx), öffnet das eigene Fenster,
prüft Vollbild, eine Agent-Änderung bei offenem Editor, die Karte im Chat und das Panel neben dem Chat.
Screenshots: `$SHOTS` (Standard `~/.buzz/OUTBOX/slides`), Dateien `folien_*.png`.

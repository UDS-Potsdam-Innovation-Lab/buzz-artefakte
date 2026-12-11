# UI-Test Folien

Wie `calendar/test/README.md`, aber gegen Buzz 1.0.14: buzz-app-Worktree auf Tag `desktop-v1.0.14`
(`pnpm install`, Node 24), diesen Ordner als `.slidestest/` hineinkopieren,
`ARTEFAKTE_DIR=<dieser Checkout> npx vite --config .slidestest/vite.config.mjs` (Port 5193, weicht bei Belegung aus),
dann `cp .slidestest/run.mjs .slidestest-run.mjs && PORT=<port> node .slidestest-run.mjs [dark]`.
Der Lauf legt einen Foliensatz per Agent-Werkzeug an, bearbeitet Texte direkt auf der Folie, fügt Folien hinzu,
wechselt das Design, präsentiert, exportiert PowerPoint (prüft die .pptx), öffnet das eigene Fenster,
prüft Vollbild, eine Agent-Änderung bei offenem Editor, die Karte im Chat und das Panel neben dem Chat.
Screenshots: `$SHOTS` (Standard `~/.buzz/OUTBOX/slides`), Dateien `folien_*.png`.

## v2 mit echtem Host-CSS und Buzz-CSP (Layout-Check)
1. `node slides/test/v2/host-css.mjs <buzz-app-Checkout mit node_modules>` baut `test/v2/host.css` (nicht im Repo).
2. `node slides/test/v2/build.mjs`, dann in `slides/test/v2` einen Server auf Port 5412 starten (`python3 -m http.server 5412`).
3. `PLAYWRIGHT=<…/playwright/index.mjs> OUT=<ordner> node slides/test/v2/layout.mjs` – Standard ist WebKit (wie Buzz auf dem Mac), `ENGINE=chromium` geht auch. `index-host.html` hat die CSP der App; Vorlagen-Dateien laufen wie in Buzz über `ctx.host.requestBytes`. Meldet CSP-Verstöße, HTTP-Fehler und leere Bühnen.
4. `node slides/test/v2/flow.mjs` (gleiche Variablen) spielt den Klickablauf durch.

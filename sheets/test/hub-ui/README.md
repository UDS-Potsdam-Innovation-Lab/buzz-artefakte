# UI-Test: Tabellen auf CollabHub

Browser-Durchlauf des gebauten Plugins (`sheets/dist/plugin.js`) mit der echten Plugin-Oberfläche von Buzz,
einem lokalen CollabHub und der echten Brücke (`host.spawn` startet den Manifest-Befehl mit `PATH=/usr/bin:/bin`).

Geprüft: Verbinden-Karte, Anlegen, Formeln, Formelleiste, Agent-Änderung kommt live an, Kontextmenü,
„Lösen ↗“, Vollbild an/aus, zurück zur Liste mit Vorschaubildern. Screenshots je Schritt.

## Aufbau

1. Buzz-Desktop-Checkout (`block/buzz-app`, Tag `desktop-v1.0.14` oder neuer) mit installierten Abhängigkeiten.
   `main.tsx`, `index.html`, `vite.config.mjs` nach `<buzz-app>/.hubsheetstest/` kopieren,
   `run.mjs` nach `<buzz-app>/.hubsheetstest-run.mjs`. Die Seite lädt `sheets`; mit `?plugin=tickets` (usw.) ein anderes Plugin.
2. CollabHub-Checkout mit `npm install` (Node 22+).
3. Plugin bauen: `COLLABHUB_SRC=<collabhub> npm run build` in `sheets/`.

## Lauf

```bash
# Node 22+
COLLABHUB_SRC=<collabhub> ARTEFAKTE_DIR=<dieses Repo> node sheets/test/hub-ui/shim.mjs &   # Port 5301
cd <buzz-app> && ARTEFAKTE_DIR=<dieses Repo> npx vite --config .hubsheetstest/vite.config.mjs &  # Port 5194
SHOTS_DIR=/tmp/shots node .hubsheetstest-run.mjs chromium
SHOTS_DIR=/tmp/shots node .hubsheetstest-run.mjs webkit dark
SHOTS_DIR=/tmp/shots node .hubsheetstest-run.mjs chromium dark narrow
SHOTS_DIR=/tmp/shots node .hubsheetstest-run.mjs webkit narrow
```

Argumente einzeln übergeben (nicht als ein String). Ausgabe: JSON mit den Prüfungen (`R`) und `errs` (muss leer sein).

## PDF-Knopf

`pdf-shim.mjs` startet statt `shim.mjs` zusätzlich den PDF-Dienst aus dem CollabHub-Checkout. `pdf.mjs` (nach
`<buzz-app>/.hubsheetstest-pdf.mjs` kopieren) lädt in Tabellen, Tickets und Whiteboards ein PDF und prüft die Fehlermeldung.
Die CSP-Meldungen zu Excalidraw-Schriften sind bekannt und harmlos.

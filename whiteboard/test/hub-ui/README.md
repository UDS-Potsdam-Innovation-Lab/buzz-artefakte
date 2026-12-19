# UI-Test: Whiteboards auf KI-CollabHub

Gleicher Aufbau wie `sheets/test/hub-ui` (Shim, Vite, main.tsx); die Seite mit `?plugin=whiteboard` laden.
`run.mjs` nach `<buzz-app>/.hubwbtest-run.mjs` kopieren und mit `webkit`, `webkit dark`, `chromium dark narrow`, `webkit narrow` laufen lassen
(Argumente einzeln, nicht als ein String). Bild zum Einfügen: `IMAGE=<png>` (Standard `/tmp/wbtest.png`).

Der Lauf setzt die CSP der Buzz-App (`src-tauri/tauri.conf.json`) als `<meta>` und prüft:
Zeichnen, Text tippen (Buchstaben schalten keine Werkzeuge um), Agent-Notiz kommt live an, Bild-Upload über die Brücke
(JSON/Base64), Hauptmenü und Farbwahl gestylt im Schatten-DOM, Hell/Dunkel folgt Buzz, Wiederöffnen.
`csp` in der Ausgabe listet blockierte Ladeversuche; erwartet sind nur Excalidraw-Schriften (`.woff2`), die Buzz nicht nachladen darf
(Ersatz: Systemschriften über `local()`).

Agent-Werkzeuge ohne Browser: `COLLABHUB_SRC=<collabhub> node test/hub.mjs` (nach dem Bauen).

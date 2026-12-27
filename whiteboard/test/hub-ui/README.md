# UI-Test: Whiteboards auf CollabHub

Browser-Durchlauf des gebauten Plugins mit der echten Oberfläche von Buzz und der CSP der App (`src-tauri/tauri.conf.json`),
einem lokalen CollabHub und der echten Brücke. `shim.mjs` liefert alles: Seite (Port 5194), Plugin und Ersatz für den Host (Port 5301).

- `tafel.mjs`: neues Whiteboard (zweite Person, Agent, großes Bild, Abstimmung, Export, PDF, Links, Hell/Dunkel, Abbruch der Verbindung,
  abgelehnte Änderung, neue Rolle, klassisch anlegen, Stift in Chromium)
- `run.mjs`: klassisches Whiteboard (Excalidraw)

## Lauf

```bash
# Node 22+; <buzz-app>: Checkout ab desktop-v1.0.23 mit Abhängigkeiten
export COLLABHUB_SRC=<collabhub> ARTEFAKTE_DIR=<dieses Repo> SHOTS_DIR=/tmp/shots SEITE=<buzz-app>/.hubtafeltest/dist
mkdir <buzz-app>/.hubtafeltest && cp main.tsx index.html vite.config.mjs <buzz-app>/.hubtafeltest/
cp tafel.mjs <buzz-app>/.hubtafeltest-run.mjs; cp run.mjs <buzz-app>/.hubtafeltest-alt.mjs
(cd <buzz-app> && npx vite build --config .hubtafeltest/vite.config.mjs)
node shim.mjs &
cd <buzz-app> && caffeinate -dimsu node .hubtafeltest-run.mjs webkit dark   # auch: webkit narrow, chromium
IMAGE=<png> caffeinate -dimsu node .hubtafeltest-alt.mjs webkit
```

Ausgabe: JSON mit den Prüfungen (`R`). `csp` und 404 nennen nur Excalidraw-Schriften, die Buzz nicht nachladen darf (Ersatz: Systemschriften).

Agent-Werkzeuge ohne Browser: `COLLABHUB_SRC=<collabhub> node test/hub.mjs` (nach dem Bauen).

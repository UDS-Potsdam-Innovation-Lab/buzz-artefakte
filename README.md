# buzz-artefakte

Buzz-Plugins für gemeinsame Artefakte in Kanälen. Sie speichern als NIP-AR-Kanal-Artefakte (kind 45010).
Zugriff = Kanal-Mitgliedschaft: Wer im Kanal ist, sieht und bearbeitet sie, Menschen wie Agents.

| Ordner | Plugin | Inhalt |
|---|---|---|
| `whiteboard/` | `uds.whiteboard` „Whiteboards“ | Excalidraw-Whiteboards, Agent-Werkzeuge `whiteboard_*` |
| `sheets/` | `uds.sheets` „Tabellen“ | Tabellen mit Formeln, Agent-Werkzeuge `sheet_*` |
| `slides/` | `uds.slides` „Folien“ | Foliensätze wie Slide-Artefakte: direkt auf der Folie bearbeiten, Layouts und Designs, Präsentieren, eigenes Fenster bzw. HTML-Datei, Export als PowerPoint, Agent-Werkzeuge `slides_*` |
| `tickets/` | `uds.tickets` „Tickets“ | Kanban-Board pro Kanal und über alle Kanäle („Alle Kanäle“) auf Buzz-Tasks (`buzz.task`), Agent-Werkzeuge `tickets_*` |

Die gebauten Plugins liegen eingecheckt in `whiteboard/dist`, `sheets/dist` und `tickets/dist`.

## Installieren

Buzz Desktop → Settings → Plugins → Manage plugins → Add from Git, je Plugin einmal:

| Plugin | Repository | Folder |
|---|---|---|
| Whiteboards | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `whiteboard/dist` |
| Tabellen | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `sheets/dist` |
| Tickets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `tickets/dist` |
| Folien | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `slides/dist` |

Die Plugins brauchen keine Zugangsdaten und starten keine Programme. Danach erscheinen
„Whiteboards“, „Tabellen“ und „Tickets“ im App-Dock. Tickets gibt es zusätzlich im Kanal-Menü neben dem Chat.

Plugins laufen in Buzz ohne Sandbox. Installiere sie nur aus diesem Repo.

## Bauen

```sh
cd whiteboard && npm ci && npm run build   # schreibt whiteboard/dist
cd sheets && npm ci && npm run build       # schreibt sheets/dist
cd tickets && npm ci && npm run build      # schreibt tickets/dist
cd slides && npm ci && npm run build       # schreibt slides/dist
```

Nach Änderungen an `src/` den Build mit einchecken, sonst bekommen andere die alte Fassung.

Hinweis: Das Excalidraw-Paket bringt eine öffentliche Firebase-Konfiguration von excalidraw.com mit
(`apiKey` in `whiteboard/dist/plugin.js`). Sie gehört zu Excalidraw, nicht zu uns, und wird nicht benutzt.

## UI-Test

Siehe `whiteboard/test/README.md` (echte Buzz-Bedienelemente, Mock-Relay, Playwright).
Der Pfad zu diesem Checkout kommt aus `ARTEFAKTE_DIR` (Standard `~/.buzz/REPOS/buzz-artefakte`).

## Folien: Speicherung und Grenzen

Ein Foliensatz ist ein NIP-AR-Artefakt (`type` `uds.slides.deck`) im Kanal, Inhalt deflate-komprimiertes JSON
(`{theme, slides:[{id, layout, title, body, …, notes}]}`), Rahmen 64 KB pro Event. Bilder werden nur als https-Link
eingebunden (später Upload in die Ablage). Gleichzeitige Änderungen werden pro Folie zusammengeführt.
Buzz gibt Plugins kein eigenes Fenster; „Eigenes Fenster“ versucht `window.open` und speichert sonst eine
eigenständige HTML-Präsentation (Pfeiltasten, F = Vollbild, N = Notizen, Drucken = PDF).

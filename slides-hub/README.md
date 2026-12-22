# uds.slides auf KI-CollabHub

Präsentationen je Buzz-Kanal, gespeichert in KI-CollabHub (Art `presenton`, ab CollabHub 0.22.0), live über die Brücke wie Tabellen und Whiteboards.
Menschen bearbeiten und präsentieren im Presenton-Editor aus CollabHub (Schatten-DOM, Bündel wird erst beim Öffnen geladen),
Agents arbeiten über `slides_*` (MCP `presenton_*`). Vorlagen (FWU, Allgemein, Modern, Executive, Petrol) liefert CollabHub unter `/static/presenton` aus.
Jans Entscheidung (21. 12. 2026): Presenton-Editor behalten, Speicher in CollabHub; die kurzzeitige Fassung mit dem CollabHub-Folien-Editor (Art `slides`) ist ersetzt, Testsätze werden nicht übernommen.
Die frühere Fassung (Presenton-Vorlagen, Speicher auf dem Relay) liegt unverändert in `../slides`; alte Sätze werden nicht übernommen (Jans Entscheidung, 21. 12. 2026).

Installieren: Ordner `slides-hub/dist` als Plugin (ersetzt `slides/dist`, gleiche ID `uds.slides`).

## Agent-Werkzeuge

`slides_templates` (Vorlagen, Layouts, Felder), `slides_list`, `slides_create` (`template`, `slides` [{layout, content, notes}]), `slides_get`,
`slides_edit` (set/insert/delete/move, Layout wechseln), `slides_template` (Vorlage wechseln), `slides_open`.

## Bauen und testen

```bash
npm install
COLLABHUB_SRC=<collabhub-checkout> node build.mjs          # braucht CollabHub ab 0.22.0 (Art presenton, web/kinds/presenton.js)
COLLABHUB_SRC=<collabhub-checkout> node test/hub.mjs       # Agent-Werkzeuge gegen lokalen CollabHub, ohne Browser
```

UI: wie `sheets/test/hub-ui` (Shim + Vite im Buzz-Checkout), Seite mit `?plugin=slides-hub`;
`test/hub-ui/run.mjs` nach `<buzz-app>/.hubslidestest-run.mjs` kopieren und mit `webkit`, `webkit dark`, `chromium`, `webkit narrow` laufen lassen.
Prüft mit Buzz-CSP: Anlegen, Agent-Folien kommen live an, Vorlage FWU, Präsentieren, PowerPoint-Download (kein Druckfenster in Buzz).

Anwesenheit: Gesichter im Kopf und je Folie sowie die weiche Sperre kommen aus der flüchtigen Awareness von CollabHub (ab 0.40.0), gespeichert wird nichts.
`run.mjs` prüft das mit einer zweiten Person im Browser.

Hinweis: Buzz lädt keine Webfonts in Plugins (CSP); Rethink Sans erscheint im Plugin nur, wenn sie auf dem Rechner installiert ist, sonst Systemschrift. Im PowerPoint-Export und in CollabHub im Browser ist sie gesetzt.

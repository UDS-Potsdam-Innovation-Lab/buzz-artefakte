# uds.slides auf CollabHub

Präsentationen je Buzz-Kanal, gespeichert in CollabHub (Art `presenton`, ab CollabHub 0.22.0), live über die Brücke wie Tabellen und Whiteboards.
Menschen bearbeiten und präsentieren im Presenton-Editor aus CollabHub (Schatten-DOM, Bündel wird erst beim Öffnen geladen),
Agents arbeiten über `slides_*` (MCP `presenton_*`). Vorlagen (FWU, Allgemein, Modern, Executive, Petrol und sechs weitere) liefert CollabHub unter `/static/presenton` aus.
Jans Entscheidung (21. 12. 2026): Presenton-Editor behalten, Speicher in CollabHub; die kurzzeitige Fassung mit dem CollabHub-Folien-Editor (Art `slides`) ist ersetzt, Testsätze werden nicht übernommen.
Die frühere Fassung (Presenton-Vorlagen, Speicher auf dem Relay) liegt unverändert in `../slides`; alte Sätze werden nicht übernommen (Jans Entscheidung, 21. 12. 2026).

Installieren: Ordner `slides-hub/dist` als Plugin (ersetzt `slides/dist`, gleiche ID `uds.slides`).

## Agent-Werkzeuge

`slides_templates` (Vorlagen, Layouts, Felder), `slides_list`, `slides_create` (`template`, `slides` [{layout, content, notes}]), `slides_get`,
`slides_edit` (set/insert/delete/move, Layout wechseln, `elemente` frei platzieren), `slides_template` (Vorlage wechseln),
`slides_images` und `slides_image` (freie Bilder von MUNDO, mit Bildnachweis), `slides_open`.

## Bilder und eigene Vorlagen

Das Plugin erreicht CollabHub nur über den Host: `cfg.mundo` und `cfg.vorlagen` in `src/plugin.js` reichen die Wege durch (Vorschaubilder als Base64 in JSON).
Buzz lässt je Anfrage höchstens 1 MiB hinaus. `src/pptx.js` verkleinert deshalb eine PowerPoint-Datei vor dem Senden auf das, was CollabHub liest:
Folienmaster, Layouts, Farben, Schriften und wenige, kleiner gerechnete Bilder. Eigene Vorlagen sieht nur die Person, die sie angelegt hat.

## Bauen und testen

```bash
npm install
COLLABHUB_SRC=<collabhub-checkout> node build.mjs          # braucht CollabHub ab 0.63.1 (Art presenton, web/kinds/presenton.js)
COLLABHUB_SRC=<collabhub-checkout> node test/hub.mjs       # Agent-Werkzeuge gegen lokalen CollabHub, ohne Browser
COLLABHUB_SRC=<collabhub-checkout> node test/pptx.mjs      # Verkleinern der PowerPoint-Datei gegen den echten Leser
```

UI: wie `sheets/test/hub-ui` (Shim + Vite im Buzz-Checkout), Seite mit `?plugin=slides-hub`;
`test/hub-ui/run.mjs` nach `<buzz-app>/.hubslidestest-run.mjs` kopieren und mit `webkit`, `webkit dark`, `chromium`, `webkit narrow` laufen lassen.
Prüft mit Buzz-CSP: Anlegen, Agent-Folien kommen live an, Vorlage FWU, Präsentieren, Bild von MUNDO, eigene Vorlage aus einer 6-MB-Datei, freie Elemente, PowerPoint-Download (kein Druckfenster in Buzz).

Anwesenheit: Gesichter im Kopf und je Folie sowie die weiche Sperre kommen aus der flüchtigen Awareness von CollabHub (ab 0.40.0), gespeichert wird nichts.
`run.mjs` prüft das mit einer zweiten Person im Browser.

Hinweis: Buzz lädt keine Webfonts in Plugins (CSP); Rethink Sans erscheint im Plugin nur, wenn sie auf dem Rechner installiert ist, sonst Systemschrift. Im PowerPoint-Export und in CollabHub im Browser ist sie gesetzt.

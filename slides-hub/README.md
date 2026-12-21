# uds.slides auf KI-CollabHub

Foliensätze je Buzz-Kanal, gespeichert in KI-CollabHub (Art `slides`), live über die Brücke wie Tabellen und Whiteboards.
Menschen bearbeiten und präsentieren im Folien-Editor von CollabHub (Schatten-DOM), Agents arbeiten über `slides_*`.
Die frühere Fassung (Presenton-Vorlagen, Speicher auf dem Relay) liegt unverändert in `../slides`; alte Sätze werden nicht übernommen (Jans Entscheidung, 21. 12. 2026).

Installieren: Ordner `slides-hub/dist` als Plugin (ersetzt `slides/dist`, gleiche ID `uds.slides`).

## Agent-Werkzeuge

`slides_list`, `slides_create` (mit `slides` oder Markdown-`outline`, optional `preset`, z. B. `fwu`), `slides_get`,
`slides_edit` (add/update/delete/move), `slides_theme` (Vorlage, Farben, Schrift, Logo, Fußzeile, Nummern), `slides_open`.

## Bauen und testen

```bash
npm install
COLLABHUB_SRC=<collabhub-checkout> node build.mjs          # braucht CollabHub ab 0.18.0 (Einbett-Hooks, /api/buzz/docs/:id/export.pptx)
COLLABHUB_SRC=<collabhub-checkout> node test/hub.mjs       # Agent-Werkzeuge gegen lokalen CollabHub, ohne Browser
```

UI: wie `sheets/test/hub-ui` (Shim + Vite im Buzz-Checkout), Seite mit `?plugin=slides-hub`;
`test/hub-ui/run.mjs` nach `<buzz-app>/.hubslidestest-run.mjs` kopieren und mit `webkit`, `webkit dark`, `chromium`, `webkit narrow` laufen lassen.
Prüft mit Buzz-CSP: Anlegen, Agent-Folien kommen live an, Vorlage FWU, Präsentieren, PowerPoint-Download (kein Druckfenster in Buzz).

Hinweis: Buzz lädt keine Webfonts in Plugins (CSP); Rethink Sans erscheint im Plugin nur, wenn sie auf dem Rechner installiert ist, sonst Systemschrift. Im PowerPoint-Export und in CollabHub im Browser ist sie gesetzt.

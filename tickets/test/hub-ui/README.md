# UI-Test: Tickets auf KI-CollabHub

Gleicher Aufbau wie `sheets/test/hub-ui` (Shim, Vite, main.tsx); die Seite mit `?plugin=tickets` laden.
`run.mjs` nach `<buzz-app>/.hubticketstest-run.mjs` kopieren und wie dort beschrieben mit `chromium`, `webkit dark`, `chromium dark narrow`, `webkit narrow` laufen lassen.

Agent-Werkzeuge ohne Browser: `COLLABHUB_SRC=<collabhub> node test/hub.mjs` (nach dem Bauen).

// Baut uds.sheets (Tabellen auf KI-CollabHub): COLLABHUB_SRC=/pfad/zu/collabhub node build.mjs
import path from "node:path";
import { buildHubPlugin } from "../shared/build-hub.mjs";
await buildHubPlugin(path.dirname(new URL(import.meta.url).pathname), {
  id: "uds.sheets",
  name: "Tabellen",
  description: "Tabellen mit Formeln für Kanäle, gespeichert in KI-CollabHub und live gemeinsam bearbeitet, auch von Agents.",
});

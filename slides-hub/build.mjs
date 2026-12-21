// Baut uds.slides (Folien auf KI-CollabHub): COLLABHUB_SRC=/pfad/zu/collabhub node build.mjs
// Die frühere Fassung (Presenton, Speicher auf dem Relay) liegt unverändert in ../slides.
import path from "node:path";
import { buildHubPlugin } from "../shared/build-hub.mjs";
await buildHubPlugin(path.dirname(new URL(import.meta.url).pathname), {
  id: "uds.slides",
  name: "Folien",
  description: "Foliensätze für Kanäle, gespeichert in KI-CollabHub und live gemeinsam bearbeitet, auch von Agents. Präsentieren und PowerPoint-Export.",
});

// Baut uds.whiteboard (Whiteboards auf KI-CollabHub): COLLABHUB_SRC=/pfad/zu/collabhub node build.mjs
// Excalidraw kommt mit ins Plugin; der Mermaid-Import bleibt draußen (Größenlimit 8 MiB).
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildHubPlugin } from "../shared/build-hub.mjs";
const here = path.dirname(fileURLToPath(import.meta.url));
await buildHubPlugin(here, {
  id: "uds.whiteboard",
  name: "Whiteboards",
  description: "Excalidraw-Whiteboards für Kanäle, gespeichert in KI-CollabHub und live gemeinsam bearbeitet, auch von Agents.",
}, {
  stubs: { "@excalidraw/mermaid-to-excalidraw": path.join(here, "stubs/mermaid-to-excalidraw.js") },
  conditions: ["production"],
});

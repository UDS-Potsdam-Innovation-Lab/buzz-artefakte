// Baut uds.whiteboard (Whiteboards auf CollabHub): COLLABHUB_SRC=/pfad/zu/collabhub node build.mjs
// Excalidraw kommt mit ins Plugin; der Mermaid-Import bleibt draußen (Größenlimit 8 MiB).
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildHubPlugin } from "../shared/build-hub.mjs";
const here = path.dirname(fileURLToPath(import.meta.url));
// Dunkle Farben rechnet CollabHub beim Zeichnen um (Zettel bleiben gelb); app.css schaltet den Filter dafür ab
const SRC = path.resolve(process.env.COLLABHUB_SRC || path.join(here, "../../collabhub"));
const { boardFarben } = await import(path.join(SRC, "web/board-patch.mjs"));
await buildHubPlugin(here, {
  id: "uds.whiteboard",
  name: "Whiteboards",
  description: "Excalidraw-Whiteboards für Kanäle, gespeichert in CollabHub und live gemeinsam bearbeitet, auch von Agents.",
}, {
  stubs: { "@excalidraw/mermaid-to-excalidraw": path.join(here, "stubs/mermaid-to-excalidraw.js") },
  plugins: [boardFarben()],
  conditions: ["production"],
});

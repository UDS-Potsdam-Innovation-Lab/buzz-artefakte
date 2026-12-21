// Baut uds.slides (Folien auf KI-CollabHub): COLLABHUB_SRC=/pfad/zu/collabhub node build.mjs
// Präsentationen (CollabHub-Art presenton); die erste Fassung (Presenton, Speicher auf dem Relay) liegt unverändert in ../slides.
// Der Presenton-Editor (React + Konva) kommt mit ins Plugin: Buzz-Plugins können keine Module nachladen.
import path from "node:path";
import { buildHubPlugin } from "../shared/build-hub.mjs";
const SRC = path.resolve(process.env.COLLABHUB_SRC || path.join(path.dirname(new URL(import.meta.url).pathname), "../../collabhub"));
const { presentonOptions } = await import(path.join(SRC, "web/presenton/build-options.mjs"));
await buildHubPlugin(path.dirname(new URL(import.meta.url).pathname), {
  id: "uds.slides",
  name: "Folien",
  description: "Präsentationen mit fertigen Vorlagen (FWU, Allgemein, Modern, Executive, Petrol) für Kanäle, gespeichert in KI-CollabHub und live gemeinsam bearbeitet, auch von Agents. Präsentieren, PowerPoint- und PDF-Export.",
}, {
  plugins: presentonOptions.plugins,
  loader: { ".svg": "dataurl", ".png": "dataurl", ".tsx": "tsx", ".ts": "ts" },
  define: { "process.env.NEXT_PUBLIC_FAST_API": '""', "process.env": "{}" },
  conditions: ["production"],
});

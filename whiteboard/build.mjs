// Baut uds.whiteboard (Whiteboards auf CollabHub): COLLABHUB_SRC=/pfad/zu/collabhub node build.mjs
// Das neue Whiteboard kommt als fertige Oberfläche aus CollabHub mit, gepackt (gzip, Base64) und am Stück.
// Es steht unter AGPL-3.0 (Quelltext: https://github.com/janrenz/collabhub), Hinweise in LIZENZEN.txt und LICENSE-AGPL.txt.
// Excalidraw kommt mit ins Plugin; der Mermaid-Import bleibt draußen (Größenlimit 8 MiB).
import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildHubPlugin } from "../shared/build-hub.mjs";
const here = path.dirname(fileURLToPath(import.meta.url));
// Dunkle Farben rechnet CollabHub beim Zeichnen um (Zettel bleiben gelb); app.css schaltet den Filter dafür ab
const SRC = path.resolve(process.env.COLLABHUB_SRC || path.join(here, "../../collabhub"));
const { boardFarben } = await import(path.join(SRC, "web/board-patch.mjs"));
const { tafelBuendel } = await import(path.join(SRC, "web/tafel/build.mjs"));
const tafel = await tafelBuendel();
const packe = (t) => JSON.stringify(gzipSync(t, { level: 9 }).toString("base64"));
const buendel = { name: "tafel-buendel", setup(b) {
  b.onResolve({ filter: /^tafel-buendel$/ }, (a) => ({ path: a.path, namespace: "tafel" }));
  b.onLoad({ filter: /.*/, namespace: "tafel" }, () => ({ loader: "js", contents: `export const js = ${packe(tafel.js)}, css = ${packe(tafel.css)}, pdf = ${packe(tafel.pdf)}, html = ${JSON.stringify(tafel.html)};` }));
} };
await buildHubPlugin(here, {
  id: "uds.whiteboard",
  name: "Whiteboards",
  description: "Whiteboards für Kanäle mit Vorlagen, Moderation und Abstimmung, gespeichert in CollabHub und live gemeinsam bearbeitet, auch von Agents.",
}, {
  stubs: { "@excalidraw/mermaid-to-excalidraw": path.join(here, "stubs/mermaid-to-excalidraw.js") },
  plugins: [boardFarben(), buendel],
  conditions: ["production"],
  banner: "Enthält das Whiteboard aus CollabHub (AGPL-3.0-only), Quelltext: https://github.com/janrenz/collabhub, siehe whiteboard/LIZENZEN.txt",
});
const commit = execFileSync("git", ["-C", SRC, "rev-parse", "HEAD"]).toString().trim();
fs.writeFileSync(path.join(here, "LIZENZEN.txt"), `Dieses Plugin enthält das Whiteboard aus CollabHub (AGPL-3.0-only).
Es beruht auf Whiteboard von HeyPuter (AGPL-3.0, https://github.com/HeyPuter) und wurde für CollabHub angepasst.
Quelltext dieses Stands: https://github.com/janrenz/collabhub/tree/${commit}
Lizenztext: LICENSE-AGPL.txt

Weitere Bestandteile: Excalidraw (MIT), pdf.js (Apache-2.0), React (MIT), Yjs (MIT).

${fs.readFileSync(path.join(SRC, "vendor/whiteboard/THIRD_PARTY_NOTICES.md"), "utf8")}
${tafel.lizenzen}`);
fs.copyFileSync(path.join(SRC, "vendor/whiteboard/LICENSE"), path.join(here, "LICENSE-AGPL.txt"));

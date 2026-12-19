// Baut uds.sheets auf KI-CollabHub. Der Tabellen-Editor kommt aus einem CollabHub-Checkout:
// COLLABHUB_SRC=/pfad/zu/collabhub node build.mjs (Standard: ../../collabhub neben diesem Repo).
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { collabhubManifest } from "../shared/collabhub.js";

const here = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.resolve(process.env.COLLABHUB_SRC || path.join(here, "../../collabhub"));
if (!fs.existsSync(path.join(SRC, "web/kinds/sheet.js"))) { console.error(`CollabHub-Checkout fehlt: ${SRC} (COLLABHUB_SRC setzen)`); process.exit(1); }
let commit = "?";
try { commit = execFileSync("git", ["-C", SRC, "rev-parse", "--short", "HEAD"]).toString().trim(); } catch { /* kein git */ }
const mine = (p) => path.join(here, "node_modules", p);

const result = await build({
  entryPoints: ["src/plugin.js"],
  bundle: true,
  format: "esm",
  outfile: "dist/plugin.js",
  loader: { ".css": "text" },
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  // Eine einzige Yjs-Kopie für Editor und Brücke, sonst erkennt Yjs die Typen nicht
  alias: { "collabhub-web": path.join(SRC, "web"), yjs: mine("yjs"), lib0: mine("lib0"), "y-protocols": mine("y-protocols") },
  nodePaths: [path.join(here, "node_modules"), path.join(SRC, "node_modules")],
  banner: { js: `// uds.sheets: Editor aus KI-CollabHub ${commit}` },
  logLevel: "warning",
  legalComments: "none",
  metafile: true,
});
const bytes = Object.values(result.metafile.outputs)[0].bytes;
console.log(`dist/plugin.js: ${(bytes / 1048576).toFixed(2)} MiB (Limit 8 MiB), CollabHub ${commit}`);
if (bytes > 8 * 1024 * 1024) process.exit(1);

const bridge = fs.readFileSync(path.join(here, "../shared/collabhub-bridge.mjs"), "utf8");
const manifest = {
  id: "uds.sheets",
  name: "Tabellen",
  apiVersion: 1,
  description: "Tabellen mit Formeln für Kanäle, gespeichert in KI-CollabHub und live gemeinsam bearbeitet, auch von Agents.",
  host: collabhubManifest(bridge),
};
fs.writeFileSync(path.join(here, "dist/manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

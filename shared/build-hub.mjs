// Baut ein Plugin auf CollabHub. Der Editor kommt aus einem CollabHub-Checkout:
// COLLABHUB_SRC=/pfad/zu/collabhub node build.mjs (Standard: ../../collabhub neben diesem Repo).
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { collabhubManifest } from "./collabhub.js";

// here: Ordner des Plugins (mit src/, dist/, node_modules/); meta: {id, name, description}
// opts.stubs: { Paketname: Ersatzdatei } (z. B. große, ungenutzte Teile weglassen); opts.conditions: Export-Bedingungen;
// opts.plugins / opts.loader / opts.define: zusätzliche esbuild-Einstellungen (z. B. Presentons Shims für die Präsentation);
// opts.banner: zusätzliche Kopfzeile
export async function buildHubPlugin(here, meta, opts = {}) {
const SRC = path.resolve(process.env.COLLABHUB_SRC || path.join(here, "../../collabhub"));
if (!fs.existsSync(path.join(SRC, "web/kinds"))) { console.error(`CollabHub-Checkout fehlt: ${SRC} (COLLABHUB_SRC setzen)`); process.exit(1); }
let commit = "?";
try { commit = execFileSync("git", ["-C", SRC, "rev-parse", "--short", "HEAD"]).toString().trim(); } catch { /* kein git */ }
const mine = (p) => path.join(here, "node_modules", p);

const result = await build({
  entryPoints: [path.join(here, "src/plugin.js")],
  bundle: true,
  format: "esm",
  outfile: path.join(here, "dist/plugin.js"),
  loader: { ".css": "text", ".jsx": "jsx", ...(opts.loader ?? {}) },
  jsx: "automatic",
  ...(opts.conditions ? { conditions: opts.conditions } : {}),
  minify: true,
  define: { "process.env.NODE_ENV": '"production"', "import.meta.env": "{}", ...(opts.define ?? {}) },
  plugins: [...(Object.keys(opts.stubs ?? {}).length ? [{
    name: "stubs",
    setup(b) { for (const [pkg, file] of Object.entries(opts.stubs)) b.onResolve({ filter: new RegExp(`^${pkg.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}$`) }, () => ({ path: file })); },
  }] : []), ...(opts.plugins ?? [])],
  // Eine einzige Yjs-Kopie für Editor und Brücke, sonst erkennt Yjs die Typen nicht
  alias: { "collabhub-web": path.join(SRC, "web"), yjs: mine("yjs"), lib0: mine("lib0"), "y-protocols": mine("y-protocols") },
  nodePaths: [path.join(here, "node_modules"), path.join(SRC, "node_modules")],
  banner: { js: `// ${meta.id}: Editor aus CollabHub ${commit}${opts.banner ? `\n// ${opts.banner}` : ""}` },
  logLevel: "warning",
  legalComments: "none",
  metafile: true,
});
const bytes = Object.values(result.metafile.outputs)[0].bytes;
console.log(`dist/plugin.js: ${(bytes / 1048576).toFixed(2)} MiB (Limit 8 MiB), CollabHub ${commit}`);
if (bytes > 8 * 1024 * 1024) process.exit(1);

const bridge = fs.readFileSync(new URL("./collabhub-bridge.mjs", import.meta.url), "utf8");
const manifest = { ...meta, apiVersion: 1, host: collabhubManifest(bridge) };
  fs.writeFileSync(path.join(here, "dist/manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
}

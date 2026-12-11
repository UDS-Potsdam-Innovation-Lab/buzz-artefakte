// Prepares plugin bundles for the Buzz mobile app (iPad), which loads them at
// run time instead of building them in (buzz-mobile, PluginStore).
//
//   node publish.mjs <out-dir> <id>=<dist-dir>[@minHost] ...
//
// For each plugin it wraps <dist-dir>/plugin.js (an ES module exporting
// `apply`) into a classic script that leaves its exports in
// `__buzzPluginExports`, and writes <out-dir>/index.json with its size and
// SHA-256. The app only runs ids it allows, only over HTTPS, and only when
// the checksum matches. `minHost` marks bundles that need a newer app bridge;
// older apps skip them and keep what they have.
//
// The output goes to the `mobile-plugins` branch (see publish.sh).
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const [out, ...specs] = process.argv.slice(2);
if (!out || !specs.length) {
  console.error("Aufruf: node publish.mjs <out-dir> <id>=<dist-dir>[@minHost] ...");
  process.exit(2);
}
const ID = /^[a-z0-9]+(\.[a-z0-9-]+)+$/;
mkdirSync(out, { recursive: true });
const indexPath = join(out, "index.json");
const index = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : { version: 1, plugins: {} };

for (const spec of specs) {
  const m = /^([^=]+)=([^@]+)(?:@(\d+))?$/.exec(spec);
  if (!m || !ID.test(m[1])) throw new Error("Ungültige Angabe: " + spec);
  const [, id, dist, minHost] = m;
  const manifest = JSON.parse(readFileSync(join(dist, "manifest.json"), "utf8"));
  if (manifest.id !== id) throw new Error(`${dist}/manifest.json hat id ${manifest.id}, nicht ${id}`);
  const file = `${id}.js`;
  await build({
    entryPoints: [resolve(dist, "plugin.js")],
    bundle: true,
    format: "iife",
    globalName: "__buzzPluginExports",
    outfile: join(out, file),
    minify: true,
    target: "safari16",
    legalComments: "none",
    logLevel: "error",
  });
  const bytes = readFileSync(join(out, file));
  index.plugins[id] = {
    file,
    size: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    version: manifest.version ?? new Date().toISOString(),
    ...(minHost ? { minHost: Number(minHost) } : {}),
  };
  console.log(`${id}: ${bytes.length} Bytes${minHost ? `, minHost ${minHost}` : ""}`);
}
index.updated = new Date().toISOString();
writeFileSync(indexPath, JSON.stringify(index, null, 2) + "\n");

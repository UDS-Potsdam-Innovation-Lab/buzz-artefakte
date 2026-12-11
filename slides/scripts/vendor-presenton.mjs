// Kopiert die von uds.slides genutzten Presenton-Quellen (Apache 2.0) nach vendor/presenton.
// Aufruf: node scripts/vendor-presenton.mjs <presenton-checkout>
// Welche Dateien: alles, was esbuild ab src/presenton/entry.tsx aus servers/nextjs erreicht (metafile).
import { build } from "esbuild";
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const src = path.resolve(process.argv[2] ?? "");
const next = path.join(src, "servers/nextjs");
const out = path.resolve("vendor/presenton");
const entry = path.resolve("src/presenton/vendor-entry.tsx");
const result = await build({
  entryPoints: [entry], bundle: true, write: false, outdir: "/tmp/vendor-probe", format: "esm", metafile: true,
  tsconfig: path.join(next, "tsconfig.json"), absWorkingDir: next,
  nodePaths: [path.join(next, "node_modules")],
  external: ["react", "react-dom", "react/jsx-runtime"],
  loader: { ".css": "text", ".svg": "dataurl", ".png": "dataurl" }, logLevel: "error",
  plugins: [{ name: "at", setup(b) { b.onResolve({ filter: /^@\// }, (a) => b.resolve("./" + a.path.slice(2), { resolveDir: next, kind: a.kind })); } }],
});
// Ganz ersetzte Module (src/presenton/shims) nicht kopieren; mixpanel.ts enthält zudem Presentons Telemetrie-Token.
const REPLACED = new Set(["utils/mixpanel.ts", "utils/analytics.ts", "utils/api.ts", "app/(presentation-generator)/services/api/images.ts", "app/(presentation-generator)/services/api/presentation-generation.ts"]);
const files = Object.keys(result.metafile.inputs).filter((k) => !k.includes("node_modules") && !k.startsWith("..") && path.resolve(next, k).startsWith(next) && !REPLACED.has(k));
rmSync(out, { recursive: true, force: true });
for (const f of files) { const to = path.join(out, f); mkdirSync(path.dirname(to), { recursive: true }); cpSync(path.join(next, f), to); }
for (const f of ["LICENSE", "NOTICE"]) cpSync(path.join(src, f), path.join(out, f));
for (const f of ["messages/de.json", "tailwind.config.ts", "app/globals.css"]) { mkdirSync(path.dirname(path.join(out, f)), { recursive: true }); cpSync(path.join(next, f), path.join(out, f)); }
const commit = execFileSync("git", ["-C", src, "rev-parse", "HEAD"]).toString().trim();
writeFileSync(path.join(out, "VENDORED.md"), `Kopie aus https://github.com/presenton/presenton (Apache 2.0), Commit ${commit}, servers/nextjs.\nNicht von Hand ändern: Anpassungen gehören in src/presenton (Shims). Neu holen: node scripts/vendor-presenton.mjs <checkout>\n\nDateien:\n${files.sort().map((f) => "- " + f).join("\n")}\n`);
const pkg = JSON.parse(readFileSync(path.join(next, "package.json"), "utf8"));
console.log(files.length, "Dateien, Commit", commit.slice(0, 7));
console.log(JSON.stringify(pkg.dependencies));

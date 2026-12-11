// Baut das echte Host-CSS der Buzz-App (src/shared/styles/globals.css mit Tailwind) nach test/v2/host.css,
// damit die Testseite so aussieht wie im Plugin-Panel. Aufruf: node test/v2/host-css.mjs <Pfad zum buzz-app-Checkout mit node_modules>
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const root = process.argv[2];
if (!root) { console.error("Pfad zum buzz-app-Checkout fehlt"); process.exit(1); }
const rq = createRequire(join(root, "package.json"));
const postcss = rq("postcss");
const tw = rq("@tailwindcss/postcss");
const file = join(root, "src/shared/styles/globals.css");
const out = await postcss([(tw.default ?? tw)({ base: root, optimize: false })]).process(readFileSync(file, "utf8"), { from: file });
writeFileSync(new URL("./host.css", import.meta.url), out.css);
console.log("host.css", out.css.length, "Bytes");

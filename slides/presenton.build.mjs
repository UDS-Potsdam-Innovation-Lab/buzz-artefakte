// Gemeinsame esbuild-Einstellungen für Presentons Editor-Code (vendor/presenton) mit Buzz-Shims.
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const vendor = path.join(here, "vendor/presenton");
const shims = path.join(here, "src/presenton/shims");
const SHIM = {
  "@/utils/mixpanel": "mixpanel.ts",
  "@/utils/analytics": "analytics.ts",
  "@/utils/api": "api.ts",
  "@/app/(presentation-generator)/services/api/images": "images.ts",
  "@/app/(presentation-generator)/services/api/presentation-generation": "presentation-generation.ts",
  "next/image": "next-image.tsx",
  "next-intl": "next-intl.ts",
  "@/components/slide-editor/surface/exportAssets": "export-assets.ts",
  "@/lib/chart-browser": "chart-browser.ts",
};
// Kleine Eingriffe in vendor-Dateien beim Bauen (die Kopie bleibt unverändert). [Datei, gesucht, ersetzt]
const PATCHES = [
  // Schriften: /vendor/fonts/… liegt im Vorlagen-Repo unter _shared/fonts/…
  ["components/slide-editor/text/local-fonts.ts", "function fontSource(sourceUrl: string) {",
    "import { resolveFontUrl as __udsFont } from \"" + path.join(shims, "api.ts") + "\";\nfunction fontSource(sourceUrl: string) {\n  sourceUrl = __udsFont(sourceUrl);"],
];
import { readFile } from "node:fs/promises";
export const presentonPlugin = {
  name: "presenton",
  setup(b) {
    b.onResolve({ filter: /^(@\/|next\/image$|next-intl$)/ }, async (a) => {
      if (SHIM[a.path]) return { path: path.join(shims, SHIM[a.path]) };
      if (a.path.startsWith("@/")) return b.resolve("./" + a.path.slice(2), { resolveDir: vendor, kind: a.kind });
      return undefined;
    });
    b.onResolve({ filter: /^@presenton-real\// }, (a) => b.resolve("./" + a.path.slice("@presenton-real/".length), { resolveDir: vendor, kind: a.kind }));
    b.onLoad({ filter: /vendor\/presenton\/.*\.tsx?$/ }, async (a) => {
      const rel = path.relative(vendor, a.path);
      const mine = PATCHES.filter(([f]) => f === rel);
      if (!mine.length) return undefined;
      let text = await readFile(a.path, "utf8");
      for (const [, from, to] of mine) {
        if (!text.includes(from)) throw new Error(`Patch passt nicht mehr: ${rel}: ${from}`);
        text = text.replace(from, to);
      }
      return { contents: text, loader: a.path.endsWith("x") ? "tsx" : "ts", resolveDir: path.dirname(a.path) };
    });
    b.onResolve({ filter: /^mixpanel-browser$/ }, () => ({ path: path.join(shims, "mixpanel.ts") }));
  },
};
export const presentonOptions = {
  loader: { ".css": "text", ".svg": "dataurl", ".png": "dataurl", ".tsx": "tsx", ".ts": "ts" },
  jsx: "automatic",
  conditions: ["production"],
  define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_FAST_API": '""', "process.env": "{}" },
  nodePaths: [path.join(here, "node_modules")],
  plugins: [presentonPlugin],
};

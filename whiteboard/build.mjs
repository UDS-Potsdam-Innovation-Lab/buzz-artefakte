import { build } from "esbuild";
import { fileURLToPath } from "node:url";
const stub = fileURLToPath(new URL("./stubs/mermaid-to-excalidraw.js", import.meta.url));
const result = await build({
  entryPoints: ["src/plugin.js"],
  bundle: true,
  format: "esm",
  outfile: "dist/plugin.js",
  loader: { ".css": "text", ".jsx": "jsx" },
  jsx: "automatic",
  minify: true,
  conditions: ["production"],
  define: { "process.env.NODE_ENV": '"production"', "import.meta.env": "{}" },
  logLevel: "warning",
  legalComments: "none",
  metafile: true,
  plugins: [{
    name: "stubs",
    setup(b) {
      b.onResolve({ filter: /^@excalidraw\/mermaid-to-excalidraw$/ }, () => ({ path: stub }));
    },
  }],
});
const bytes = Object.values(result.metafile.outputs)[0].bytes;
console.log(`dist/plugin.js: ${(bytes / 1048576).toFixed(2)} MiB (Limit 8 MiB)`);
if (bytes > 8 * 1024 * 1024) process.exit(1);

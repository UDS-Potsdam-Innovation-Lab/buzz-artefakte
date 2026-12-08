import { build } from "esbuild";
const result = await build({
  entryPoints: ["src/plugin.js"],
  bundle: true,
  format: "esm",
  outfile: "dist/plugin.js",
  loader: { ".css": "text" },
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
  legalComments: "none",
  metafile: true,
});
const bytes = Object.values(result.metafile.outputs)[0].bytes;
console.log(`dist/plugin.js: ${(bytes / 1048576).toFixed(2)} MiB (Limit 8 MiB)`);
if (bytes > 8 * 1024 * 1024) process.exit(1);

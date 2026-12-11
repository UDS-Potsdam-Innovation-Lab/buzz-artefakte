import { build } from "esbuild";
import { presentonOptions } from "../../presenton.build.mjs";
const r = await build({ entryPoints: ["test/presenton/harness.tsx"], bundle: true, format: "esm", outfile: "test/presenton/harness.js", minify: true, metafile: true, logLevel: "warning", ...presentonOptions });
console.log("harness.js", (Object.values(r.metafile.outputs)[0].bytes / 1048576).toFixed(2), "MiB");

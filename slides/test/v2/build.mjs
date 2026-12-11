import { build } from "esbuild";
import { presentonOptions } from "../../presenton.build.mjs";
await build({ entryPoints: ["test/v2/harness.jsx"], bundle: true, format: "esm", outfile: "test/v2/harness.js", logLevel: "warning", ...presentonOptions });
console.log("ok");

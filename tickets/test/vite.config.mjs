import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { homedir } from "node:os";
import { resolve } from "node:path";
// Checkout dieses Repos (für die gebauten dist/plugin.js); per ARTEFAKTE_DIR überschreibbar.
const repo = resolve(process.env.ARTEFAKTE_DIR ?? resolve(homedir(), ".buzz/REPOS/buzz-artefakte"));
process.env.VITE_ARTEFAKTE_DIR = repo;
export default defineConfig({ root: __dirname, plugins: [react()], server: { port: 5198, fs: { allow: [repo, process.cwd()] } }, optimizeDeps: { exclude: [] }, build: { target: "esnext" }, esbuild: { target: "esnext" } });

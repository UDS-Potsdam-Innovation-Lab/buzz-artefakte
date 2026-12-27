import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Nur bauen (vite build), ausgeliefert wird mit shim.mjs: ohne Vites Neuladen und mit der CSP von Buzz als Kopf
export default defineConfig({ root: __dirname, plugins: [react()], build: { target: "esnext", outDir: "dist", emptyOutDir: true }, esbuild: { target: "esnext" } });

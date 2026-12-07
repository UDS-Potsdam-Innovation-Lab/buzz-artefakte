import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({ root: __dirname, plugins: [react()], server: { port: 5199, fs: { allow: ["/home/uds2027/.buzz"] } }, optimizeDeps: { exclude: [] }, build: { target: "esnext" }, esbuild: { target: "esnext" } });

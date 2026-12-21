import "../src/shared/design-system/styles/globals.css";
import * as React from "react";
import { createRoot } from "react-dom/client";
import { pluginUi } from "../src/features/plugin-ui/service";
const SHIM = "http://localhost:5301";
const params = new URLSearchParams(location.search);
// wie Buzz 1.0.21: data-color-mode am html (keine Klasse "dark" mehr)
document.documentElement.dataset.colorMode = params.get("dark") === "1" ? "dark" : "light";
const post = async (p: string, j: any) => (await fetch(SHIM + p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(j) })).json();
const info = await post("/info", {});
const VIEWER = info.pubkey, RELAY = "b".repeat(64);
const CH = [["11111111-1111-4111-8111-111111111111", "infra"], ["22222222-2222-4222-8222-222222222222", "allgemein"]];
const summaries = CH.map(([id, name]) => ({ id, name, channelType: "stream" }));
const events: any[] = CH.flatMap(([id, name]) => [
  { kind: 39002, pubkey: RELAY, created_at: 1, tags: [["d", id], ["p", VIEWER]], content: "", id: "m" + id },
  { kind: 39000, pubkey: RELAY, created_at: 1, tags: [["d", id], ["name", name]], content: "", id: "x" + id }]);
const tag = (e: any, k: string) => e.tags.filter((t: any) => t[0] === k).map((t: any) => t[1]);
const match = (e: any, f: any) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && Object.keys(f).filter((k) => k.startsWith("#")).every((k) => tag(e, k.slice(1)).some((v: string) => f[k].includes(v)));
const session = {
  viewer: VIEWER, relayAuthor: RELAY,
  channels: { ensureList() {}, subscribeList() { return () => {}; }, list: () => ({ status: "ready", channels: summaries }) },
  profiles: { ensure: async () => {}, snapshot: () => new Map(), subscribe: () => () => {} },
  async snapshotRead(filters: any[]) { return events.filter((e) => filters.some((f) => match(e, f))); },
  configArtifactWriter: { async sign(t: any) { return post("/sign", t); }, async publish() { const e = new Error("Login darf nicht veröffentlichen"); console.error("PUBLISH", e.stack); throw e; } },
};
const host = {
  request: (r: any) => post("/request", r),
  // wie Buzz: nur erklärte Herkunft (networkOrigins), Antwort als Uint8Array
  async requestBytes(r: any) { const x = await post("/requestBytes", r); const s = atob(x.body || ""); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return { status: x.status, headers: x.headers || {}, body: b }; },
  async spawn(id: string, { args, env, onStdout }: any) {
    const ws = new WebSocket(`ws://localhost:5301/spawn?args=${encodeURIComponent(JSON.stringify(args))}&env=${encodeURIComponent(JSON.stringify(env))}`);
    let resolveExit: any; const exited = new Promise((r) => (resolveExit = r));
    const open = new Promise((r) => (ws.onopen = r));
    ws.onmessage = (m) => { const x = JSON.parse(m.data); if (x.t === "out") onStdout(x.d); else resolveExit(x.code); };
    await open;
    return { write: async (d: string) => ws.send(JSON.stringify({ t: "write", d })), end: async (d = "") => ws.send(JSON.stringify({ t: "end", d })), kill: async () => ws.send(JSON.stringify({ t: "kill" })), exited };
  },
};
(window as any).__opened = [];
// Wie Buzz: window.open tut nichts (WKWebView), externe Links öffnet nur der Link-Opener
// bei echten <a target="_blank"> ohne preventDefault (Klick blubbert bis window).
window.open = ((u: string) => { console.error("window.open benutzt: " + u); return null; }) as any;
window.addEventListener("click", (e) => {
  if (e.defaultPrevented) return;
  const a = (e.target as Element)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a || a.target !== "_blank" || !/^https?:/.test(a.href)) return;
  e.preventDefault(); (window as any).__opened.push(a.href);
});
(window as any).__shim = post;
let Page: any = null;
const ctx: any = {
  react: React, host,
  reflect: { get: (k: string) => (k === "ui" ? pluginUi : undefined) },
  pages: { register: (p: any) => { Page = p.component; } },
  panels: { register() {}, requestOpen() { return false; } },
  agents: { addTool(t: any) { ((window as any).__tools ??= {})[t.name] = t; }, addInstructions() {}, relay: () => null },
  relay: { snapshot: () => ({ session, origin: "https://udslab.communities.buzz.xyz" }) },
};
const mod = await import(/* @vite-ignore */ "/@fs" + import.meta.env.VITE_ARTEFAKTE_DIR + "/" + (new URLSearchParams(location.search).get("plugin") || "sheets") + "/dist/plugin.js");
mod.apply(ctx);
createRoot(document.getElementById("root")!).render(
  React.createElement("div", { style: { height: "100%", background: "var(--surface-base)", color: "var(--text-primary)", overflow: "auto", display: "flex", flexDirection: "column" } }, React.createElement(Page)));

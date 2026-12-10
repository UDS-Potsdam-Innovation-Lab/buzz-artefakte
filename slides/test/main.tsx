import "../src/shared/design-system/styles/globals.css";
import * as React from "react";
import { createRoot } from "react-dom/client";
import { pluginUi } from "../src/features/plugin-ui/service";

// Mock-Relay für uds.slides: Kanäle, Artefakte (kind 45010), Agent mit client.publish/query.
const params = new URLSearchParams(location.search);
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
const VIEWER = "a".repeat(64), RELAY = "b".repeat(64), AGENT = "e".repeat(64), LISA = "d".repeat(64);
const CH = [["11111111-1111-4111-8111-111111111111", "infra"], ["22222222-2222-4222-8222-222222222222", "allgemein"]];
const events: any[] = [];
let n = 0;
const tag = (e: any, k: string) => e.tags.filter((t: any) => t[0] === k).map((t: any) => t[1]);
function match(e: any, f: any) {
  if (f.kinds && !f.kinds.includes(e.kind)) return false;
  if (f.authors && !f.authors.includes(e.pubkey)) return false;
  for (const k of Object.keys(f)) if (k.startsWith("#") && !tag(e, k.slice(1)).some((v: string) => f[k].includes(v))) return false;
  return true;
}
const summaries = CH.map(([id, name]) => ({ id, name, channelType: "stream", members: [VIEWER, LISA, AGENT], lastActivityAt: Math.floor(Date.now() / 1000) }));
async function read(filters: any[]) {
  await new Promise((r) => setTimeout(r, 120));
  let out = events.filter((e) => filters.some((f) => match(e, f)));
  if (filters.some((f) => f.artifact === "current")) {
    const m = new Map(); for (const e of out) { const d = tag(e, "d")[0]; if (!m.has(d) || m.get(d).created_at <= e.created_at) m.set(d, e); }
    out = [...m.values()].filter((e) => tag(e, "op")[0] !== "delete");
  }
  return out;
}
// Relay-Regel NIP-AR: prev muss die aktuelle Revision sein.
function check(e: any) {
  const d = tag(e, "d")[0], prev = tag(e, "prev")[0];
  const head = events.filter((x) => tag(x, "d")[0] === d).at(-1);
  if (prev && head && head.id !== prev) throw new Error("conflict: prev is not the current revision");
}
const messages: any[] = [];
const post = (author: string) => async (c: string, t: string) => { messages.push({ id: "msg" + messages.length, channelId: c, content: t, authorId: author }); (window as any).__rerender?.(); return "m"; };
const session: any = {
  viewer: VIEWER, relayAuthor: RELAY,
  channels: { ensureList() {}, subscribeList() { return () => {}; }, list: () => ({ status: "ready", channels: summaries }) },
  profiles: { ensure: async () => {}, snapshot: () => new Map<string, any>([[VIEWER, { name: "jan" }], [LISA, { name: "Lisa" }], [AGENT, { name: "Infra", isAgent: true }]]), subscribe: () => () => {} },
  snapshotRead: read,
  configArtifactWriter: {
    async sign(t: any) { return { ...t, pubkey: VIEWER, id: (++n).toString(16).padStart(64, "0") }; },
    async publish(e: any) { await new Promise((r) => setTimeout(r, 150)); check(e); events.push(e); (window as any).__published = ((window as any).__published ?? 0) + 1; },
  },
  messages: { send: post(VIEWER), reply: (c: string, _r: string, t: string) => post(VIEWER)(c, t) },
};
(window as any).__agent = {
  pubkey: AGENT, key: "agent",
  query: read,
  async publish(t: any) { const e = { ...t, pubkey: AGENT, id: (++n).toString(16).padStart(64, "0") }; if (e.kind === 9) { messages.push({ id: "msg" + messages.length, channelId: tag(e, "h")[0], content: e.content, authorId: AGENT }); (window as any).__rerender?.(); return e; } check(e); events.push(e); return e; },
};
(window as any).__events = events;
(window as any).__messages = messages;
let Page: any = null;
const ctx: any = {
  react: React,
  reflect: { get: (k: string) => (k === "ui" ? pluginUi : undefined) },
  pages: { register: (p: any) => { Page = p.component; } },
  panels: { register(p: any) { ((window as any).__panels ??= {})[p.id] = p; }, requestOpen() { return false; }, useTabTitle() {} },
  agents: { addTool(t: any) { ((window as any).__tools ??= {})[t.name] = t; }, addInstructions() {}, relay: () => null },
  relay: { snapshot: () => ({ session }) },
  conversation: {
    registerMessage(r: any) { (window as any).__renderer = r; },
    ui: { Markdown: ({ content }: any) => React.createElement("div", { style: { whiteSpace: "pre-wrap" } }, content) },
  },
};
const mod = await import(/* @vite-ignore */ "/@fs" + import.meta.env.VITE_ARTEFAKTE_DIR + "/slides/dist/plugin.js");
mod.apply(ctx);
function Chat() {
  const [, tick] = React.useState(0);
  (window as any).__rerender = () => tick((x) => x + 1);
  const R = (window as any).__renderer;
  return React.createElement("div", { style: { maxWidth: 720, margin: "0 auto", padding: 16, display: "grid", gap: 16 } },
    ...messages.map((m) => React.createElement("div", { key: m.id, style: { display: "grid", gap: 4 } },
      React.createElement("strong", null, m.authorId === AGENT ? "Infra" : "jan"),
      R.matches(m) ? React.createElement(R.component, { message: m, open: (t: string) => { (window as any).__opened = t; return true; } }) : React.createElement("div", null, m.content))));
}
function Panel() {
  const P = (window as any).__panels.slides;
  return React.createElement("div", { style: { width: 520, height: "100%", borderLeft: "1px solid var(--border-standard)" } },
    React.createElement(P.component, { target: params.get("target") ?? undefined, channelContext: { channelId: CH[0][0] } }));
}
createRoot(document.getElementById("root")!).render(
  React.createElement("div", { style: { height: "100%", background: "var(--surface-base)", color: "var(--text-primary)", overflow: "auto", display: "flex", flexDirection: "column" } },
    React.createElement(params.get("chat") ? Chat : params.get("panel") ? Panel : Page, { navigation: params.get("route") ? { target: { route: { params: JSON.parse(params.get("route")!) } } } : undefined })));

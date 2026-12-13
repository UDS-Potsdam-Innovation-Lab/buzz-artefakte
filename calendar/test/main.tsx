import "../src/shared/design-system/styles/globals.css";
import * as React from "react";
import { createRoot } from "react-dom/client";
import { pluginUi } from "../src/features/plugin-ui/service";

const params = new URLSearchParams(location.search);
delete (window as any).showOpenFilePicker;
if (params.get("dark") === "1") document.documentElement.classList.add("dark");
const VIEWER = "a".repeat(64), RELAY = "b".repeat(64);
const CH = [["11111111-1111-4111-8111-111111111111", "infra"], ["22222222-2222-4222-8222-222222222222", "allgemein"], ["33333333-3333-4333-8333-333333333333", "whiteboards-test"]];
const events: any[] = [];
let n = 0;
for (const [id, name] of CH) {
  events.push({ kind: 39002, pubkey: RELAY, created_at: 1, tags: [["d", id], ["p", VIEWER]], content: "", id: "m" + id });
  events.push({ kind: 39000, pubkey: RELAY, created_at: 1, tags: [["d", id], ["name", name]], content: "", id: "x" + id });
}
const tag = (e: any, k: string) => e.tags.filter((t: any) => t[0] === k).map((t: any) => t[1]);
function match(e: any, f: any) {
  if (f.kinds && !f.kinds.includes(e.kind)) return false;
  if (f.authors && !f.authors.includes(e.pubkey)) return false;
  for (const k of Object.keys(f)) if (k.startsWith("#") && !tag(e, k.slice(1)).some((v: string) => f[k].includes(v))) return false;
  return true;
}
const DMPK = "c".repeat(64), LISA = "d".repeat(64), AGENT = "e".repeat(64);
const summaries = [
  { id: CH[0][0], name: "infra", channelType: "stream", members: [VIEWER, LISA, AGENT] },
  { id: CH[1][0], name: "allgemein", channelType: "stream", members: [VIEWER, LISA] },
  { id: CH[2][0], name: "whiteboards-test", channelType: "stream" },
  { id: "44444444-4444-4444-8444-444444444444", name: "dm-1d7ca01b-0e843910", channelType: "dm", hidden: true, participants: [DMPK] },
  { id: "55555555-5555-4555-8555-555555555555", name: "agent-config-xyz", channelType: "system" },
  { id: "66666666-6666-4666-8666-666666666666", name: "alt", channelType: "stream", archived: true },
  // Doppelte und gleichnamige Fälle, wie jan sie sah.
  { id: "77777777-7777-4777-8777-777777777777", name: "ds-foundation", channelType: "stream", private: true, members: ["a","b","c","d","e"], lastActivityAt: Math.floor(Date.now()/1000) - 3600 },
  { id: "77777777-7777-4777-8777-777777777777", name: "ds-foundation", channelType: "stream", private: true, members: ["a","b","c","d","e"] },
  { id: "88888888-8888-4888-8888-888888888888", name: "ds-foundation", channelType: "solo", lastActivityAt: Math.floor(Date.now()/1000) - 86400 * 9 },
  { id: "99999999-9999-4999-8999-999999999999", name: "ds-foundation-alt", channelType: "stream", archived: true },
  { id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", name: "wird-geladen", channelType: "stream", metadataPending: true },
  ...(params.get("many") ? Array.from({ length: 60 }, (_, i) => ({ id: `bbbbbbbb-bbbb-4bbb-8bbb-${String(i).padStart(12, "0")}`, name: `projekt-${["alpha","beta","gamma","delta","omega"][i % 5]}-${i}`, channelType: i % 7 ? "stream" : "forum", members: Array(3 + (i % 9)).fill("x"), lastActivityAt: Math.floor(Date.now()/1000) - i * 40000 })) : []),
];
const session = {
  viewer: VIEWER, relayAuthor: RELAY,
  channels: params.get("legacy") ? undefined : { ensureList() {}, subscribeList() { return () => {}; }, list: () => ({ status: "ready", channels: summaries }) },
  attachments: { async upload(file: File, channel: string) {
    const url = "https://media.test/" + Math.random().toString(16).slice(2);
    const data = await new Promise<string>((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result as string); fr.readAsDataURL(file); });
    (window as any).__media = { ...((window as any).__media ?? {}), [url]: data };
    (window as any).__uploads = ((window as any).__uploads ?? 0) + 1;
    return { url, name: file.name, type: file.type, size: file.size, sha256: "x" };
  } },
  media: (url: string) => (window as any).__media?.[url],
  profiles: { ensure: async () => {}, snapshot: () => new Map<string, any>([[DMPK, { name: "Lisa" }], [VIEWER, { name: "jan" }], [LISA, { name: "Lisa" }], [AGENT, { name: "Infra", isAgent: true }]]), subscribe: () => () => {} },
  async snapshotRead(filters: any[]) {
    await new Promise((r) => setTimeout(r, 150));
    let out = events.filter((e) => filters.some((f) => match(e, f)));
    if (filters.some((f) => f.artifact === "current")) {
      const m = new Map(); for (const e of out) { const d = tag(e, "d")[0]; if (!m.has(d) || m.get(d).created_at <= e.created_at) m.set(d, e); }
      out = [...m.values()];
    }
    return out;
  },
  configArtifactWriter: {
    async sign(t: any) { return { ...t, pubkey: VIEWER, id: (++n).toString(16).padStart(64, "0"), created_at: t.created_at + n * 0 }; },
    async publish(e: any) { await new Promise((r) => setTimeout(r, 200)); events.push(e); (window as any).__published = ((window as any).__published ?? 0) + 1; },
  },
};
const messages: any[] = [];
(window as any).__messages = messages;
(session as any).messages = {
  async send(channel: string, text: string) { messages.push({ id: "msg" + messages.length, channelId: channel, content: text, authorId: VIEWER }); (window as any).__rerender?.(); return "msg"; },
  async reply(channel: string, root: string, text: string) { messages.push({ id: "msg" + messages.length, channelId: channel, root, content: text, authorId: AGENT }); (window as any).__rerender?.(); return "msg"; },
};
const agentSession = { ...session, viewer: AGENT, messages: { send: async (c: string, t: string) => { messages.push({ id: "msg" + messages.length, channelId: c, content: t, authorId: AGENT }); (window as any).__rerender?.(); return "m"; }, reply: async (c: string, r: string, t: string) => { messages.push({ id: "msg" + messages.length, channelId: c, content: t, authorId: AGENT }); (window as any).__rerender?.(); return "m"; } }, configArtifactWriter: { async sign(t: any) { return { ...t, pubkey: AGENT, id: (++n).toString(16).padStart(64, "0") }; }, publish: session.configArtifactWriter.publish } };
(window as any).__events = events;
let Page: any = null;
const ctx: any = {
  react: React,
  reflect: { get: (k: string) => (k === "ui" ? pluginUi : undefined) },
  pages: { register: (p: any) => { Page = p.component; } },
  panels: { register(p: any) { ((window as any).__panels ??= {})[p.id] = p; }, requestOpen() { return false; } },
  agents: { addTool(t: any) { ((window as any).__tools ??= {})[t.name] = t; }, addInstructions() {}, relay: (k: any) => (k === "agent" ? { snapshot: () => ({ session: agentSession }) } : null) },
  relay: { snapshot: () => ({ session }) },
  conversation: {
    registerMessage(r: any) { (window as any).__renderer = r; },
    registerTool(t: any) { (window as any).__tool = t; },
    ui: { Markdown: ({ content }: any) => React.createElement("div", { style: { whiteSpace: "pre-wrap" } }, content) },
  },
};
const mod = await import(/* @vite-ignore */ "/@fs" + import.meta.env.VITE_ARTEFAKTE_DIR + "/calendar/dist/plugin.js");
mod.apply(ctx);
function Chat() {
  const [, tick] = React.useState(0);
  (window as any).__rerender = () => tick((n) => n + 1);
  const R = (window as any).__renderer, T = (window as any).__tool;
  return React.createElement("div", { style: { maxWidth: 720, margin: "0 auto", padding: 16, display: "grid", gap: 16 } },
    ...messages.map((m) => React.createElement("div", { key: m.id, style: { display: "grid", gap: 4 } },
      React.createElement("strong", null, m.authorId === AGENT ? "Infra" : "jan"),
      R.matches(m) ? React.createElement(R.component, { message: m, open: (t: string) => { (window as any).__opened = t; return true; }, canOpen: () => true }) : React.createElement("div", null, m.content))),
    React.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center", border: "1px solid var(--border-standard)", borderRadius: 10, padding: 8 } },
      React.createElement(T.component, { channelId: CH[0][0], disabled: false, insertResource: (r: any) => { (window as any).__draft = `[${r.label}](${r.uri})`; (window as any).__rerender(); return true; } }),
      React.createElement("span", { id: "draft" }, (window as any).__draft ?? "Nachricht …")));
}
createRoot(document.getElementById("root")!).render(
  React.createElement("div", { style: { height: "100%", background: "var(--surface-base)", color: "var(--text-primary)", overflow: "auto" } }, React.createElement(params.get("chat") ? Chat : Page)));

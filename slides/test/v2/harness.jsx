// Testseite für die v2-Oberfläche ohne Buzz: echtes Plugin-UI (setupV2) mit nachgebautem Relay.
import React from "react";
import { createRoot } from "react-dom/client";
import { buzzKit, ensureStyle } from "../../../shared/buzz-kit.js";
import { setupV2 } from "../../src/v2.js";
import { SLIDES_CSS } from "../../src/plugin.js";
import { fakeRelay, ME, BOB, AGENT } from "../fake-relay.mjs";
import { createDeckStore } from "../../src/deck-store.js";
import { relayMetadataProblem } from "../relay-media-check.mjs";

const params = new URLSearchParams(location.search);
const relay = fakeRelay();
window.relay = relay;
let viewer = params.get("as") === "bob" ? BOB : ME;
// Wie in Buzz: Vorlagen-Dateien nur über ctx.host.requestBytes (index-host.html hat die CSP der App, der Test reicht window.hostBytes durch).
// Wie Buzz' byte_admission (src-tauri/src/host_files.rs): eine Anfrage zur Zeit, höchstens 16 wartende, sonst sofort Fehler.
let hostBusy = Promise.resolve(), hostWaiting = 0;
const admit = (job) => { if (hostWaiting >= 16) return Promise.reject(new Error("Byte operation queue is full")); hostWaiting++; const run = hostBusy.then(() => { hostWaiting--; return job(); }); hostBusy = run.catch(() => {}); return run; };
const host = window.hostBytes ? { requestBytes: ({ url, maxBytes }) => admit(async () => { const r = await window.hostBytes(url); const body = Uint8Array.from(atob(r.b64), (c) => c.charCodeAt(0)); if (body.length > maxBytes) throw new Error("zu groß"); return { status: r.status, headers: {}, body }; }) } : undefined;
// ?menu=1: einfaches Aufklappmenü wie ui.Menu des Hosts (role=menu, Einträge role=menuitem, Trennlinien).
function FakeMenu({ icon, label, items, ...rest }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => { if (!open) return; const off = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); }; document.addEventListener("pointerdown", off); return () => document.removeEventListener("pointerdown", off); }, [open]);
  return (<span ref={ref} style={{ position: "relative", display: "inline-flex" }}>
    <button type="button" aria-label={rest["aria-label"] ?? label} aria-haspopup="menu" aria-expanded={open} className="fake-menu-trigger" onClick={() => setOpen((o) => !o)}>{icon ?? label}</button>
    {open ? <div role="menu" className="fake-menu">{items.map((i, k) => i.kind === "separator" ? <hr key={k} /> :
      <button key={k} type="button" role="menuitem" data-tone={i.tone} disabled={i.disabled} aria-checked={i.kind === "checkbox" ? !!i.checked : undefined} onClick={() => { setOpen(false); if (i.kind === "checkbox") i.onCheckedChange?.(!i.checked); else i.onSelect?.(); }}>{i.label}</button>)}</div> : null}
  </span>);
}
if (params.has("menu")) document.head.append(Object.assign(document.createElement("style"), { textContent: `
.fake-menu-trigger{all:unset;cursor:pointer;display:inline-grid;place-items:center;width:28px;height:28px;border-radius:6px;color:var(--text-secondary)}
.fake-menu-trigger:hover,.fake-menu-trigger[aria-expanded=true]{background:var(--affordance-subtle-hover,rgba(0,0,0,.06))}
.fake-menu{position:absolute;top:100%;right:0;z-index:50;min-width:180px;display:flex;flex-direction:column;padding:4px;background:var(--surface-raised,#fff);border:1px solid var(--border-standard);border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.18)}
.fake-menu button{all:unset;cursor:pointer;padding:6px 10px;border-radius:6px;font-size:14px;color:var(--text-standard)}
.fake-menu button:hover{background:var(--affordance-subtle-hover,rgba(0,0,0,.06))}
.fake-menu button[data-tone=destructive]{color:var(--text-danger,#c0392b)}
.fake-menu hr{border:0;border-top:1px solid var(--border-standard);margin:4px 0;width:100%}` }));
const fakeUi = params.has("menu") ? { Menu: FakeMenu, menuItemKinds: true } : undefined;
const ctx = { react: React, host, reflect: { get: (k) => (k === "ui" ? fakeUi : undefined) }, relay: { snapshot: () => ({ session: relay.session(viewer) }) } };
const kit = buzzKit(ctx);
// Wie session.attachments in Buzz (Ablage): hier als blob:-Adresse, damit das Bild ohne Medienserver erscheint.
// Wie der Relay: Bilder mit Metadaten werden abgelehnt (buzz-media validation.rs).
window.relayRejects = [];
// Wie Buzz: Die Ablage liefert eine Relay-Adresse, die ohne Anmeldung nicht lädt (hier: nicht auflösbarer Host).
// Anzeigen geht nur über session.media (in Buzz: buzz-media-Protokoll mit Blossom-Anmeldung), hier als blob:-Adresse.
// Fortschritt wie attachments.upload(file, channel, signal, progress) in Buzz 1.0.14.
const relayMedia = new Map();
window.mediaCalls = 0;
window.progressCalls = [];
const RELAY = "https://relay.invalid/media/";
const attachments = { upload: async (file, channel, signal, progress) => {
  if (!channel) throw new Error("denied");
  const why = relayMetadataProblem(new Uint8Array(await file.arrayBuffer()));
  if (why) { window.relayRejects.push(why); throw new Error("This file needs metadata cleanup before it can be uploaded."); }
  for (const k of [0, 0.25, 0.5, 0.75, 1]) { progress?.(Math.round(file.size * k), file.size); window.progressCalls.push(k); await new Promise((ok) => setTimeout(ok, 150)); }
  const id = Array.from(crypto.getRandomValues(new Uint8Array(32)), (x) => x.toString(16).padStart(2, "0")).join("");
  const url = RELAY + id + ".png";
  relayMedia.set(url, URL.createObjectURL(file));
  return { url, name: file.name, type: file.type, size: file.size, sha256: id };
} };
window.mediaChannels = [];
const media = (url, size, channel) => { if (url.startsWith(RELAY)) { window.mediaCalls++; window.mediaChannels.push(channel); return relayMedia.get(url); } return /^https:/.test(url) ? url : undefined; };
// window.failSave = true: Speichern scheitert wie offline (Entwürfe bleiben erhalten, „Erneut speichern“).
const failingWriter = (w) => w && { ...w, sign: (...a) => w.sign(...a), publish: async (...a) => { if (window.failSave) throw new Error("offline"); return w.publish(...a); } };
window.uploads = [];
// Chat-Kanal für „Mit KI“: ?chat=agent (Kanal mit Agent „Fizz“) oder ?chat=leer (ohne Agent); gesendete Nachrichten in window.sent.
const CHAT = "0f2e50d9-0c7f-4681-b584-8cc65b08d71b";
const chatMode = params.get("chat");
window.sent = [];
const profileMap = new Map([[AGENT, { name: "Fizz", isAgent: true }], [BOB, { name: "Bob" }], [ME, { name: "Jan" }]]);
const chatExtras = { profiles: { snapshot: () => profileMap, subscribe: () => () => {}, ensure: async () => {} },
  channels: { get: (id) => (id === CHAT ? { id, members: chatMode === "leer" ? [ME, BOB] : [ME, BOB, AGENT] } : undefined) },
  messages: { send: async (channel, text, mentions) => { window.sent.push({ channel, text, mentions }); return "m1"; } } };
const withUploads = (s) => Object.assign(Object.create(s), chatExtras, { media, configArtifactWriter: failingWriter(s.configArtifactWriter), attachments: { upload: async (...a) => { window.uploads.push(a[1]); return attachments.upload(...a); } } });
const v2 = setupV2(ctx, kit, () => withUploads(relay.session(viewer)));
window.v2store = v2.store; window.storeFor = (who) => createDeckStore(() => relay.session(who === "bob" ? BOB : who === "agent" ? AGENT : ME)); window.setViewer = (v) => { viewer = v === "bob" ? BOB : ME; };
// Echtes Plugin-CSS (wie in Buzz), kein eigenes Test-CSS: das Host-CSS der Buzz-App lädt index.html (host.css, siehe test/v2/host-css.mjs).
ensureStyle("uds-slides-css", SLIDES_CSS);
document.documentElement.dataset.colorMode = params.get("mode") === "light" ? "light" : "dark";

function App() {
  const [open, setOpen] = React.useState(null);
  window.openDeck = setOpen;
  return open ? <v2.Editor key={open.id} channel={open.channel} id={open.id} onBack={() => setOpen(null)} chatChannel={chatMode ? CHAT : undefined} /> : <v2.Overview onOpen={(d) => setOpen(d)} />;
}
createRoot(document.getElementById("root")).render(<div className="shell-background" style={{ height: "100vh", background: "var(--surface-panel)", color: "var(--text-standard)" }}><App /></div>);
window.ready = true;

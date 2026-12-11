// Testseite für die v2-Oberfläche ohne Buzz: echtes Plugin-UI (setupV2) mit nachgebautem Relay.
import React from "react";
import { createRoot } from "react-dom/client";
import { buzzKit, ensureStyle } from "../../../shared/buzz-kit.js";
import { setupV2 } from "../../src/v2.js";
import { SLIDES_CSS } from "../../src/plugin.js";
import { fakeRelay, ME, BOB } from "../fake-relay.mjs";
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
const ctx = { react: React, host, reflect: { get: () => undefined }, relay: { snapshot: () => ({ session: relay.session(viewer) }) } };
const kit = buzzKit(ctx);
// Wie session.attachments in Buzz (Ablage): hier als blob:-Adresse, damit das Bild ohne Medienserver erscheint.
// Wie der Relay: Bilder mit Metadaten werden abgelehnt (buzz-media validation.rs).
window.relayRejects = [];
const attachments = { upload: async (file, channel) => { if (!channel) throw new Error("denied"); const why = relayMetadataProblem(new Uint8Array(await file.arrayBuffer())); if (why) { window.relayRejects.push(why); throw new Error("This file needs metadata cleanup before it can be uploaded."); } return { url: URL.createObjectURL(file), name: file.name, type: file.type, size: file.size, sha256: "" }; } };
window.uploads = [];
const withUploads = (s) => Object.assign(Object.create(s), { attachments: { upload: async (...a) => { window.uploads.push(a[1]); return attachments.upload(...a); } } });
const v2 = setupV2(ctx, kit, () => withUploads(relay.session(viewer)));
window.v2store = v2.store; window.storeFor = (who) => createDeckStore(() => relay.session(who === "bob" ? BOB : ME)); window.setViewer = (v) => { viewer = v === "bob" ? BOB : ME; };
// Echtes Plugin-CSS (wie in Buzz), kein eigenes Test-CSS: das Host-CSS der Buzz-App lädt index.html (host.css, siehe test/v2/host-css.mjs).
ensureStyle("uds-slides-css", SLIDES_CSS);
document.documentElement.dataset.colorMode = params.get("mode") === "light" ? "light" : "dark";

function App() {
  const [open, setOpen] = React.useState(null);
  window.openDeck = setOpen;
  return open ? <v2.Editor key={open.id} channel={open.channel} id={open.id} onBack={() => setOpen(null)} /> : <v2.Overview onOpen={(d) => setOpen(d)} />;
}
createRoot(document.getElementById("root")).render(<div className="shell-background" style={{ height: "100vh", background: "var(--surface-panel)", color: "var(--text-standard)" }}><App /></div>);
window.ready = true;

// Testseite für die v2-Oberfläche ohne Buzz: echtes Plugin-UI (setupV2) mit nachgebautem Relay.
import React from "react";
import { createRoot } from "react-dom/client";
import { buzzKit, ensureStyle } from "../../../shared/buzz-kit.js";
import { setupV2 } from "../../src/v2.js";
import { SLIDES_CSS } from "../../src/plugin.js";
import { fakeRelay, ME, BOB } from "../fake-relay.mjs";
import { createDeckStore } from "../../src/deck-store.js";

const params = new URLSearchParams(location.search);
const relay = fakeRelay();
window.relay = relay;
let viewer = params.get("as") === "bob" ? BOB : ME;
// Wie in Buzz: Vorlagen-Dateien nur über ctx.host.requestBytes (index-host.html hat die CSP der App, der Test reicht window.hostBytes durch).
const host = window.hostBytes ? { requestBytes: async ({ url, maxBytes }) => { const r = await window.hostBytes(url); const body = Uint8Array.from(atob(r.b64), (c) => c.charCodeAt(0)); if (body.length > maxBytes) throw new Error("zu groß"); return { status: r.status, headers: {}, body }; } } : undefined;
const ctx = { react: React, host, reflect: { get: () => undefined }, relay: { snapshot: () => ({ session: relay.session(viewer) }) } };
const kit = buzzKit(ctx);
const v2 = setupV2(ctx, kit, () => relay.session(viewer));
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

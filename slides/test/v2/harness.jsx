// Testseite für die v2-Oberfläche ohne Buzz: echtes Plugin-UI (setupV2) mit nachgebautem Relay.
import React from "react";
import { createRoot } from "react-dom/client";
import { buzzKit } from "../../../shared/buzz-kit.js";
import { setupV2, V2_CSS } from "../../src/v2.js";
import { fakeRelay, ME, BOB } from "../fake-relay.mjs";

const params = new URLSearchParams(location.search);
const relay = fakeRelay();
window.relay = relay;
let viewer = params.get("as") === "bob" ? BOB : ME;
const ctx = { react: React, reflect: { get: () => undefined }, relay: { snapshot: () => ({ session: relay.session(viewer) }) } };
const kit = buzzKit(ctx);
const v2 = setupV2(ctx, kit, () => relay.session(viewer));
window.v2store = v2.store; window.setViewer = (v) => { viewer = v === "bob" ? BOB : ME; };
const st = document.createElement("style"); st.textContent = V2_CSS + `.uds-sl-editor{flex:1;min-height:0;display:grid;grid-template-columns:184px minmax(0,1fr) 260px}.uds-sl-rail{overflow:auto;padding:8px;display:flex;flex-direction:column;gap:6px}.uds-sl-thumb{all:unset;display:grid;grid-template-columns:18px 1fr;gap:6px;cursor:pointer}.uds-sl-thumb[aria-current=true] .uds-sl-host{outline:2px solid #7a5af8}.uds-sl-stage{display:flex;align-items:center;justify-content:center;padding:16px;background:#eee;min-width:0}.uds-sl-side{padding:12px;display:flex;flex-direction:column;gap:12px}.uds-sl-bar{display:flex;gap:8px;align-items:center;padding:8px 16px;border-bottom:1px solid #ddd}.uds-sl-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.uds-page{display:flex;flex-direction:column;height:100vh}.uds-grid{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;padding:0}.uds-sl-show{position:fixed;inset:0;background:#000;display:flex;align-items:center;justify-content:center;z-index:5}`;
document.head.append(st);

function App() {
  const [open, setOpen] = React.useState(null);
  window.openDeck = setOpen;
  return open ? <v2.Editor key={open.id} channel={open.channel} id={open.id} onBack={() => setOpen(null)} /> : <v2.Overview onOpen={(d) => setOpen(d)} />;
}
createRoot(document.getElementById("root")).render(<App />);
window.ready = true;

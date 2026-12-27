// Whiteboards auf CollabHub je Kanal, live über die Brücke: das neue Whiteboard (Art "tafel", im eigenen Rahmen)
// und das klassische mit Excalidraw (Art "board", im Schatten-DOM). Menschen zeichnen im Editor von CollabHub, Agents arbeiten über whiteboard_* (MCP, eigener Schlüssel).
// Die frühere Relay-Fassung liegt in plugin-relay.js/store.js (für eine spätere Migration).
import { hubPlugin, buzzIsDark, STORED_IN } from "../../shared/hub-plugin.js";
import { mount as mountBoard } from "collabhub-web/kinds/board.js";
import { mount as mountTafel } from "collabhub-web/kinds/tafel.js";
import { tafelRahmen, ladeHoch } from "./tafel-rahmen.js";
import EXCALIDRAW_CSS from "@excalidraw/excalidraw/index.css";

export const inject = ["react", "pages", "panels", "agents", "relay", "host"];

const NEU = "tafel", KLASSISCH = "board";
const ICON = 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20%3E%20%3Cpath%20stroke%3D%22none%22%20d%3D%22M0%200h24v24H0z%22%20fill%3D%22none%22%20/%3E%20%3Cpath%20d%3D%22M8%2019h-3a2%202%200%200%201%20-2%20-2v-10a2%202%200%200%201%202%20-2h14a2%202%200%200%201%202%202v11a1%201%200%200%201%20-1%201%22%20/%3E%20%3Cpath%20d%3D%22M11%2017a1%201%200%200%201%201%20-1h4a1%201%200%200%201%201%201v1a1%201%200%200%201%20-1%201h-4a1%201%200%200%201%20-1%20-1l0%20-1%22%20/%3E%20%3C/svg%3E';

// Excalidraw kommt mit dem Plugin (Buzz lädt keine fremden Skripte). Stil in den Schatten-DOM des Editors.
// Schriften darf Buzz nicht nachladen (CSP font-src): Ersatz aus dem System über local(), das lädt nichts.
// @font-face wirkt nur im Dokument, nicht im Schatten-DOM.
const LOCAL_FONTS = [
  ["Excalifont", 'local("Chalkboard SE"), local("Comic Sans MS"), local("Segoe Print"), local("Noteworthy")'],
  ["Virgil", 'local("Chalkboard SE"), local("Comic Sans MS"), local("Segoe Print"), local("Noteworthy")'],
  ["Nunito", 'local("Helvetica Neue"), local("Segoe UI"), local("Arial")'],
  ["Assistant", 'local("Helvetica Neue"), local("Segoe UI"), local("Arial")'],
  ["Liberation Sans", 'local("Helvetica Neue"), local("Arial")'],
  ["Lilita One", 'local("Arial Rounded MT Bold"), local("Arial Black")'],
  ["Comic Shanns", 'local("Menlo"), local("Consolas"), local("Courier New")'],
  ["Cascadia", 'local("Menlo"), local("Consolas"), local("Courier New")'],
].map(([f, src]) => `@font-face{font-family:"${f}";src:${src};font-display:swap}`).join("\n");
function localFonts() {
  if (document.head.querySelector("style[data-excalidraw-fonts]")) return;
  const s = document.createElement("style");
  s.dataset.excalidrawFonts = "1";
  s.textContent = LOCAL_FONTS;
  document.head.append(s);
}
function styleInto(node) {
  localFonts();
  const root = node?.getRootNode?.();
  if (!root || root.querySelector?.("style[data-excalidraw]")) return;
  const s = document.createElement("style");
  s.dataset.excalidraw = "1";
  s.textContent = EXCALIDRAW_CSS;
  (root === document ? document.head : root).append(s);
}
const engine = (host) => { styleInto(host); return import("collabhub-web/board-engine.jsx"); };

// Elemente der Agents: CollabHub-Form ({type, x, y, text, start, end, ref}); die alte Excalidraw-Skelett-Form
// ({label: {text}}, start/end: {id}) wird weiter angenommen.
export function toHubElement(e) {
  if (!e || typeof e !== "object") return e;
  const out = { ...e };
  if (out.label && typeof out.label === "object" && typeof out.label.text === "string" && out.text === undefined) out.text = out.label.text;
  delete out.label;
  for (const k of ["start", "end"]) if (out[k] && typeof out[k] === "object") out[k] = out[k].id;
  if (typeof out.id === "string" && out.ref === undefined && out.type !== undefined) { out.ref = out.id; delete out.id; }
  return out;
}

export function apply(ctx) {
  const hoch = (id) => (blob, anhang) => ladeHoch((pfad, body) => ownerHub.api(owner(), pfad, { method: "POST", body, timeoutMs: 60_000 }), id, blob, anhang === true);
  const { ownerHub, owner, asAgent, need, reply, open } = hubPlugin(ctx, {
    toolPrefix: "whiteboard",
    kind: NEU, panelId: KLASSISCH, title: "Whiteboards", noun: "Whiteboard", icon: ICON, placeholder: "Neues Whiteboard",
    intro: `Whiteboards gehören zu einem Kanal: Alle im Kanal skizzieren live gemeinsam, auch Agents. ${STORED_IN}.`,
    arten: {
      [NEU]: {
        name: "Whiteboard", hinweis: "Mit Vorlagen, Moderation, Abstimmung und Timer", mount: mountTafel,
        cfg: ({ id, neu }) => ({
          tafel: tafelRahmen({
            host: ctx.host, base: ownerHub.base, neu, dunkel: buzzIsDark, hoch: hoch(id),
            beiThema(fn) {
              const mo = new MutationObserver(fn);
              mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-color-mode"] });
              return () => mo.disconnect();
            },
          }),
        }),
        afterMount({ view }) { view.tools.hidden = true; },
      },
      [KLASSISCH]: {
        name: "Whiteboard (klassisch)", hinweis: "Das bisherige mit Excalidraw", tag: "klassisch", mount: mountBoard,
        cfg: ({ id }) => ({ boardEngine: engine, uploadImage: hoch(id) }),
        // Der Export-Link braucht die Anmeldung im Browser; in Buzz gibt es dafür „Lösen ↗“
        afterMount({ view }) { view.tools.hidden = true; },
      },
    },
  });

  // ---------- Agent-Werkzeuge ----------
  const parse = (text) => { try { return JSON.parse(text); } catch { return null; } };
  const ELEMENTS = {
    type: "array",
    items: { type: "object" },
    description: "Elemente: {type: rectangle|ellipse|diamond|text|sticky|arrow|line, x, y, width?, height?, text?, strokeColor?, backgroundColor?, ref?}. Neue Whiteboards können auch frame (Inhalt wandert mit), table (cells: [[…]]) und link (url). Pfeile/Linien verbinden Formen mit start und end (ID oder ref). Farben als #hex oder Name. Etwa 220 px Abstand lassen.",
  };
  // Art eines Whiteboards: die Werkzeuge von CollabHub heißen danach (tafel_edit oder board_edit)
  const artVon = async (hub, signer, id) => {
    const art = (await hub.list(signer)).docs.find((d) => d.id === id)?.kind ?? parse(await hub.tool(signer, "read", { id }))?.art;
    if (art !== NEU && art !== KLASSISCH) throw new Error("Das ist kein Whiteboard.");
    return art;
  };
  const elems = (list) => (Array.isArray(list) ? list : []).map(toHubElement);

  ctx.agents.addInstructions({
    id: "usage",
    text: "Whiteboards gehören zu einem Kanal und liegen in CollabHub. Es gibt das neue Whiteboard (art tafel, Standard) und das klassische mit Excalidraw (art board); die Werkzeuge passen sich an. Werkzeuge whiteboard_*: auflisten, anlegen, lesen, Elemente ergänzen oder ändern, neben dem Chat öffnen. Vor dem Ergänzen whiteboard_get lesen und freie Stellen wählen. Nach jedem Anlegen oder Ändern das mitgelieferte Vorschaubild ansehen und die Prüfung lesen: ragt Text heraus, überdeckt sich etwas oder sind Pfeile kaum zu sehen, sofort korrigieren (whiteboard_preview zeigt das Whiteboard jederzeit). Nach dem Anlegen den Titel nennen und whiteboard_open aufrufen. Beim ersten Mal kann ein Werkzeug einen Link zum Verbinden liefern: gib ihn deiner Person.",
  });
  ctx.agents.addTool({
    name: "whiteboard_list",
    description: "Whiteboards eines Kanals (Standard: diese Unterhaltung) mit id, Titel, Art (tafel = neu, board = klassisch), Stand und Link.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const r = await hub.list(signer, channel);
      return reply(r.docs.filter((d) => d.kind === NEU || d.kind === KLASSISCH).map((d) => ({ id: d.id, channel, title: d.title, art: d.kind, updated: d.updated, url: d.url })));
    }),
  });
  // Antwort mit Vorschaubild: Buzz gibt es dem Agenten als Bild, damit er sein Ergebnis sieht und prüft
  const withImage = (r) => (r.image ? { data: r.image.data, type: r.image.type, text: r.text } : r.text);
  ctx.agents.addTool({
    name: "whiteboard_create",
    description: "Neues Whiteboard in einem Kanal (Standard: diese Unterhaltung) anlegen, optional mit ersten Elementen. klassisch: true legt eins mit Excalidraw an (nur auf ausdrücklichen Wunsch).",
    inputSchema: { type: "object", properties: { title: { type: "string" }, channel: { type: "string" }, elements: ELEMENTS, klassisch: { type: "boolean" } }, required: ["title"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const art = args.klassisch === true ? KLASSISCH : NEU;
      const d = await hub.create(signer, channel, art, need(args, "title"));
      void hub.syncMembers(signer, channel).catch(() => {});
      const list = elems(args.elements);
      const info = reply({ id: d.id, channel, title: d.title, art, url: d.url, elements: list.length });
      if (!list.length) return info;
      const r = await hub.toolResult(signer, art + "_edit", { id: d.id, ops: [{ op: "add", elements: list }] });
      return withImage({ ...r, text: info + "\n" + r.text });
    }),
  });
  ctx.agents.addTool({
    name: "whiteboard_get",
    description: "Inhalt eines Whiteboards lesen: Elemente kurz gefasst (id, Typ, Position, Größe, Text, Verbindungen).",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => {
      const text = await hub.tool(signer, "read", { id: need(args, "id") });
      return reply(parse(text) ?? text);
    }),
  });
  ctx.agents.addTool({
    name: "whiteboard_add",
    description: "Elemente zu einem Whiteboard hinzufügen (bestehende bleiben). Vorher whiteboard_get lesen, damit nichts überlappt. Texte in Formen werden umgebrochen, die Form wächst mit. Liefert eine Prüfung und ein Vorschaubild: immer ansehen und bei Bedarf mit whiteboard_edit korrigieren.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" }, elements: ELEMENTS }, required: ["id", "elements"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => {
      const list = elems(args.elements);
      if (!list.length) throw new Error("elements ist leer.");
      const id = need(args, "id");
      return withImage(await hub.toolResult(signer, (await artVon(hub, signer, id)) + "_edit", { id, ops: [{ op: "add", elements: list }] }));
    }),
  });
  ctx.agents.addTool({
    name: "whiteboard_edit",
    description: "Whiteboard ändern, alles oder nichts. ops nacheinander: {op:\"add\", elements:[…]}, {op:\"update\", id, werte:{x?, y?, width?, height?, text?, fontSize?, strokeColor?, backgroundColor?, link?, locked?}}, {op:\"remove\", id}, {op:\"clear\"}. Liefert eine Prüfung und ein Vorschaubild: immer ansehen.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" }, ops: { type: "array", items: { type: "object" } } }, required: ["id", "ops"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => {
      const ops = (Array.isArray(args.ops) ? args.ops : []).map((o) => (o?.op === "add" ? { ...o, elements: elems(o.elements) } : o));
      if (!ops.length) throw new Error("ops ist leer.");
      const id = need(args, "id");
      return withImage(await hub.toolResult(signer, (await artVon(hub, signer, id)) + "_edit", { id, ops }));
    }),
  });
  ctx.agents.addTool({
    name: "whiteboard_preview",
    description: "Whiteboard als Bild ansehen und prüfen lassen (Text zu groß für die Form, Überdeckungen, kaum sichtbare Pfeile). Optional Ausschnitt mit x, y, width, height in Board-Koordinaten.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" }, x: { type: "number" }, y: { type: "number" }, width: { type: "number" }, height: { type: "number" } }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => {
      const area = ["x", "y", "width", "height"].every((k) => typeof args[k] === "number") ? { x: args.x, y: args.y, width: args.width, height: args.height } : {};
      const id = need(args, "id");
      return withImage(await hub.toolResult(signer, (await artVon(hub, signer, id)) + "_preview", { id, ...area }));
    }),
  });
  ctx.agents.addTool({
    name: "whiteboard_open",
    description: "Whiteboard neben dieser Unterhaltung öffnen, wenn die Person sie gerade ansieht.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: async (_client, context, args) => open(context, args, need(args, "id")),
  });
}

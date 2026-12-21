// Folien auf KI-CollabHub: Foliensätze je Kanal (CollabHub-Art "slides"), live über die Brücke.
// Menschen bearbeiten im Folien-Editor von CollabHub (im Schatten-DOM), Agents über slides_* (MCP, eigener Schlüssel).
// Die frühere Fassung (Presenton-Vorlagen, Speicher auf dem Relay) liegt unverändert in ../slides.
import { hubPlugin, STORED_IN } from "../../shared/hub-plugin.js";
import { outlineToSlides } from "collabhub-web/../shared/outline.js";
import { PRESETS, FONTS, LOGO_POS } from "collabhub-web/../shared/theme.js";

export const inject = ["react", "pages", "panels", "agents", "relay", "host"];

const KIND = "slides";
const ICON = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%204h18v12h-18z%22/%3E%3Cpath%20d%3D%22M12%2016v4%22/%3E%3Cpath%20d%3D%22M8%2020h8%22/%3E%3C/svg%3E";

// Blob -> Base64 (Bilder gehen als JSON an CollabHub)
async function base64(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function unbase64(text) {
  const s = atob(text);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}
// Buzz speichert Downloads ohne Nachfrage im Ordner „Downloads“
function download(bytes, name, type) {
  const url = URL.createObjectURL(new Blob([bytes], { type }));
  const a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";

const LAYOUTS = "title (Titelfolie, body = Untertitel), section (Kapitel), text (Titel + Markdown-Stichpunkte), two (zwei Spalten body/body2), quote (body = Zitat, title = Quelle), number (title = große Zahl, body = Erklärung), image (image = https-URL, body = Bildunterschrift), table (body = Markdown-Tabelle), chart (body = je Zeile „Bezeichnung: Zahl“, chart = bar|line|pie|…), cards (body = „- **Titel** Text“, 2–8), timeline (body = „- 2025: Text“, bis 7)";
const SLIDE = {
  type: "object",
  description: `Folie: {layout, title, body, body2?, image?, notes?, chart?}. Layouts: ${LAYOUTS}.`,
  properties: {
    layout: { type: "string" }, title: { type: "string" }, body: { type: "string" }, body2: { type: "string" },
    image: { type: "string" }, notes: { type: "string" }, chart: { type: "string" },
  },
};
const PRESET_LIST = Object.entries(PRESETS).map(([k, p]) => `${k} (${p.label})`).join(", ");

export function apply(ctx) {
  const { ownerHub, owner, asAgent, need, reply, targetOf, open } = hubPlugin(ctx, {
    kind: KIND, title: "Folien", noun: "Foliensatz", icon: ICON, placeholder: "Neuer Foliensatz",
    intro: `Foliensätze gehören zu einem Kanal: Wer im Kanal ist, kann sie live bearbeiten und präsentieren, auch Agents. ${STORED_IN}.`,
    // Editor erst beim Öffnen laden (DOMPurify braucht ein DOM; Agent-Werkzeuge laufen auch ohne)
    mount: (view) => import("collabhub-web/kinds/slides.js").then((m) => m.mount(view)),
    cfg: ({ id }) => ({
      async uploadImage(blob) {
        const r = await ownerHub.api(owner(), `/d/${id}/media`, { method: "POST", body: { data: await base64(blob) } });
        return r?.url;
      },
      async exportPptx() {
        const r = await ownerHub.api(owner(), `/api/buzz/docs/${id}/export.pptx`);
        if (!r?.data) throw new Error("keine Datei erhalten");
        download(unbase64(r.data), r.name || "Folien.pptx", PPTX);
      },
    }),
  });

  const parse = (text) => { try { return JSON.parse(text); } catch { return text; } };
  // Folien-IDs aus der Antwort von slides_edit („1. [id] layout: Titel“)
  const idsOf = (text) => (parse(text)?.folien ?? []).map((l) => /\[([^\]]+)\]/.exec(l)?.[1]).filter(Boolean);
  const edit = (hub, signer, id, ops) => hub.tool(signer, "slides_edit", { id, ops });
  // Inhalt eines neuen Satzes: slides oder Gliederung ersetzt die Startfolie
  async function fill(hub, signer, id, args) {
    const list = Array.isArray(args.slides) && args.slides.length ? args.slides
      : typeof args.outline === "string" && args.outline.trim() ? outlineToSlides(args.outline) : [];
    if (!list.length) return null;
    const before = idsOf(await edit(hub, signer, id, []));
    await edit(hub, signer, id, list.map((slide) => ({ op: "add", slide })));
    return edit(hub, signer, id, before.map((sid) => ({ op: "delete", id: sid })));
  }

  ctx.agents.addInstructions({
    id: "usage",
    text: `Folien gehören zu einem Kanal und liegen in KI-CollabHub. Werkzeuge slides_*: auflisten, anlegen (mit Folien oder einer Markdown-Gliederung), lesen, ändern (slides_edit: Folien hinzufügen, ändern, löschen, verschieben), Design wählen (slides_theme, Vorlagen: ${PRESET_LIST}; für FWU-Decks preset „fwu“), neben dem Chat öffnen. Gute Folien: eine Aussage pro Folie, höchstens 5 Stichpunkte, Details in notes. Präsentieren und PowerPoint-Export machen die Menschen in der Oberfläche. Nach dem Anlegen den Titel nennen und slides_open aufrufen. Beim ersten Mal kann ein Werkzeug einen Link zum Verbinden liefern: gib ihn deiner Person.`,
  });
  ctx.agents.addTool({
    name: "slides_list",
    description: "Foliensätze eines Kanals (Standard: diese Unterhaltung) mit id, Titel, letzter Änderung und Link.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) =>
      reply((await hub.list(signer, channel, KIND)).docs.map((d) => ({ id: d.id, title: d.title, updated: d.updated, url: d.url })))),
  });
  ctx.agents.addTool({
    name: "slides_create",
    description: `Neuen Foliensatz im Kanal anlegen (Standard: diese Unterhaltung). Inhalt optional: slides (Liste von Folien) oder outline (Markdown-Gliederung: # Titel, ## je Folie, darunter Stichpunkte; „Notiz:“ für Sprechernotizen). preset wählt das Design: ${PRESET_LIST}.`,
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" }, channel: { type: "string" },
        slides: { type: "array", items: SLIDE }, outline: { type: "string" },
        preset: { type: "string", enum: Object.keys(PRESETS) },
      },
      required: ["title"], additionalProperties: false,
    },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const d = await hub.create(signer, channel, KIND, need(args, "title"));
      void hub.syncMembers(signer, channel).catch(() => {});
      if (args.preset) await hub.tool(signer, "slides_theme", { id: d.id, preset: args.preset });
      const done = await fill(hub, signer, d.id, args);
      return reply({ id: d.id, title: d.title, channel, url: d.url, target: targetOf(channel, d.id), folien: done ? parse(done).folien : undefined });
    }),
  });
  ctx.agents.addTool({
    name: "slides_get",
    description: "Foliensatz lesen: Folien mit id, Layout und Inhalt, Design und offene Kommentare.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => reply(parse(await hub.tool(signer, "read", { id: need(args, "id") })))),
  });
  ctx.agents.addTool({
    name: "slides_edit",
    description: `Foliensatz ändern, nacheinander: {op:"add", slide, after?: Folien-ID, index?}, {op:"update", id: Folien-ID, slide: nur geänderte Felder}, {op:"delete", id}, {op:"move", id, index}. Erscheint live bei allen. Layouts: ${LAYOUTS}.`,
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" }, channel: { type: "string" }, ops: { type: "array", items: { type: "object" } } },
      required: ["id", "ops"], additionalProperties: false,
    },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => {
      const ops = Array.isArray(args.ops) ? args.ops : [];
      if (!ops.length) throw new Error("ops ist leer.");
      return reply(parse(await edit(hub, signer, need(args, "id"), ops)));
    }),
  });
  ctx.agents.addTool({
    name: "slides_theme",
    description: `Design für alle Folien (wie ein Master), gilt auch im PowerPoint-Export. preset: ${PRESET_LIST}. Einzelne Farben (#hex: bg, fg, accent, titleBg, titleFg, sectionBg, sectionFg), font (${Object.keys(FONTS).join(", ")}), logo (https-URL), logoPos (${Object.keys(LOGO_POS).join(", ")}), footer, numbers überschreiben die Vorlage. Nur angegebene Felder ändern sich.`,
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" }, channel: { type: "string" },
        preset: { type: "string", enum: Object.keys(PRESETS) },
        bg: { type: "string" }, fg: { type: "string" }, accent: { type: "string" },
        titleBg: { type: "string" }, titleFg: { type: "string" }, sectionBg: { type: "string" }, sectionFg: { type: "string" },
        font: { type: "string", enum: Object.keys(FONTS) }, logo: { type: "string" },
        logoPos: { type: "string", enum: Object.keys(LOGO_POS) }, footer: { type: "string" }, numbers: { type: "boolean" },
      },
      required: ["id"], additionalProperties: false,
    },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => {
      const { channel: _c, ...rest } = args;
      return reply(parse(await hub.tool(signer, "slides_theme", { ...rest, id: need(args, "id") })));
    }),
  });
  ctx.agents.addTool({
    name: "slides_open",
    description: "Foliensatz neben dieser Unterhaltung öffnen, wenn die Person sie gerade ansieht.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: async (_client, context, args) => open(context, args, need(args, "id")),
  });
}

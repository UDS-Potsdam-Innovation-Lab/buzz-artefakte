// Folien auf CollabHub: Präsentationen je Kanal (CollabHub-Art "presenton": Presenton-Vorlagen und -Editor),
// live über die Brücke. Menschen bearbeiten im Presenton-Editor aus CollabHub (im Schatten-DOM, lazy geladen),
// Agents über slides_* (MCP presenton_*, eigener Schlüssel).
// Die erste Fassung (Presenton-Editor, Speicher auf dem Relay) liegt unverändert in ../slides.
import { hubPlugin, STORED_IN } from "../../shared/hub-plugin.js";
import { BASE } from "../../shared/collabhub.js";
import { slimPptx } from "./pptx.js";

export const inject = ["react", "pages", "panels", "agents", "relay", "host"];

const KIND = "presenton";
const ICON = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%204h18v12h-18z%22/%3E%3Cpath%20d%3D%22M12%2016v4%22/%3E%3Cpath%20d%3D%22M8%2020h8%22/%3E%3C/svg%3E";
const TEMPLATES = "general (Allgemein), modern (Modern), executive (Executive), fwu (FWU), petrol (Petrol), momentum (Welle: weiß, blau), verdant (Natur: hell, grün), swift (Leicht: weiß, hellblau), standard (Klassisch: Serifen, grün), editorial (Nacht: dunkel, blau), dynamic (Glut: dunkel, orange)";

// Bytes -> Base64 (Bilder und PowerPoint-Dateien gehen als JSON an CollabHub)
const bytesOf = async (blob) => new Uint8Array(await blob.arrayBuffer());
function base64(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

const IMAGE_TYPE = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp" };
// Höchstens n Aufrufe gleichzeitig (Buzz lässt nur wenige Anfragen warten), Reihenfolge bleibt
function queue(n) {
  let running = 0; const waiting = [];
  return async (job) => {
    if (running >= n) await new Promise((ok) => waiting.push(ok)); else running++;
    try { return await job(); } finally { const next = waiting.shift(); if (next) next(); else running--; }
  };
}
const previews = queue(3);

const ELEMENTS = "Frei platzierte Teile auf der Folie (1280 × 720): {art, x, y, b, h, text?, url?, groesse?, farbe?, rand?, drehung?}; art: text, bild, rechteck, abgerundet, ellipse, linie, pfeil. Mit id ein vorhandenes ändern, mit id und weg:true löschen.";
const SLIDE = {
  type: "object",
  description: "Folie: {layout, content, elemente?, notes?}. layout aus slides_templates (je Vorlage), content in der Form des Layouts: {<Bereich>: {<Feld>: Text | {icon} | {url} | [Einträge]}}.",
  properties: { layout: { type: "string" }, content: { type: "object" }, elemente: { type: "array", items: { type: "object" }, description: ELEMENTS }, notes: { type: "string" } },
  required: ["layout"],
};

export function apply(ctx) {
  const { ownerHub, owner, asAgent, need, reply, targetOf, open } = hubPlugin(ctx, {
    toolPrefix: "slides", pdf: false, // PowerPoint und PDF stehen im Editor
    kind: KIND, title: "Folien", noun: "Präsentation", icon: ICON, placeholder: "Neue Präsentation",
    intro: `Präsentationen gehören zu einem Kanal: Wer im Kanal ist, kann sie live bearbeiten und präsentieren, auch Agents. Fertige Vorlagen (FWU, Allgemein, Modern, Executive, Petrol und sechs weitere) oder eine eigene aus PowerPoint. ${STORED_IN}.`,
    // Editor erst beim Öffnen laden; das Presenton-Bündel lädt CollabHub selbst nach
    mount: (view) => import("collabhub-web/kinds/presenton.js").then((m) => m.mount(view)),
    cfg: ({ id }) => ({
      // Presenton-Editor aus dem Plugin-Bündel (Buzz-Plugins laden keine Module von CollabHub nach)
      presentonEngine: () => import("collabhub-web/presenton/engine.tsx"),
      // Vorlagen, Schriften, Icons: über den Host (das Plugin darf nur die erklärte Herkunft erreichen)
      async fetchBytes(url) {
        const u = new URL(url, BASE).href;
        if (!u.startsWith(BASE + "/")) throw new Error("Fremde Adresse");
        const r = await ctx.host.requestBytes({ url: u, maxBytes: 16 * 1024 * 1024, timeoutMs: 30_000 });
        if (r.status !== 200) throw new Error(`Datei nicht gefunden (${r.status})`);
        return r.body;
      },
      async uploadImage(blob) {
        const r = await ownerHub.api(owner(), `/d/${id}/media`, { method: "POST", body: { data: base64(await bytesOf(blob)) } });
        return r?.url;
      },
      // Bilder bei MUNDO: Suche und Vorschau über CollabHub (Vorschau als JSON mit Base64, host.request kennt nur Text)
      mundo: {
        suche: (q, seite) => ownerHub.api(owner(), `/d/${id}/mundo?q=${encodeURIComponent(q)}&seite=${seite}`),
        vorschau: (bild) => previews(async () => {
          const r = await ownerHub.api(owner(), `/d/${id}/mundo/${encodeURIComponent(bild)}?als=json`);
          return `data:${IMAGE_TYPE[r.ext] ?? "image/jpeg"};base64,${r.data}`;
        }),
        hole: (bild) => ownerHub.api(owner(), `/d/${id}/mundo/${encodeURIComponent(bild)}`, { method: "POST", timeoutMs: 30_000 }),
      },
      // Eigene Vorlagen aus PowerPoint; die Datei geht verkleinert hinaus (Buzz: höchstens 1 MiB je Anfrage)
      vorlagen: {
        liste: () => ownerHub.api(owner(), `/d/${id}/vorlagen`),
        lesen: async (datei) => ownerHub.api(owner(), `/d/${id}/vorlagen/lesen?name=${encodeURIComponent(datei.name)}`,
          { method: "POST", body: { data: base64(await slimPptx(await bytesOf(datei))) }, timeoutMs: 30_000 }),
        anlegen: (v) => ownerHub.api(owner(), `/d/${id}/vorlagen`, { method: "POST", body: v }),
        aendern: (vorlage, was, name) => ownerHub.api(owner(), `/d/${id}/vorlagen/${encodeURIComponent(vorlage)}`, { method: "POST", body: { was, name } }),
      },
    }),
  });

  const parse = (text) => { try { return JSON.parse(text); } catch { return text; } };
  const tool = async (hub, signer, name, args) => {
    const text = await hub.tool(signer, name, args);
    return parse(text);
  };

  ctx.agents.addInstructions({
    id: "usage",
    text: `Folien (Präsentationen mit fertigen Vorlagen) gehören zu einem Kanal und liegen in CollabHub. Werkzeuge slides_*: Vorlagen und Layouts ansehen (slides_templates), auflisten, anlegen (slides_create mit template und slides [{layout, content, notes}]), lesen, ändern (slides_edit: set/insert/delete/move, Layout wechseln), Vorlage wechseln (slides_template), neben dem Chat öffnen. Vorlagen: ${TEMPLATES}; für FWU-Decks template „fwu“. Eigene Vorlagen legt ein Mensch im Editor aus einer PowerPoint-Datei an. Frei gestalten: elemente in slides_edit auf layout leer oder nur_titel. Freie Bilder: slides_images suchen, slides_image übernehmen (Bildnachweis ist Pflicht). Vor dem Anlegen slides_templates mit template lesen und alle Textfelder füllen (sonst bleibt Beispieltext; bei fwu das Feld datum weglassen, dort steht dann immer der heutige Tag), Längen einhalten, Icons sind Phosphor-Namen. Eine Aussage pro Folie, Details in notes. Klassifizierung je Präsentation mit slides_edit und klasse (oeffentlich, intern, vertraulich, streng), nur wenn ein Mensch die Stufe nennt. Präsentieren und Export (PowerPoint, PDF) machen die Menschen in der Oberfläche. Nach dem Anlegen den Titel nennen und slides_open aufrufen. Beim ersten Mal kann ein Werkzeug einen Link zum Verbinden liefern: gib ihn deiner Person.`,
  });
  ctx.agents.addTool({
    name: "slides_templates",
    description: `Vorlagen (Designs) auflisten: ${TEMPLATES}. Dazu eigene_vorlagen (aus PowerPoint, nur für deine Person sichtbar; id als template benutzen). Mit template: ihre Layouts mit Feldern. Mit template + layout: volles Inhalts-Schema und Beispielinhalt.`,
    inputSchema: { type: "object", properties: { template: { type: "string" }, layout: { type: "string" }, channel: { type: "string" } }, additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) =>
      reply(await tool(hub, signer, "presenton_templates", { ...(args.template ? { vorlage: args.template } : {}), ...(args.layout ? { layout: args.layout } : {}) }))),
  });
  ctx.agents.addTool({
    name: "slides_list",
    description: "Präsentationen eines Kanals (Standard: diese Unterhaltung) mit id, Titel, letzter Änderung und Link.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) =>
      reply((await hub.list(signer, channel, KIND)).docs.map((d) => ({ id: d.id, title: d.title, updated: d.updated, url: d.url })))),
  });
  ctx.agents.addTool({
    name: "slides_create",
    description: `Neue Präsentation im Kanal anlegen (Standard: diese Unterhaltung). template: ${TEMPLATES} (Standard general). slides: Folien [{layout, content, notes}] mit Layouts der Vorlage (slides_templates); ohne slides nur eine Titelfolie.`,
    inputSchema: {
      type: "object",
      properties: { title: { type: "string" }, channel: { type: "string" }, template: { type: "string" }, slides: { type: "array", items: SLIDE } },
      required: ["title"], additionalProperties: false,
    },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const template = typeof args.template === "string" && args.template ? args.template : "general";
      // Inhalt vorher prüfen (alles oder nichts): presenton_templates kennt die Vorlage
      const info = await tool(hub, signer, "presenton_templates", { vorlage: template });
      if (!info?.layouts) throw new Error(`Vorlage ${template} gibt es nicht.`);
      const d = await hub.create(signer, channel, KIND, need(args, "title"), { template });
      void hub.syncMembers(signer, channel).catch(() => {});
      let result;
      if (Array.isArray(args.slides) && args.slides.length) {
        const ops = [...args.slides.map((s) => ({ op: "insert", layout: s?.layout, ...(s?.content ? { content: s.content } : {}), ...(s?.elemente ? { elemente: s.elemente } : {}), ...(s?.notes ? { notes: s.notes } : {}) })), { op: "delete", nr: 1 }];
        try { result = await tool(hub, signer, "presenton_edit", { id: d.id, ops }); } catch (e) { throw new Error(`${e?.message ?? e} Die Präsentation „${d.title}“ (id ${d.id}) ist mit einer Titelfolie angelegt; korrigiere die Folien mit slides_edit statt neu anzulegen.`); }
      }
      return reply({ id: d.id, title: d.title, channel, url: d.url, target: targetOf(channel, d.id), template, folien: result?.folien?.length, warnungen: result?.warnungen });
    }),
  });
  ctx.agents.addTool({
    name: "slides_get",
    description: "Präsentation lesen: Vorlage, Folien mit nr, id, layout, content, notes und offene Kommentare.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => reply(await tool(hub, signer, "read", { id: need(args, "id") }))),
  });
  ctx.agents.addTool({
    name: "slides_edit",
    description: 'Präsentation ändern, nacheinander (Folien über nr ab 1 oder id): {op:"set", nr|id, content?, elemente?, layout?, notes?, hidden?} ändert nur angegebene Felder (layout wechselt das Layout, Inhalt zieht mit; besser vollständigen content im neuen Layout mitgeben); {op:"insert", nr?, layout, content, elemente?, notes?} fügt vor nr ein (ohne nr ans Ende); {op:"delete", nr|id}; {op:"move", nr|id, to}. elemente platziert Text, Bilder, Formen, Linien und Pfeile frei ([{art: text|bild|rechteck|abgerundet|ellipse|linie|pfeil, x, y, b, h, text?, url?, farbe?}], Folie 1280 × 720; mit id vorhandene ändern, weg:true löscht); leere Folie dafür: layout leer oder nur_titel. Alles oder nichts, erscheint live bei allen.',
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" }, channel: { type: "string" }, ops: { type: "array", items: { type: "object" } },
        klasse: { type: "string", enum: ["", "oeffentlich", "intern", "vertraulich", "streng"], description: "Klassifizierung der ganzen Präsentation, steht auf jeder Folie; leer = keine" },
        jubilaeum: { type: "boolean", description: "Nur Vorlage fwu: Logo „75 Jahre FWU“ auf den Titelfolien zeigen, Standard true" } },
      required: ["id"], additionalProperties: false,
    },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => {
      const ops = Array.isArray(args.ops) ? args.ops : [];
      if (!ops.length && args.klasse === undefined && args.jubilaeum === undefined) throw new Error("ops, klasse oder jubilaeum angeben.");
      return reply(await tool(hub, signer, "presenton_edit", { id: need(args, "id"), ops, ...(args.klasse === undefined ? {} : { klasse: args.klasse }), ...(args.jubilaeum === undefined ? {} : { jubilaeum: args.jubilaeum }) }));
    }),
  });
  ctx.agents.addTool({
    name: "slides_template",
    description: `Vorlage (Design) einer Präsentation wechseln: ${TEMPLATES}. Jede Folie zieht auf das passende Layout der neuen Vorlage; was nicht passt, landet in den Notizen.`,
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" }, template: { type: "string" } }, required: ["id", "template"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) =>
      reply(await tool(hub, signer, "presenton_template", { id: need(args, "id"), vorlage: need(args, "template") }))),
  });
  ctx.agents.addTool({
    name: "slides_images",
    description: "Freie Bilder bei MUNDO suchen, der Mediathek der Länder. Deutsche Suchwörter, 24 Treffer je Seite (seite ab 0). Übernehmen mit slides_image.",
    inputSchema: { type: "object", properties: { q: { type: "string" }, seite: { type: "integer", minimum: 0 }, channel: { type: "string" } }, required: ["q"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) =>
      reply(await tool(hub, signer, "mundo_suche", { q: need(args, "q"), ...(args.seite === undefined ? {} : { seite: args.seite }) }))),
  });
  ctx.agents.addTool({
    name: "slides_image",
    description: "Ein Bild aus slides_images übernehmen, zwei Schritte: 1. ohne nr aufrufen, liefert url für ein Bildfeld oder ein Element in slides_edit. 2. nach dem Einsetzen mit nr (Folie) noch einmal, dann steht der Bildnachweis auf der Folie. Der Nachweis ist Pflicht (Lizenz).",
    inputSchema: { type: "object", properties: { id: { type: "string", description: "Präsentation" }, bild: { type: "string", description: "id aus slides_images" }, nr: { type: "integer", minimum: 1 }, channel: { type: "string" } }, required: ["id", "bild"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) =>
      reply(await tool(hub, signer, "mundo_bild", { id: need(args, "id"), bild: need(args, "bild"), ...(args.nr === undefined ? {} : { nr: args.nr }) }))),
  });
  ctx.agents.addTool({
    name: "slides_open",
    description: "Präsentation neben dieser Unterhaltung öffnen, wenn die Person sie gerade ansieht.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: async (_client, context, args) => open(context, args, need(args, "id")),
  });
}

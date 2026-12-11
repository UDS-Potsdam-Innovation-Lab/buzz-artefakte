// Agent-Werkzeuge für Foliensätze v2 (Presenton-Vorlagen, privater Speicher pro Foliensatz).
// Muster wie das Docs-Plugin: Lesen und Schreiben laufen über den Schlüssel des Agenten (client.query/publish);
// neue Foliensätze legt die App der Besitzer:in an (privater Speicher, Besitzer:in = Eigentümerin) und nimmt
// den Agenten als Mitglied auf. Andere Personen bekommen Zugriff nur über „Teilen“ in der Oberfläche.
import { createDeckStore, slideFromLayout, cleanSlide, newSlideId } from "./deck-store.js";
import { contentSchema, readContent, applyContent, checkContent } from "./content.js";

const LINK = /route\.channel=([0-9a-f-]{36})&route\.id=([0-9a-f-]{36})/;
const ICON_DATA = /^\/?static\/icons\/([a-z]+)\/([a-z0-9-]+\.svg)$/;

export const GUIDE = `# Foliensätze (uds.slides) für Agenten

Foliensätze sind privat: Jeder hat einen eigenen Speicher. Zugriff haben die Besitzer:in, du (wenn du ihn angelegt hast oder eingeladen wurdest) und alle, mit denen er in der Oberfläche geteilt wurde. Teile nie selbst weiter.

## Ablauf
1. slides_templates ohne Argumente: Vorlagen (Designs) ansehen. Für Deutsch und FWU-Inhalte passt meist "fwu" oder "general".
2. slides_templates mit template: Layouts der Vorlage mit ihren Feldern. Mit layout zusätzlich das volle JSON-Schema und einen Beispielinhalt.
3. slides_create mit title, template und slides [{layout, content, notes}]. content hat die Form des Layouts: {<Bereich>: {<Feld>: Text | {icon} | {url} | [Einträge]}}. Fehlende Felder behalten den Beispieltext der Vorlage – fülle also alle Textfelder.
4. Die Karte erscheint im Chat; die Besitzer:in öffnet sie und präsentiert/exportiert selbst.
5. Änderungen: slides_get (liefert pro Folie index, layout, content), dann slides_update mit ops. {op:"set", index, content} ändert nur die angegebenen Felder. Listen (Karten, Punkte) ersetzt du als Ganzes; Anzahl innerhalb der Grenzen des Layouts.

## Aufträge aus der Oberfläche („Mit KI“)
Menschen schicken dir aus dem Editor eine Nachricht mit Erwähnung, Auftrag und Foliensatz-Link ("Betrifft Folie 3 von 8 in [🖼 Titel](buzz://plugin?…route.view=p…)"). Dann:
1. slides_get mit dem Link als id, slides_templates für die Layouts der Vorlage.
2. Den Auftrag mit slides_update in genau diesem Foliensatz umsetzen. Bei "Folie N" nur index N-1 ändern. Keinen neuen Foliensatz anlegen, keine neue Karte posten.
3. Kurz im Chat antworten, was du geändert hast. Die Person sieht die Änderung live im Editor.
Hast du keinen Zugriff, sag das im Chat; die Besitzer:in teilt den Foliensatz dann mit dir.

## Gute Folien
Eine Aussage pro Folie, kurze Texte (Grenzen aus dem Schema einhalten, sonst läuft Text über), Details in notes. Icons sind Phosphor-Namen (rocket, users, chart-line, lightbulb, check-circle, …). Bilder nur als Adresse; ohne Bild bleibt der Platzhalter.

## Besprechung im Foliensatz
Jeder Foliensatz hat einen Reiter „Besprechung“: einen Chat im privaten Speicher-Kanal des Foliensatzes. Erwähnt dich dort jemand, enthält die Nachricht den Foliensatz-Link und ggf. „Betrifft Folie N“. Antworte mit send in genau diesem Kanal (dem der Nachricht), nicht im Haupt-Chat. Änderungen machst du wie oben mit slides_get/slides_update.

## Konflikte
Ändern andere gleichzeitig andere Folien, bleiben deren Änderungen erhalten. Bei Fehlern slides_get neu lesen und erneut versuchen.`;

/**
 * deps: ownerSession() (Session der App-Besitzer:in), agentSession(client), listTemplates(), loadTemplate(id),
 * assetExists(path) → Promise<boolean> (optional), postCard(client, context, deck, text) (optional), openPanel(context, deck) (optional)
 */
export function agentToolsV2(deps) {
  const reply = (v) => JSON.stringify(v, null, 1);
  const store = (client) => createDeckStore(() => deps.agentSession(client));
  const link = (d) => `buzz://plugin?id=uds.slides&page=main&route.view=p&route.channel=${d.channel}&route.id=${d.id}`;
  const summary = (d) => ({ id: d.id, short_id: "#" + d.shortId, title: d.title, template: d.deck?.template ?? d.template, slides: d.deck?.slides.length ?? d.count, link: link(d) });

  async function template(id) {
    const t = await deps.loadTemplate(String(id ?? ""));
    if (!t || !Array.isArray(t.layouts)) throw new Error(`Vorlage ${id} nicht gefunden.`);
    return t;
  }
  const layoutOf = (t, id) => {
    const l = t.layouts.find((x) => x?.id === id);
    if (!l) throw new Error(`Layout ${id} gibt es in der Vorlage ${t.id ?? ""} nicht. Mögliche: ${t.layouts.map((x) => x.id).join(", ")}`);
    return l;
  };
  /** Kurzbeschreibung der Felder, z. B. {"title": "Text ≤40", "cards": "2–4 × {heading: Text ≤20, icon: Icon}"}. */
  function shape(s) {
    if (s.type === "string") return "Text" + (s.maxLength ? ` ≤${s.maxLength}` : "");
    if (s.type === "array") {
      const n = s.minItems !== undefined || s.maxItems !== undefined ? `${s.minItems ?? 1}–${s.maxItems ?? "?"} × ` : "Liste × ";
      const inner = shape(s.items ?? {});
      return n + (typeof inner === "string" ? inner : JSON.stringify(inner).replace(/"/g, ""));
    }
    if (s.type === "object" && s.properties?.icon) return "Icon";
    if (s.type === "object" && s.properties?.url) return "Bild";
    if (s.type === "object" && s.properties?.series) return "Diagramm {categories, series:[{name, values}]}";
    if (s.type === "object") return Object.fromEntries(Object.entries(s.properties ?? {}).map(([k, v]) => [k, shape(v)]));
    return s.type ?? "?";
  }

  /** Nur die Teile von value, die ins Schema passen (für Layoutwechsel). */
  function fit(schema, value) {
    if (schema?.type === "object" && value && typeof value === "object" && !Array.isArray(value)) {
      const out = {};
      for (const [k, v] of Object.entries(value)) if (schema.properties?.[k]) { const f = fit(schema.properties[k], v); if (f !== undefined) out[k] = f; }
      return Object.keys(out).length ? out : undefined;
    }
    if (schema?.type === "array") return Array.isArray(value) ? value.slice(0, schema.maxItems ?? value.length).map((x) => fit(schema.items ?? {}, x) ?? x) : undefined;
    if (schema?.type === "string") return typeof value === "string" ? value : undefined;
    return value;
  }
  // Eingaben → Folie: Layout aus der Vorlage, Inhalt einsetzen, prüfen.
  function build(t, spec, base) {
    const switching = !!spec.layout && (!base || spec.layout !== base.layout);
    const slide = switching ? slideFromLayout(layoutOf(t, spec.layout)) : cleanSlide(base);
    if (base?.id) slide.id = base.id;
    if (base?.notes && switching) slide.notes = base.notes;
    if (switching && base) {
      // Layout gewechselt: bisherigen Inhalt mitnehmen, soweit Bereiche und Felder passen.
      const prev = readContent(base.ui);
      const schema = contentSchema(slide.ui);
      const keep = fit(schema, prev);
      if (keep && !checkContent(schema, keep).errors.length) slide.ui = applyContent(slide.ui, keep);
    }
    const warnings = [];
    if (spec.content !== undefined) {
      const schema = contentSchema(slide.ui);
      const { errors, warnings: w } = checkContent(schema, spec.content);
      if (errors.length) throw new Error(`Inhalt passt nicht zum Layout ${slide.layout}:\n- ${errors.slice(0, 12).join("\n- ")}\nFelder: ${JSON.stringify(shape(schema))}`);
      warnings.push(...w);
      slide.ui = applyContent(slide.ui, spec.content);
    }
    if (typeof spec.notes === "string") { if (spec.notes.trim()) slide.notes = spec.notes.slice(0, 8000); else delete slide.notes; }
    return { slide, warnings };
  }
  // Neue Icon-Pfade gegen das Vorlagen-Repo prüfen, damit keine leeren Kästen entstehen.
  async function checkIcons(slides) {
    if (!deps.assetExists) return;
    const paths = new Set();
    const walk = (v) => { if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") { if (v.type === "image" && typeof v.data === "string" && ICON_DATA.test(v.data) && !/placeholder\.svg$/.test(v.data)) paths.add(v.data.replace(/^\//, "")); Object.values(v).forEach(walk); } };
    walk(slides.map((s) => s.ui));
    const missing = [];
    for (const p of paths) if (!(await deps.assetExists(p).catch(() => true))) missing.push(ICON_DATA.exec(p)[2].replace(/(-(thin|light|bold|fill|duotone))?\.svg$/, ""));
    if (missing.length) throw new Error(`Diese Icons gibt es nicht: ${missing.join(", ")}. Phosphor-Namen verwenden (https://phosphoricons.com), z. B. rocket, users, chart-line.`);
  }

  async function resolve(client, args) {
    const ref = String(args?.id ?? "").trim().replace(/^#/, "");
    if (!ref) throw new Error("id fehlt");
    const st = store(client);
    const m = LINK.exec(ref);
    if (m) {
      const d = await st.get(m[1], m[2], client?.signal);
      if (!d || d.deleted) throw new Error("Foliensatz nicht gefunden oder kein Zugriff.");
      return d;
    }
    const list = await st.list({}, client?.signal);
    const hits = list.filter((d) => d.id === ref || (ref.length >= 4 && d.shortId.startsWith(ref.toLowerCase())) || d.title.toLowerCase() === ref.toLowerCase());
    if (hits.length > 1) throw new Error(`Mehrdeutig: ${hits.map((d) => `#${d.shortId} ${d.title}`).join(", ")}`);
    if (!hits.length) throw new Error(`Foliensatz ${ref} nicht gefunden oder kein Zugriff. Du siehst nur Foliensätze, die du angelegt hast oder die mit dir geteilt wurden.`);
    return st.get(hits[0].channel, hits[0].id, client?.signal);
  }
  const slideOut = (s, i) => ({ index: i, id: s.id, layout: s.layout, content: readContent(s.ui), ...(s.notes ? { notes: s.notes } : {}) });

  const contentArg = { type: "object", description: "Inhalt in der Form des Layouts (siehe slides_templates)" };
  const slideArg = { type: "object", properties: { layout: { type: "string" }, content: contentArg, notes: { type: "string" } }, required: ["layout"], additionalProperties: false };
  const tool = (name, description, properties, required, call) => ({ name, description, inputSchema: { type: "object", properties, required, additionalProperties: false }, call });

  return [
    tool("slides_help", "Anleitung für Foliensätze (Vorlagen, Layouts, Inhalt, Ändern). Zuerst lesen, wenn du Folien baust.", {}, [], async () => GUIDE),
    tool("slides_templates", "Vorlagen (Designs) auflisten. Mit template: deren Layouts mit Feldern. Mit template + layout: volles Inhalts-Schema und Beispielinhalt.",
      { template: { type: "string" }, layout: { type: "string" } }, [],
      async (_client, _context, args) => {
        if (!args?.template) return reply(await deps.listTemplates());
        const t = await template(args.template);
        if (args.layout) {
          const l = layoutOf(t, args.layout);
          const ui = slideFromLayout(l).ui;
          return reply({ template: t.id, layout: l.id, description: l.description, schema: contentSchema(ui), example: readContent(ui) });
        }
        return reply({ template: t.id, name: t.name, layouts: t.layouts.map((l) => ({ id: l.id, description: l.description, fields: shape(contentSchema(l)) })) });
      }),
    tool("slides_list", "Foliensätze auflisten, auf die du Zugriff hast (selbst angelegt oder mit dir geteilt). trash: Papierkorb.",
      { trash: { type: "boolean" } }, [],
      async (client, _context, args) => reply((await store(client).list({ trash: !!args?.trash }, client?.signal)).map(summary))),
    tool("slides_get", "Foliensatz lesen: pro Folie index, layout, content, notes. id: volle ID, Kurz-ID (#a1b2c3), Titel oder Link. schemas: true liefert zusätzlich das Inhalts-Schema je Folie.",
      { id: { type: "string" }, schemas: { type: "boolean" } }, ["id"],
      async (client, _context, args) => {
        const d = await resolve(client, args);
        return reply({ ...summary(d), slides: d.deck.slides.map((s, i) => ({ ...slideOut(s, i), ...(args.schemas ? { schema: contentSchema(s.ui) } : {}) })) });
      }),
    tool("slides_create", "Neuen privaten Foliensatz anlegen (Besitzer:in ist die Person, für die du arbeitest; du bekommst Bearbeitungsrecht). post (Standard true) postet eine Karte in diese Unterhaltung; text = Begleittext.",
      { title: { type: "string" }, template: { type: "string" }, slides: { type: "array", items: slideArg, minItems: 1 }, post: { type: "boolean" }, text: { type: "string" } }, ["title", "template", "slides"],
      async (client, context, args) => {
        const title = String(args?.title ?? "").trim();
        if (!title) throw new Error("title fehlt");
        if (!Array.isArray(args.slides) || !args.slides.length) throw new Error("slides: mindestens eine Folie");
        const owner = deps.ownerSession();
        if (!owner?.viewer || (client?.owner && client.owner !== owner.viewer)) throw new Error("Foliensätze anlegen geht nur für die Person, der du gehörst, solange ihre App verbunden ist.");
        const t = await template(args.template);
        const warnings = [], slides = [];
        args.slides.forEach((spec, i) => { try { const r = build(t, spec); slides.push(r.slide); warnings.push(...r.warnings.map((w) => `Folie ${i}: ${w}`)); } catch (e) { throw new Error(`Folie ${i}: ${e?.message ?? e}`); } });
        await checkIcons(slides);
        const d = await store(client).create({ title, deck: { template: t.id ?? args.template, slides }, agent: client?.pubkey, coordinator: owner }, client?.signal);
        let posted = false;
        if (args.post !== false && deps.postCard && context?.channel) posted = await deps.postCard(client, context, d, args.text).then(() => true, (e) => "Karte nicht gepostet: " + (e?.message ?? e));
        return reply({ ...summary(d), posted, ...(warnings.length ? { warnings } : {}) });
      }),
    tool("slides_update", "Foliensatz ändern mit ops (nacheinander): {op:\"set\", index, content?, layout?, notes?} ändert nur angegebene Felder (layout wechselt das Layout, passender Inhalt bleibt); {op:\"insert\", index, layout, content, notes} fügt vor index ein (index = Anzahl: ans Ende); {op:\"delete\", index}; {op:\"move\", from, to}. title benennt um. Gleichzeitige Änderungen anderer an anderen Folien bleiben erhalten.",
      { id: { type: "string" }, title: { type: "string" }, ops: { type: "array", items: { type: "object", properties: {
        op: { type: "string", enum: ["set", "insert", "delete", "move"] }, index: { type: "integer" }, from: { type: "integer" }, to: { type: "integer" },
        layout: { type: "string" }, content: contentArg, notes: { type: "string" } }, required: ["op"], additionalProperties: false } } }, ["id"],
      async (client, _context, args) => {
        const d = await resolve(client, args);
        const t = await template(d.deck.template);
        const slides = [...d.deck.slides], warnings = [];
        (args.ops ?? []).forEach((o, n) => {
          const at = (k, max) => { const v = Number(o[k]); if (!Number.isInteger(v) || v < 0 || v > max) throw new Error(`ops[${n}] ${o.op}: ${k} ${o[k]} außerhalb 0…${max}`); return v; };
          const run = (f) => { try { return f(); } catch (e) { throw new Error(`ops[${n}] ${o.op}: ${e?.message ?? e}`); } };
          if (o.op === "set") { const i = at("index", slides.length - 1); const r = run(() => build(t, o, slides[i])); slides[i] = r.slide; warnings.push(...r.warnings.map((w) => `Folie ${i}: ${w}`)); }
          else if (o.op === "insert") { const i = at("index", slides.length); if (!o.layout) throw new Error(`ops[${n}] insert: layout fehlt`); const r = run(() => build(t, o)); r.slide.id = newSlideId(); slides.splice(i, 0, r.slide); warnings.push(...r.warnings.map((w) => `Folie ${i}: ${w}`)); }
          else if (o.op === "delete") slides.splice(at("index", slides.length - 1), 1);
          else if (o.op === "move") { const f = at("from", slides.length - 1), to = at("to", slides.length - 1); const [x] = slides.splice(f, 1); slides.splice(to, 0, x); }
        });
        if (!slides.length) throw new Error("Ein Foliensatz braucht mindestens eine Folie.");
        await checkIcons(slides);
        const title = typeof args.title === "string" && args.title.trim() ? args.title.trim() : undefined;
        const out = await store(client).save(d, { template: d.deck.template, slides }, client?.signal, title);
        return reply({ ...summary(out), merged: out.merged, ...(warnings.length ? { warnings } : {}) });
      }),
    tool("slides_delete", "Foliensatz in den Papierkorb legen (wiederherstellbar in der Oberfläche).", { id: { type: "string" } }, ["id"],
      async (client, _context, args) => { const d = await resolve(client, args); await store(client).trash(d, client?.signal); return reply({ deleted: true, ...summary(d) }); }),
    tool("slides_open", "Foliensatz neben dieser Unterhaltung öffnen, wenn die Besitzer:in sie gerade ansieht.", { id: { type: "string" } }, ["id"],
      async (client, context, args) => {
        if (!deps.openPanel || !context?.channel) throw new Error("Keine Unterhaltung, neben der der Foliensatz aufgehen kann.");
        const d = await resolve(client, args);
        return deps.openPanel(context, d) ? "Neben der Unterhaltung geöffnet." : "Nicht geöffnet: Die Besitzer:in sieht diese Unterhaltung gerade nicht in der Desktop-App.";
      }),
  ];
}

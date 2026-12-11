// Layout einer Folie wechseln und den Inhalt mitnehmen.
// Reihenfolge: gleicher Pfad → gleicher Feldname → gleiche Rolle (Titel, Überschrift, Text, Liste, Zahl, Bild)
// → passender Typ in Lesereihenfolge. Beispieltexte des alten Layouts bleiben zurück, Hilfsfelder
// (Datum, Kapitelnummer, Fußzeile) bekommen nur Inhalt mit passendem Namen. Eigene eingefügte Elemente bleiben.
import { contentSchema, readContent, applyContent, checkContent } from "./content.js";
import { slideFromLayout } from "./deck-store.js";

const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function role(key, type) {
  const k = String(key).toLowerCase();
  if (type === "image" || type === "icon" || type === "chart") return type;
  if (type === "list") return "list";
  if (/datum|date|nummer|number$|fusszeile|footer|absender|logo|seite|^kapitel_text$/.test(k)) return "meta";
  if (/zahl|wert|value|kpi|metric/.test(k)) return "number";
  if (/ueberschrift|heading|bezeichnung|label|karte\d*_titel|_titel_\d|titel_\d/.test(k)) return "heading";
  if (/titel|title|headline|dank/.test(k)) return "title";
  if (/ueberzeile|kicker|eyebrow|subtitle|untertitel/.test(k)) return "kicker";
  return "body";
}
function leafType(v) {
  if (typeof v === "string" || typeof v === "number") return "text";
  if (Array.isArray(v)) return v.every((x) => typeof x === "string") ? "list" : "array";
  if (isObj(v) && "url" in v) return "image";
  if (isObj(v) && "icon" in v) return "icon";
  if (isObj(v) && "categories" in v) return "chart";
  return isObj(v) ? "object" : "other";
}
function schemaType(s) {
  if (s?.type === "string" || s?.type === "number") return "text";
  if (s?.type === "array") return s.items?.type === "string" ? "list" : "array";
  if (s?.type === "object") {
    const p = s.properties ?? {};
    if ("url" in p) return "image";
    if ("icon" in p) return "icon";
    if ("categories" in p) return "chart";
    return "object";
  }
  return "other";
}
/** Blätter des Inhalts: {path, key, type, value}. Werte gleich dem Beispiel des alten Layouts fallen weg. */
function sourceLeaves(value, defaults, path = [], out = []) {
  const t = leafType(value);
  if (t === "object") { for (const [k, v] of Object.entries(value)) sourceLeaves(v, isObj(defaults) ? defaults[k] : undefined, [...path, k], out); return out; }
  if (defaults !== undefined && same(value, defaults)) return out;
  if (t === "text" && !String(value).trim()) return out;
  if (t === "list" && !value.some((x) => x.trim())) return out;
  if (t === "image" && !value.url) return out;
  if (t === "icon" && !value.icon) return out;
  out.push({ path, key: path[path.length - 1], type: t, value });
  return out;
}
function targetLeaves(schema, path = [], out = []) {
  const t = schemaType(schema);
  if (t === "object") { for (const [k, s] of Object.entries(schema.properties ?? {})) targetLeaves(s, [...path, k], out); return out; }
  out.push({ path, key: path[path.length - 1], type: t, schema });
  return out;
}
function convert(src, dst) {
  if (src.type === dst.type) {
    if (dst.type === "list") {
      const max = dst.schema.maxItems ?? src.value.length;
      return src.value.filter((x) => x.trim()).slice(0, max);
    }
    return src.value;
  }
  if (src.type === "list" && dst.type === "text") return src.value.filter((x) => x.trim()).join("\n");
  if (src.type === "text" && dst.type === "list") {
    const items = String(src.value).split(/\n+/).map((x) => x.replace(/^[•\-–*]\s*/, "").trim()).filter(Boolean);
    return items.slice(0, dst.schema.maxItems ?? items.length);
  }
  return undefined;
}
const textual = (t) => t === "text" || t === "list";
function getAt(obj, path) { let o = obj; for (const k of path) { if (!isObj(o)) return undefined; o = o[k]; } return o; }
function setAt(obj, path, v) {
  let o = obj;
  path.slice(0, -1).forEach((k) => { o = o[k] = isObj(o[k]) ? o[k] : {}; });
  o[path[path.length - 1]] = v;
}

/**
 * Folie auf ein anderes Layout der Vorlage umstellen.
 * slide: bisherige Folie; from: bisheriges Vorlagen-Layout (für Beispieltexte, darf fehlen); to: neues Layout.
 * Ergebnis: { slide, carried, dropped } – dropped sind Texte, die keinen Platz fanden.
 */
export function relayout(slide, from, to) {
  const next = slideFromLayout(to);
  if (slide?.id) next.id = slide.id;
  if (slide?.notes) next.notes = slide.notes;
  const own = (Array.isArray(slide?.ui?.components) ? slide.ui.components : []).filter((c) => String(c?.id ?? "").startsWith("user_"));
  const prev = readContent(slide?.ui ? { ...slide.ui, components: slide.ui.components?.filter((c) => !own.includes(c)) } : slide?.ui);
  const defaults = from ? readContent(slideFromLayout(from).ui) : {};
  const schema = contentSchema(next.ui);
  const src = sourceLeaves(prev, defaults);
  const dst = targetLeaves(schema);
  const used = new Set(), filled = new Set(), content = {};
  const tryPut = (s, d) => {
    if (used.has(s) || filled.has(d)) return false;
    const v = convert(s, d);
    if (v === undefined || (Array.isArray(v) && !v.length)) return false;
    if (checkContent(d.schema, v).errors.length) return false;
    setAt(content, d.path, v);
    used.add(s); filled.add(d);
    return true;
  };
  const passes = [
    (s, d) => s.type === d.type && s.path.join("/") === d.path.join("/"),
    (s, d) => s.type === d.type && s.key === d.key,
    (s, d) => s.type === d.type && role(s.key, s.type) === role(d.key, d.type) && role(d.key, d.type) !== "meta",
    (s, d) => textual(s.type) && textual(d.type) && role(s.key, s.type) === role(d.key, d.type) && role(d.key, d.type) !== "meta",
    // Fließtext und Listen in freie Text-/Listenfelder, erst danach Überschriften.
    (s, d) => textual(s.type) && textual(d.type) && ["body", "list"].includes(role(s.key, s.type)) && ["body", "list"].includes(role(d.key, d.type)),
    (s, d) => textual(s.type) && textual(d.type) && ["heading", "kicker"].includes(role(s.key, s.type)) && ["body", "heading", "kicker"].includes(role(d.key, d.type)),
  ];
  for (const ok of passes) for (const d of dst) { if (filled.has(d)) continue; const s = src.find((x) => !used.has(x) && ok(x, d)); if (s) tryPut(s, d); }
  // Übrige Texte als weitere Punkte an eine Liste hängen, soweit sie Platz hat.
  const lists = dst.filter((d) => d.type === "list" && role(d.key, d.type) !== "meta");
  for (const s of src) {
    if (used.has(s) || !textual(s.type) || role(s.key, s.type) === "meta" || role(s.key, s.type) === "number") continue;
    for (const d of lists) {
      const have = getAt(content, d.path) ?? (filled.has(d) ? [] : null);
      if (!have) continue;
      const add = s.type === "list" ? s.value.filter((x) => x.trim()) : [String(s.value)];
      const max = d.schema.maxItems ?? Infinity;
      if (have.length + add.length > max) continue;
      setAt(content, d.path, [...have, ...add]); used.add(s);
      break;
    }
  }
  if (Object.keys(content).length) next.ui = applyContent(next.ui, content);
  // Eigene Elemente (Einfügen-Leiste, Presentons freie Elemente) mitnehmen.
  if (own.length) next.ui = { ...next.ui, components: [...(next.ui.components ?? []), ...structuredClone(own)] };
  if (Array.isArray(slide?.ui?.elements) && slide.ui.elements.length) next.ui = { ...next.ui, elements: [...(Array.isArray(next.ui.elements) ? next.ui.elements : []), ...structuredClone(slide.ui.elements)] };
  const dropped = src.filter((s) => !used.has(s) && textual(s.type)).map((s) => (Array.isArray(s.value) ? s.value.join(" · ") : String(s.value)));
  return { slide: next, carried: used.size, dropped };
}

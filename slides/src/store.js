// Foliensätze als NIP-AR-Kanal-Artefakte (kind 45010, type uds.slides.deck).
// Zugriff = Kanal-Mitgliedschaft. Inhalt: {"v":1,"enc":"deflate-b64","data":"…"} mit dem Deck
// {theme, slides:[…]} deflate-komprimiert (Rahmen 64 KB pro Event, Bilder nur als URL).
// Unbekannte Tags bleiben beim Speichern erhalten (NIP-AR „Client behavior“).

export const KIND = 45010;
export const TYPE = "uds.slides.deck";
const MAX_CONTENT = 56_000;
const MAX_TITLE = 200;
const H_BATCH = 50;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const KNOWN = new Set(["ar", "d", "h", "type", "title", "op", "prev", "auth", "slides", "creator", "via"]);
const tag = (e, n) => e?.tags?.find((t) => t[0] === n)?.[1];
export const shortId = (id) => String(id ?? "").replace(/-/g, "").slice(0, 6);

// ---------- Deck-Modell ----------
export const LAYOUTS = {
  title: "Titelfolie",
  section: "Kapitel",
  bullets: "Titel und Punkte",
  two: "Zwei Spalten",
  image: "Bild und Text",
  quote: "Zitat",
  stat: "Große Zahl",
  html: "Freie Folie (HTML)",
};
export const THEMES = {
  uds: { name: "UDS", bg: "#ffffff", fg: "#14143c", accent: "#ff8b00", title: "#040461", dark: "#040461", darkFg: "#ffffff", font: "Inter, 'Segoe UI', Helvetica, Arial, sans-serif" },
  dunkel: { name: "Dunkel", bg: "#0f1222", fg: "#e8eaf6", accent: "#ff8b00", title: "#ffffff", dark: "#1c1c8a", darkFg: "#ffffff", font: "Inter, 'Segoe UI', Helvetica, Arial, sans-serif" },
  hell: { name: "Schlicht", bg: "#ffffff", fg: "#222222", accent: "#2563eb", title: "#111111", dark: "#111827", darkFg: "#ffffff", font: "Georgia, 'Times New Roman', serif" },
};
const FIELDS = ["title", "subtitle", "body", "left", "right", "image", "caption", "quote", "author", "stat", "label", "html", "notes"];
const LIMIT = { title: 300, subtitle: 600, notes: 8000, html: 30000, image: 2000 };

export const newSlideId = () => crypto.randomUUID().slice(0, 8);
export function cleanSlide(s) {
  const out = { id: typeof s?.id === "string" && /^[\w-]{1,40}$/.test(s.id) ? s.id : newSlideId(), layout: LAYOUTS[s?.layout] ? s.layout : "bullets" };
  for (const f of FIELDS) {
    let v = s?.[f];
    if (Array.isArray(v)) v = v.join("\n");
    if (v == null || v === "") continue;
    out[f] = String(v).slice(0, LIMIT[f] ?? 4000);
  }
  if (out.image && !/^https:\/\//.test(out.image)) delete out.image;
  return out;
}
export function cleanDeck(d) {
  const slides = (Array.isArray(d?.slides) ? d.slides : []).slice(0, 200).map(cleanSlide);
  const seen = new Set();
  for (const s of slides) { while (seen.has(s.id)) s.id = newSlideId(); seen.add(s.id); }
  return { theme: THEMES[d?.theme] ? d.theme : "uds", slides };
}
export const starterDeck = (title) => cleanDeck({ theme: "uds", slides: [{ layout: "title", title, subtitle: "Untertitel" }] });

// ---------- Kodierung ----------
function b64(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function unb64(text) {
  const s = atob(text);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}
async function pipe(bytes, stream) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
}
export async function encodeDeck(deck) {
  const packed = await pipe(new TextEncoder().encode(JSON.stringify(cleanDeck(deck))), new CompressionStream("deflate-raw"));
  const content = JSON.stringify({ v: 1, enc: "deflate-b64", data: b64(packed) });
  if (content.length > MAX_CONTENT) throw new Error(`Foliensatz zu groß zum Speichern (${Math.round(content.length / 1024)} KB, max. ${Math.round(MAX_CONTENT / 1024)} KB). Bilder als Link einbinden.`);
  return content;
}
export async function decodeDeck(content) {
  if (!content) return starterDeck("Neuer Foliensatz");
  const wrap = JSON.parse(content);
  if (wrap.enc === "deflate-b64") return cleanDeck(JSON.parse(new TextDecoder().decode(await pipe(unb64(wrap.data), new DecompressionStream("deflate-raw")))));
  return cleanDeck(wrap.deck ?? wrap);
}

export function deckOf(event) {
  if (!event || event.kind !== KIND || tag(event, "type") !== TYPE || tag(event, "op") === "delete") return null;
  const id = tag(event, "d"), channel = tag(event, "h");
  if (!UUID.test(id ?? "") || !UUID.test(channel ?? "")) return null;
  return {
    id, channel, shortId: shortId(id),
    title: (tag(event, "title") || "Foliensatz").slice(0, MAX_TITLE),
    count: Number(tag(event, "slides")) || 0,
    creator: tag(event, "creator"), via: tag(event, "via"),
    extraTags: (event.tags ?? []).filter((t) => !KNOWN.has(t[0])),
    revision: event.id, editor: event.pubkey, updatedAt: event.created_at, event,
  };
}
function newest(events) {
  const byD = new Map();
  for (const e of events) {
    const d = deckOf(e);
    if (d && (!byD.has(d.id) || byD.get(d.id).updatedAt <= d.updatedAt)) byD.set(d.id, d);
  }
  return [...byD.values()].sort((a, b) => b.updatedAt - a.updatedAt);
}
export function findDeck(list, ref) {
  const q = String(ref ?? "").trim().toLowerCase().replace(/^#/, "").replace(/-/g, "");
  if (!/^[0-9a-f]{4,32}$/.test(q)) return { error: "Foliensatz-ID ungültig: " + ref };
  const hits = list.filter((d) => d.id.replace(/-/g, "").startsWith(q));
  if (hits.length > 1) return { error: `ID „${ref}“ ist mehrdeutig: ` + hits.map((d) => d.id).join(", ") };
  return { deck: hits[0] ?? null };
}
const isConflict = (e) => /conflict|prev|current revision|stale|outdated/i.test(String(e?.message ?? e));

export function createStore(getSession) {
  const session = () => {
    const s = getSession();
    if (!s?.snapshotRead) throw new Error("Nicht mit der Community verbunden.");
    return s;
  };
  const read = (filters, signal) => session().snapshotRead(filters, signal ? { signal } : {});
  async function sign(tagsList, content, signal) {
    const w = session().configArtifactWriter;
    if (!w) throw new Error("Speichern von Artefakten ist auf dieser Verbindung nicht möglich.");
    const ac = signal ?? AbortSignal.timeout(20_000);
    const event = await w.sign({ kind: KIND, created_at: Math.floor(Date.now() / 1000), content, tags: tagsList }, ac);
    const out = await w.publish(event, ac);
    return out && typeof out === "object" && out.id ? out : event;
  }
  const envelope = (d, title, deck, op, extra) => [
    ["ar", "1"], ["d", d.id], ["h", d.channel], ["type", TYPE], ["title", String(title).trim().slice(0, MAX_TITLE) || "Foliensatz"], ["op", op],
    ...(d.revision && op !== "create" ? [["prev", d.revision]] : []), ["slides", String(deck.slides.length)],
    ...(d.creator ? [["creator", d.creator]] : []), ...(d.via ? [["via", d.via]] : []), ...(extra ?? []),
  ];

  async function list(channels, signal) {
    const ids = [...new Set(channels)].filter((c) => UUID.test(c));
    if (!ids.length) return [];
    const groups = [];
    for (let i = 0; i < ids.length; i += H_BATCH) groups.push(ids.slice(i, i + H_BATCH));
    const parts = await Promise.all(groups.map((g) => read([{ kinds: [KIND], "#h": g, "#type": [TYPE], artifact: "current", limit: 500 }], signal)));
    const decks = newest(parts.flat());
    // Erste Folie und Design für Vorschauen.
    await Promise.all(decks.map(async (d) => { try { const deck = await decodeDeck(d.event.content); d.preview = { theme: deck.theme, slides: deck.slides.slice(0, 1) }; d.count = deck.slides.length; } catch { /* ohne Vorschau */ } }));
    return decks;
  }
  async function get(channel, id, signal) {
    const d = newest(await read([{ kinds: [KIND], "#h": [channel], "#d": [id], "#type": [TYPE], artifact: "current", limit: 2 }], signal))[0];
    return d ? { ...d, deck: await decodeDeck(d.event.content) } : null;
  }
  async function create(channel, title, deck, signal, via) {
    if (!UUID.test(channel)) throw new Error("Ungültige Kanal-ID.");
    const clean = cleanDeck(deck ?? starterDeck(title));
    const d = { id: crypto.randomUUID(), channel, creator: session().viewer, via };
    const event = await sign(envelope(d, title, clean, "create"), await encodeDeck(clean), signal);
    return { ...deckOf(event), deck: clean };
  }
  // Neue Revision; bei Konflikt gewinnt die eigene Fassung pro Folie, fremde neue Folien bleiben erhalten.
  async function save(base, deck, signal, title) {
    let cur = base, next = cleanDeck(deck);
    for (let attempt = 0; ; attempt++) {
      try {
        const event = await sign(envelope(cur, title ?? cur.title, next, "update", cur.extraTags), await encodeDeck(next), signal);
        return { ...deckOf(event), deck: next, merged: attempt > 0 };
      } catch (error) {
        if (!isConflict(error) || attempt === 2) throw error;
        const current = await get(cur.channel, cur.id, signal);
        if (!current) throw new Error("Der Foliensatz wurde inzwischen gelöscht.");
        next = mergeDecks(base.deck ?? current.deck, current.deck, next);
        cur = current;
      }
    }
  }
  async function remove(d, signal) {
    let cur = d;
    for (let attempt = 0; ; attempt++) {
      try { await sign([["ar", "1"], ["d", cur.id], ["h", cur.channel], ["type", TYPE], ["op", "delete"], ["prev", cur.revision]], "", signal); return true; } catch (error) {
        if (!isConflict(error) || attempt === 2) throw error;
        cur = await get(cur.channel, cur.id, signal);
        if (!cur) return true;
      }
    }
  }
  return { list, get, create, save, remove };
}

// Drei-Wege-Zusammenführung auf Folienebene: base = Stand beim Öffnen, theirs = Relay, mine = meine Fassung.
export function mergeDecks(base, theirs, mine) {
  const key = (s) => JSON.stringify(s);
  const baseById = new Map((base?.slides ?? []).map((s) => [s.id, key(s)]));
  const mineById = new Map(mine.slides.map((s) => [s.id, s]));
  const out = [];
  for (const s of mine.slides) {
    const t = theirs.slides.find((x) => x.id === s.id);
    // Nur sie haben die Folie geändert: ihre Fassung nehmen.
    out.push(t && baseById.get(s.id) === key(s) && key(t) !== key(s) ? t : s);
  }
  // Ihre neuen Folien (nicht im Ausgangsstand, nicht bei mir) hinter ihrem Vorgänger einfügen.
  theirs.slides.forEach((t, i) => {
    if (mineById.has(t.id) || baseById.has(t.id)) return;
    const prev = theirs.slides[i - 1]?.id;
    const at = prev ? out.findIndex((x) => x.id === prev) + 1 : 0;
    out.splice(at, 0, t);
  });
  return cleanDeck({ theme: mine.theme, slides: out });
}

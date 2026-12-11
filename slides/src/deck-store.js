// Foliensätze v2 (Presenton-Vorlagen) nach dem Muster des Buzz-Docs-Plugins:
// - Jeder Foliensatz hat einen eigenen privaten System-Kanal (Labels "uds.slides" und "uds.slides.<id>").
//   Zugriff = Mitgliedschaft in diesem Kanal. Neu = privat: nur Ersteller:in (+ anlegender Agent).
// - Teilen pro Person: guest = nur lesen, member = bearbeiten, admin = darf teilen.
// - Inhalt: NIP-AR-Artefakt kind 45010, type uds.slides.presentation, deflate-komprimiertes JSON
//   {v:2, template, slides:[{id, layout, ui, notes}]}; Revisionen über prev, Verlauf über artifact:"history",
//   Löschen = op "delete" (Papierkorb), Wiederherstellen = neue Revision mit altem Inhalt.

import { PRESENCE_TYPE, createPresenceWriter } from "./presence.js";
import { discussionMessage } from "./discussion.js";

export const KIND = 45010;
export const TYPE = "uds.slides.presentation";
export const LABEL = "uds.slides";
const MAX_CONTENT = 60_000;
const MAX_TITLE = 200;
const PAGE = 100;
const META_PAGE = 200;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const PUBKEY = /^[0-9a-f]{64}$/;
const KNOWN = new Set(["ar", "d", "h", "type", "title", "op", "prev", "auth", "slides", "template", "creator", "via"]);
const tag = (e, n) => e?.tags?.find((t) => t[0] === n)?.[1];
export const shortId = (id) => String(id ?? "").replace(/-/g, "").slice(0, 6);
export const deckLabel = (id) => `${LABEL}.${id}`;

// ---------- Modell ----------
export const newSlideId = () => crypto.randomUUID().slice(0, 8);
// Beschreibungen der Vorlage braucht die Folie nicht; sie kosten nur Platz.
export function stripLayout(x) {
  if (Array.isArray(x)) return x.map(stripLayout);
  if (x && typeof x === "object") {
    const out = {};
    for (const [k, v] of Object.entries(x)) if (k !== "description") out[k] = stripLayout(v);
    return out;
  }
  return x;
}
export function cleanSlide(s) {
  const ui = s?.ui && typeof s.ui === "object" && !Array.isArray(s.ui) ? stripLayout(s.ui) : { components: [] };
  return {
    id: typeof s?.id === "string" && /^[\w-]{1,40}$/.test(s.id) ? s.id : newSlideId(),
    layout: typeof s?.layout === "string" ? s.layout.slice(0, 80) : String(ui.id ?? "frei").slice(0, 80),
    ui,
    ...(s?.notes ? { notes: String(s.notes).slice(0, 8000) } : {}),
  };
}
export function cleanDeck(d) {
  const slides = (Array.isArray(d?.slides) ? d.slides : []).slice(0, 200).map(cleanSlide);
  const seen = new Set();
  for (const s of slides) { while (seen.has(s.id)) s.id = newSlideId(); seen.add(s.id); }
  return { v: 2, template: /^[a-z0-9][a-z0-9_-]{0,40}$/.test(d?.template ?? "") ? d.template : "general", slides };
}
/** Neue Folie aus einem Vorlagen-Layout. */
export const slideFromLayout = (layout) => cleanSlide({ layout: layout?.id, ui: layout });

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
  const content = JSON.stringify({ v: 2, enc: "deflate-b64", data: b64(packed) });
  if (content.length > MAX_CONTENT) throw new Error(`Foliensatz zu groß zum Speichern (${Math.round(content.length / 1024)} KB, max. ${Math.round(MAX_CONTENT / 1024)} KB). Folien aufteilen oder Bilder als Link einbinden.`);
  return content;
}
export async function decodeDeck(content) {
  if (!content) return cleanDeck({});
  const wrap = JSON.parse(content);
  if (wrap.enc === "deflate-b64") return cleanDeck(JSON.parse(new TextDecoder().decode(await pipe(unb64(wrap.data), new DecompressionStream("deflate-raw")))));
  return cleanDeck(wrap);
}

export function deckOf(event) {
  if (!event || event.kind !== KIND || tag(event, "type") !== TYPE) return null;
  const id = tag(event, "d"), channel = tag(event, "h");
  if (!UUID.test(id ?? "") || !UUID.test(channel ?? "")) return null;
  return {
    id, channel, shortId: shortId(id),
    title: (tag(event, "title") || "Foliensatz").slice(0, MAX_TITLE),
    count: Number(tag(event, "slides")) || 0,
    template: tag(event, "template") || "general",
    deleted: tag(event, "op") === "delete",
    creator: tag(event, "creator"), via: tag(event, "via"),
    extraTags: (event.tags ?? []).filter((t) => !KNOWN.has(t[0])),
    revision: event.id, editor: event.pubkey, updatedAt: event.created_at, event,
  };
}
const newestPerDeck = (events) => {
  const by = new Map();
  for (const e of events) {
    const d = deckOf(e);
    if (d && (!by.has(d.id) || by.get(d.id).updatedAt <= d.updatedAt)) by.set(d.id, d);
  }
  return [...by.values()].sort((a, b) => b.updatedAt - a.updatedAt);
};
export class DeckConflict extends Error {
  constructor(current) { super("Der Foliensatz wurde inzwischen geändert."); this.current = current; }
}
const isConflict = (e) => e instanceof DeckConflict || /conflict|prev|current revision|stale|outdated/i.test(String(e?.message ?? e));

// Rollen aus dem Mitglieder-Ereignis (kind 39002) des Speicher-Kanals.
export function rolesOf(events, channel, relayAuthor) {
  const pick = (kind) => events.filter((e) => e.kind === kind && e.pubkey === relayAuthor && tag(e, "d") === channel).sort((a, b) => b.created_at - a.created_at)[0];
  const meta = pick(39000), roster = pick(39002);
  if (!meta || !roster) throw new Error("Freigaben konnten nicht gelesen werden.");
  const roles = {};
  for (const t of roster.tags) if (t[0] === "p" && PUBKEY.test(t[1] ?? "")) roles[t[1]] = ["owner", "admin", "member", "guest", "bot"].includes(t[3]) ? t[3] : "member";
  const labels = meta.tags.filter((t) => t[0] === "t").map((t) => t[1]);
  return { roles, private: meta.tags.some((t) => t.length === 1 && t[0] === "private"), labels, system: labels[0] === "system" };
}
export const ACCESS = { read: "guest", edit: "member", admin: "admin" };
export const accessOf = (role) => (role === "owner" ? "owner" : role === "admin" ? "admin" : role === "guest" ? "read" : role ? "edit" : undefined);

/**
 * getSession: () => RelaySession des Hosts (ctx.relay.snapshot().session) oder die eines Agenten.
 * Lesen und Signieren laufen immer über diese Session; das Plugin hat keine eigene Berechtigung.
 */
export function createDeckStore(getSession) {
  const session = () => {
    const s = getSession();
    if (!s?.snapshotRead || !s.viewer) throw new Error("Nicht mit der Community verbunden.");
    return s;
  };
  const sig = (signal) => AbortSignal.any([AbortSignal.timeout(30_000), ...(signal ? [signal] : [])]);
  const read = (filters, signal) => session().snapshotRead(filters, { signal: sig(signal) });
  async function sign(tags, content, signal) {
    const w = session().configArtifactWriter;
    if (!w) throw new Error("Speichern von Foliensätzen ist auf dieser Verbindung nicht möglich.");
    const ac = sig(signal);
    const event = await w.sign({ kind: KIND, created_at: Math.floor(Date.now() / 1000), content, tags }, ac);
    const out = await w.publish(event, ac);
    return out && typeof out === "object" && out.id ? out : event;
  }
  const envelope = (d, title, deck, op) => [
    ["ar", "1"], ["d", d.id], ["h", d.channel], ["type", TYPE], ["title", String(title ?? "").trim().slice(0, MAX_TITLE) || "Foliensatz"], ["op", op],
    ...(d.revision && op !== "create" ? [["prev", d.revision]] : []), ["slides", String(deck.slides.length)], ["template", deck.template],
    ...(d.creator ? [["creator", d.creator]] : []), ...(d.via ? [["via", d.via]] : []), ...(d.extraTags ?? []),
  ];

  /** Alle Speicher-Kanäle von Foliensätzen, auf die ich Zugriff habe (eigene, geteilte, für die Community lesbare). */
  async function storageChannels(signal) {
    const s = session();
    if (!s.relayAuthor) throw new Error("Nicht mit der Community verbunden.");
    // Der Relay liefert System-Kanäle nur mit ausdrücklichem Opt-in "#t": ["system"] (wie Docs);
    // eine Abfrage nur nach dem Label "uds.slides" findet sie nie. Deshalb alle System-Kanäle seitenweise
    // lesen und hier nach dem Label filtern.
    const found = new Map();
    let until;
    for (let page = 0; page < 20; page++) {
      const meta = await read([{ kinds: [39000], authors: [s.relayAuthor], "#t": ["system"], limit: META_PAGE, ...(until === undefined ? {} : { until }) }], signal);
      for (const e of meta) {
        const ch = tag(e, "d");
        if (!UUID.test(ch ?? "") || !e.tags.some((t) => t[0] === "t" && t[1] === LABEL)) continue;
        if (!found.has(ch) || found.get(ch).created_at < e.created_at) found.set(ch, e);
      }
      if (meta.length < META_PAGE) break;
      const oldest = Math.min(...meta.map((e) => e.created_at));
      if (until !== undefined && oldest >= until) break;
      until = oldest;
    }
    return [...found.keys()];
  }
  async function list({ trash = false } = {}, signal) {
    const channels = await storageChannels(signal);
    const out = [];
    for (let i = 0; i < channels.length; i += 50) {
      out.push(...(await read([{ kinds: [KIND], "#h": channels.slice(i, i + 50), "#type": [TYPE], artifact: "current", limit: PAGE }], signal)));
    }
    const decks = newestPerDeck(out).filter((d) => d.deleted === trash);
    await Promise.all(decks.map(async (d) => {
      try { const deck = await decodeDeck(d.event.content); d.preview = { template: deck.template, slides: deck.slides.slice(0, 1) }; d.count = deck.slides.length; } catch { /* ohne Vorschau */ }
    }));
    return decks;
  }
  async function get(channel, id, signal) {
    if (!UUID.test(channel ?? "") || !UUID.test(id ?? "")) throw new Error("Ungültige Foliensatz-Adresse.");
    const d = newestPerDeck(await read([{ kinds: [KIND], "#h": [channel], "#d": [id], "#type": [TYPE], artifact: "current", limit: 2 }], signal))[0];
    return d ? { ...d, deck: await decodeDeck(d.event.content) } : null;
  }
  /**
   * Bei Wiederholung mit derselben id wird kein zweiter Speicher angelegt (wie Docs).
   * coordinator: Session der App-Besitzer:in, wenn ein Agent anlegt (wie Docs: die Besitzer-App legt den privaten
   * Speicher an und nimmt den Agenten auf; den Inhalt signiert der Agent über die eigene Session).
   */
  async function create({ id = crypto.randomUUID(), title, deck, agent, via, coordinator } = {}, signal) {
    const own = session();
    const s = coordinator ?? own;
    if (!UUID.test(id)) throw new Error("Ungültige Foliensatz-ID.");
    if (!s?.channelCreation?.create) throw new Error("Diese Community kann keine privaten Foliensätze anlegen (Kanal-Labels fehlen).");
    const found = await s.snapshotRead([{ kinds: [39000], authors: [s.relayAuthor], "#P": [s.viewer], "#t": [deckLabel(id)], limit: 2, consistency: "strong" }], { signal: sig(signal) });
    if (found.length > 1) throw new Error("Mehrere Speicher für diesen Foliensatz gefunden.");
    let channel = found[0] ? tag(found[0], "d") : undefined;
    if (!channel) {
      channel = await s.channelCreation.create({ name: `Folien ${id.slice(0, 8)}`, visibility: "private", system: true, labels: [LABEL, deckLabel(id)] });
      if (!UUID.test(channel ?? "")) throw new Error("Speicher für den Foliensatz konnte nicht angelegt werden.");
    }
    // Erst aufnehmen, dann lesen: Bei einer Wiederholung nach Abbruch fehlt der Agent sonst noch im Speicher.
    if (agent && PUBKEY.test(agent) && agent !== s.viewer) {
      if (!s.memberAdditions?.add) throw new Error("Der Agent kann nicht in den Foliensatz aufgenommen werden.");
      await s.memberAdditions.add(channel, agent);
    }
    if (found[0]) {
      const existing = await get(channel, id, signal);
      if (existing) return existing;
    }
    const clean = cleanDeck(deck);
    const d = { id, channel, creator: s.viewer, via: via ?? (own.viewer !== s.viewer ? own.viewer : undefined) };
    const event = await sign(envelope(d, title, clean, "create"), await encodeDeck(clean), signal);
    return { ...deckOf(event), deck: clean };
  }
  // Neue Revision. Bei Konflikt: Drei-Wege-Zusammenführung pro Folie (eigene Änderungen gewinnen).
  async function save(base, deck, signal, title) {
    let cur = base, next = cleanDeck(deck);
    for (let attempt = 0; ; attempt++) {
      try {
        const event = await sign(envelope(cur, title ?? cur.title, next, "update"), await encodeDeck(next), signal);
        return { ...deckOf(event), deck: next, merged: attempt > 0 };
      } catch (error) {
        if (!isConflict(error) || attempt === 2) throw error;
        const current = await get(cur.channel, cur.id, signal);
        if (!current || current.deleted) throw new Error("Der Foliensatz liegt inzwischen im Papierkorb.");
        next = mergeDecks(base.deck ?? current.deck, current.deck, next);
        cur = current;
      }
    }
  }
  async function trash(d, signal) {
    const cur = await get(d.channel, d.id, signal);
    if (!cur || cur.deleted) return true;
    await sign([["ar", "1"], ["d", cur.id], ["h", cur.channel], ["type", TYPE], ["title", cur.title], ["op", "delete"], ["prev", cur.revision]], "", signal);
    return true;
  }
  /** Wiederherstellen: neue Revision mit dem letzten Inhalt vor dem Löschen. */
  async function restore(d, signal) {
    const cur = await get(d.channel, d.id, signal);
    if (!cur) throw new Error("Foliensatz nicht gefunden.");
    if (!cur.deleted) return cur;
    const older = (await history(cur, signal)).find((h) => !h.deleted && h.event.content);
    if (!older) throw new Error("Keine frühere Fassung zum Wiederherstellen gefunden.");
    const deck = await decodeDeck(older.event.content);
    const event = await sign(envelope({ ...cur, creator: older.creator, via: older.via }, older.title, deck, "update"), await encodeDeck(deck), signal);
    return { ...deckOf(event), deck };
  }
  async function history(d, signal) {
    const events = await read([{ kinds: [KIND], "#h": [d.channel], "#d": [d.id], "#type": [TYPE], artifact: "history", limit: 50 }], signal);
    return events.map(deckOf).filter(Boolean).sort((a, b) => b.updatedAt - a.updatedAt);
  }
  async function revision(d, revisionId, signal) {
    const [e] = await read([{ kinds: [KIND], ids: [revisionId], "#h": [d.channel], limit: 1 }], signal);
    const r = deckOf(e);
    return r ? { ...r, deck: await decodeDeck(e.content) } : null;
  }

  // ---------- Teilen ----------
  async function sharing(d, signal) {
    const s = session();
    const events = await read([39000, 39002].map((kind) => ({ kinds: [kind], authors: [s.relayAuthor], "#d": [d.channel], limit: 1 })), signal);
    const state = rolesOf(events, d.channel, s.relayAuthor);
    if (!state.system || !state.labels.includes(deckLabel(d.id))) throw new Error("Dieser Speicher gehört nicht zu diesem Foliensatz.");
    const mine = state.roles[s.viewer];
    return { ...state, me: accessOf(mine), canShare: mine === "owner" || mine === "admin" };
  }
  /** access: "read" | "edit" | "admin" | "remove" */
  async function share(d, pubkey, access, signal, { expectedRole } = {}) {
    const s = session();
    if (!PUBKEY.test(pubkey ?? "")) throw new Error("Ungültiger Schlüssel.");
    const state = await sharing(d, signal);
    if (!state.canShare) throw new Error("Du darfst diesen Foliensatz nicht teilen.");
    if (pubkey === s.viewer || state.roles[pubkey] === "owner") throw new Error("Diese Freigabe kannst du nicht ändern.");
    const previous = state.roles[pubkey];
    if (expectedRole !== undefined && (expectedRole === "absent" || expectedRole === "none" ? !!previous : previous !== expectedRole))
      throw new Error("Die Freigabe dieser Person hat sich inzwischen geändert. Bitte neu laden.");
    const role = access === "remove" ? "remove" : ACCESS[access];
    if (!role) throw new Error("Unbekannte Freigabe: " + access);
    if (previous) {
      if (role !== previous) await s.memberAdministration.run(d.channel, { pubkey, expectedRole: previous, role });
    } else if (role !== "remove") {
      if (!s.outbox?.supports?.(9000)) throw new Error("Teilen ist auf dieser Verbindung nicht möglich.");
      const id = s.outbox.send({ kind: 9000, content: "", tags: [["h", d.channel], ["p", pubkey], ["role", role]] });
      await s.channelWrites?.delivered?.(id);
      await s.channels?.refreshRoster?.(d.channel, { signal: sig(signal), consistency: "strong" });
    }
    const after = await sharing(d, signal);
    const now = after.roles[pubkey];
    if (role === "remove" ? !!now : now !== role) throw new Error("Die Freigabe konnte nicht bestätigt werden. Bitte neu laden.");
    return after;
  }

  // ---------- Anwesenheit (siehe presence.js) ----------
  async function readPresence(d, signal) {
    return read([{ kinds: [KIND], "#h": [d.channel], "#type": [PRESENCE_TYPE], "#deck": [d.id], artifact: "current", limit: PAGE }], signal);
  }
  function presenceWriter(d) {
    const s = session();
    return createPresenceWriter({
      channel: d.channel, deckId: d.id, viewer: s.viewer,
      signWrite: (tags, content) => sign(tags, content),
      readHead: async (pd) => {
        const events = await read([{ kinds: [KIND], "#h": [d.channel], "#d": [pd], artifact: "head", limit: 2 }]);
        return events.filter((e) => e.pubkey === s.viewer).sort((a, b) => b.created_at - a.created_at)[0] ?? null;
      },
    });
  }

  // ---------- Besprechung (siehe discussion.js) ----------
  async function readDiscussion(d, signal) {
    return read([{ kinds: [9, 5], "#h": [d.channel], limit: 300 }], signal);
  }
  /** Schickt eine Nachricht in den Speicher-Kanal; liefert die Event-id. */
  async function sendDiscussion(d, { text, slide, agents, context } = {}) {
    const s = session();
    const event = discussionMessage({ channel: d.channel, text, slide, agents, context });
    if (!s.outbox?.supports?.(9)) throw new Error("Nachrichten sind auf dieser Verbindung nicht möglich.");
    const id = s.outbox.send(event);
    await s.channelWrites?.delivered?.(id);
    return id;
  }

  return { list, get, create, save, trash, restore, history, revision, sharing, share, storageChannels, readPresence, presenceWriter, readDiscussion, sendDiscussion };
}

// Drei-Wege-Zusammenführung auf Folienebene: base = Stand beim Öffnen, theirs = Relay, mine = meine Fassung.
export function mergeDecks(base, theirs, mine) {
  const key = (s) => JSON.stringify(s);
  const baseById = new Map((base?.slides ?? []).map((s) => [s.id, key(s)]));
  const mineById = new Map(mine.slides.map((s) => [s.id, s]));
  const out = [];
  for (const s of mine.slides) {
    const t = theirs.slides.find((x) => x.id === s.id);
    out.push(t && baseById.get(s.id) === key(s) && key(t) !== key(s) ? t : s);
  }
  theirs.slides.forEach((t, i) => {
    if (mineById.has(t.id) || baseById.has(t.id)) return;
    const prev = theirs.slides[i - 1]?.id;
    const at = prev ? out.findIndex((x) => x.id === prev) + 1 : 0;
    out.splice(at, 0, t);
  });
  return cleanDeck({ template: mine.template, slides: out });
}

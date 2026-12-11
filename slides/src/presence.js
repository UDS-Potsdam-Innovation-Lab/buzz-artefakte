// Zusammenarbeit im Foliensatz: wer ist gerade da, wer bearbeitet welche Folie (weiche Sperre).
// Plugins dürfen nur Artefakte (kind 45010) signieren, keine flüchtigen Ereignisse. Deshalb hat jede Person
// pro Foliensatz ein kleines Anwesenheits-Artefakt im Speicher-Kanal (type uds.slides.presence), das sie beim
// Öffnen, beim Folienwechsel und alle HEARTBEAT ms erneuert und beim Schließen auf "left" setzt.
// Wer länger als STALE nichts geschrieben hat, gilt als weg.

export const PRESENCE_TYPE = "uds.slides.presence";
export const HEARTBEAT = 75_000;
export const STALE = 200_000;
/** Nach so langer Pause ohne Änderung gilt man auf der Folie nicht mehr als „bearbeitet gerade“. */
export const EDIT_IDLE = 90_000;
const STATES = new Set(["view", "edit", "left"]);
const PUBKEY = /^[0-9a-f]{64}$/;
const tag = (e, n) => e?.tags?.find((t) => t[0] === n)?.[1];

/** NIP-AR-Standardableitung: UUIDv8 aus SHA-256("nip-ar-artifact\0" + h + "\0" + type + "\0" + key). */
export async function derivedId(h, type, key) {
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`nip-ar-artifact\0${h}\0${type}\0${key}`))).slice(0, 16);
  bytes[6] = (bytes[6] & 0x0f) | 0x80;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
/** Schlüssel innerhalb des Speicher-Kanals: Foliensatz + Person. */
export const presenceKey = (deckId, viewer) => `${deckId}:${viewer}`;

/** Liest ein Anwesenheits-Artefakt; null, wenn es nicht zum Foliensatz passt. */
export function presenceOf(event, deckId) {
  if (!event || event.kind !== 45010 || tag(event, "type") !== PRESENCE_TYPE || tag(event, "deck") !== deckId) return null;
  if (!PUBKEY.test(event.pubkey ?? "") || tag(event, "op") === "delete") return null;
  const state = tag(event, "state");
  return {
    pubkey: event.pubkey,
    slide: String(tag(event, "slide") ?? "").slice(0, 40),
    state: STATES.has(state) ? state : "view",
    at: (Number(event.created_at) || 0) * 1000,
    d: tag(event, "d"),
    revision: event.id,
  };
}

/** Fügt neue Ereignisse in die Tabelle pubkey → Anwesenheit ein (neueste gewinnt). */
export function mergePresence(table, events, deckId) {
  let next = table;
  for (const e of events ?? []) {
    const p = presenceOf(e, deckId);
    if (!p) continue;
    const old = next.get(p.pubkey);
    if (old && old.at > p.at) continue;
    if (next === table) next = new Map(table);
    next.set(p.pubkey, p);
  }
  return next;
}

/** Wer außer mir gerade da ist (nicht weg, nicht zu alt). */
export function activePeople(table, viewer, now = Date.now()) {
  const out = [];
  for (const p of table.values()) if (p.pubkey !== viewer && p.state !== "left" && now - p.at < STALE) out.push(p);
  return out.sort((a, b) => b.at - a.at);
}
/** Personen pro Folie (für die Folienleiste). */
export function peopleBySlide(table, viewer, now = Date.now()) {
  const by = new Map();
  for (const p of activePeople(table, viewer, now)) {
    if (!p.slide) continue;
    if (!by.has(p.slide)) by.set(p.slide, []);
    by.get(p.slide).push(p);
  }
  return by;
}
/** Weiche Sperre: wer bearbeitet diese Folie gerade (state edit, frisch)? */
export function editorsOf(table, viewer, slideId, now = Date.now()) {
  if (!slideId) return [];
  return activePeople(table, viewer, now).filter((p) => p.slide === slideId && p.state === "edit" && now - p.at < Math.min(STALE, EDIT_IDLE + HEARTBEAT));
}

/**
 * Schreibt die eigene Anwesenheit. signWrite(tags, content) signiert und veröffentlicht (Konflikt wirft),
 * readHead(d) liefert die aktuelle Revision (auch gelöscht) oder null. Schreibvorgänge laufen nacheinander;
 * während einer läuft, gewinnt nur der jeweils neueste Wunsch.
 */
export function createPresenceWriter({ channel, deckId, viewer, signWrite, readHead }) {
  let d, revision, chain = Promise.resolve(), wanted = null, running = false, last = "";
  const tagsFor = (op, prev, want) => [
    ["ar", "1"], ["d", d], ["h", channel], ["type", PRESENCE_TYPE], ["title", "Anwesenheit"], ["op", op],
    ...(prev ? [["prev", prev]] : []), ["deck", deckId], ["slide", want.slide || ""], ["state", want.state],
  ];
  async function write(want) {
    d ??= await derivedId(channel, PRESENCE_TYPE, presenceKey(deckId, viewer));
    let deleted = false;
    for (let attempt = 0; ; attempt++) {
      try {
        const op = deleted ? "restore" : revision ? "update" : "create";
        const e = await signWrite(tagsFor(op, revision, want), "");
        revision = e.id;
        return e;
      } catch (error) {
        if (!/conflict|prev|current revision|stale|outdated|duplicate|taken|exists|in use/i.test(String(error?.message ?? error)) || attempt === 2) throw error;
        const head = await readHead(d);
        revision = head?.id;
        deleted = !!head && tag(head, "op") === "delete";
      }
    }
  }
  return {
    /** Setzt den Wunschzustand; gleiche Wünsche ohne force schreiben nichts. */
    set(slide, state, { force = false } = {}) {
      const key = `${slide}|${state}`;
      if (!force && key === last && !running) return chain;
      last = key;
      wanted = { slide, state };
      if (running) return chain;
      running = true;
      chain = (async () => {
        try {
          while (wanted) { const w = wanted; wanted = null; await write(w); }
        } finally { running = false; }
      })();
      return chain;
    },
    get pending() { return running; },
  };
}

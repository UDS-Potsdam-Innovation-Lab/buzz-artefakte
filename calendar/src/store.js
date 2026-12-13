// Kalender als NIP-AR-Kanal-Artefakte (kind 45010), Felder nach NIP-52.
//
// Der Buzz-Relay nimmt die NIP-52-Kinds (31922–31925) nicht an
// (crates/buzz-relay/src/handlers/ingest.rs: „restricted: unknown event kind“).
// Deshalb liegen Termine als Artefakte im Kanal (Zugriff = Kanal), mit denselben
// Tags wie NIP-52, damit sie sich später 1:1 in echte 31922/31923-Events umsetzen lassen.
//
// Termin (type uds.calendar.event):
//   d (UUID), h (Kanal), title, op, prev, nip52 ("31923" mit Uhrzeit | "31922" ganztägig),
//   start, end (Unix-Sekunden bzw. YYYY-MM-DD, Ende bei ganztägig exklusiv wie NIP-52),
//   start_tzid, end_tzid (IANA), summary, location (mehrfach), participant (Pubkey, statt NIP-52 „p“,
//   damit der Relay keine Erwähnungen daraus macht), t (Schlagwort), r (Link), creator, via.
//   Inhalt: {"version":1,"description":"…"} (NIP-52: content = Beschreibung).
//   Unbekannte Tags und Inhaltsfelder bleiben beim Bearbeiten erhalten (NIP-AR „Client behavior“).
//   Absagen = NIP-AR-Löschung (op delete).
// Zusage (type uds.calendar.rsvp), eine pro Person und Termin, d deterministisch nach NIP-AR
//   aus key "<termin-d>:<pubkey>": event (Termin-d), status (accepted|declined|tentative), fb (free|busy).

export const KIND = 45010;
export const TYPE = "uds.calendar.event";
export const RSVP_TYPE = "uds.calendar.rsvp";
export const RSVP = ["accepted", "tentative", "declined"];
export const RSVP_LABEL = { accepted: "Zusage", tentative: "Vielleicht", declined: "Absage" };
const MAX_TITLE = 200;
const MAX_CONTENT = 56_000;
const H_BATCH = 50;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const HEX64 = /^[0-9a-f]{64}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

const tag = (e, n) => e?.tags?.find((t) => t[0] === n)?.[1];
const tags = (e, n) => (e?.tags ?? []).filter((t) => t[0] === n).map((t) => t[1]);
const KNOWN = new Set(["ar", "d", "h", "type", "title", "op", "prev", "auth", "nip52", "start", "end", "start_tzid", "end_tzid",
  "summary", "location", "participant", "t", "r", "creator", "via"]);
export const shortId = (id) => String(id ?? "").replace(/-/g, "").slice(0, 6);

export function findEvent(list, ref) {
  const q = String(ref ?? "").trim().toLowerCase().replace(/^#/, "").replace(/-/g, "");
  if (!/^[0-9a-f]{4,32}$/.test(q)) return { error: "Termin-ID ungültig: " + ref };
  const hits = list.filter((t) => t.id.replace(/-/g, "").startsWith(q));
  if (hits.length > 1) return { error: `ID „${ref}“ ist mehrdeutig: ` + hits.map((t) => t.id).join(", ") };
  return { event: hits[0] ?? null };
}

// ---------- Zeit ----------
export const localZone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Berlin"; } catch { return "Europe/Berlin"; } };
export const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const dayDate = (key) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d); };
export const addDays = (key, n) => { const d = dayDate(key); d.setDate(d.getDate() + n); return dayKey(d); };
// Beginn und Ende als Date (lokal); ganztägig: Mitternacht, Ende exklusiv.
export function span(ev) {
  if (ev.allDay) {
    const s = dayDate(ev.start);
    const e = ev.end && ev.end > ev.start ? dayDate(ev.end) : dayDate(addDays(ev.start, 1));
    return { start: s, end: e };
  }
  const s = new Date(ev.start * 1000);
  const e = ev.end && ev.end > ev.start ? new Date(ev.end * 1000) : new Date((ev.start + 3600) * 1000);
  return { start: s, end: e };
}
// Berührt der Termin den Tag (YYYY-MM-DD, lokal)?
export function onDay(ev, key) {
  const { start, end } = span(ev);
  const d0 = dayDate(key), d1 = dayDate(addDays(key, 1));
  return start < d1 && (end > d0 || (+end === +start && start >= d0));
}

export function eventOf(event) {
  if (!event || event.kind !== KIND || tag(event, "type") !== TYPE) return null;
  if (tag(event, "op") === "delete") return null;
  const id = tag(event, "d"), channel = tag(event, "h");
  if (!UUID.test(id ?? "") || !UUID.test(channel ?? "")) return null;
  let content = {};
  try { const c = JSON.parse(event.content || "{}"); if (c && typeof c === "object" && !Array.isArray(c)) content = c; } catch { content = { description: String(event.content ?? "") }; }
  const allDay = tag(event, "nip52") === "31922";
  const rawStart = tag(event, "start"), rawEnd = tag(event, "end");
  let start, end;
  if (allDay) {
    if (!DAY.test(rawStart ?? "")) return null;
    start = rawStart; end = DAY.test(rawEnd ?? "") && rawEnd > rawStart ? rawEnd : undefined;
  } else {
    start = Number(rawStart); end = rawEnd != null ? Number(rawEnd) : undefined;
    if (!Number.isSafeInteger(start) || start <= 0) return null;
    if (!Number.isSafeInteger(end) || end < start) end = undefined;
  }
  const creator = tag(event, "creator"), via = tag(event, "via");
  const { version: _v, description: _d, ...extraContent } = content;
  return {
    id, channel, allDay, start, end,
    title: (tag(event, "title") ?? "").slice(0, MAX_TITLE),
    tz: tag(event, "start_tzid") || undefined,
    summary: tag(event, "summary") ?? "",
    description: typeof content.description === "string" ? content.description : "",
    locations: tags(event, "location").filter(Boolean),
    participants: [...new Set(tags(event, "participant").filter((p) => HEX64.test(p ?? "")))],
    hashtags: tags(event, "t").filter(Boolean),
    links: tags(event, "r").filter((u) => /^https?:\/\//.test(u ?? "")),
    creator: HEX64.test(creator ?? "") ? creator : undefined,
    via: HEX64.test(via ?? "") ? via : undefined,
    shortId: shortId(id),
    extraTags: (event.tags ?? []).filter((t) => !KNOWN.has(t[0])),
    extraContent,
    revision: event.id, editor: event.pubkey, updatedAt: event.created_at,
  };
}

export function rsvpOf(event) {
  if (!event || event.kind !== KIND || tag(event, "type") !== RSVP_TYPE || tag(event, "op") === "delete") return null;
  const ev = tag(event, "event"), status = tag(event, "status"), channel = tag(event, "h");
  if (!UUID.test(ev ?? "") || !RSVP.includes(status)) return null;
  return { id: tag(event, "d"), event: ev, channel, status, fb: tag(event, "fb") === "free" ? "free" : "busy", pubkey: event.pubkey, revision: event.id, updatedAt: event.created_at };
}

function newestBy(events, parse) {
  const byD = new Map();
  for (const e of events) {
    const t = parse(e);
    if (t && (!byD.has(t.id) || byD.get(t.id).updatedAt <= t.updatedAt)) byD.set(t.id, t);
  }
  return [...byD.values()];
}
const sortEvents = (list) => list.sort((a, b) => +span(a).start - +span(b).start || a.title.localeCompare(b.title, "de"));

function checked(f) {
  const title = String(f.title ?? "").trim().replace(/\s+/g, " ");
  if (!title) throw new Error("Der Termin braucht einen Titel.");
  if (title.length > MAX_TITLE) throw new Error(`Titel höchstens ${MAX_TITLE} Zeichen.`);
  const allDay = Boolean(f.allDay);
  let start = f.start, end = f.end ?? undefined;
  if (allDay) {
    if (!DAY.test(String(start))) throw new Error("Ganztägig: Beginn als YYYY-MM-DD.");
    if (end != null && end !== "" && !DAY.test(String(end))) throw new Error("Ganztägig: Ende als YYYY-MM-DD.");
    if (!end || end <= start) end = undefined;
  } else {
    start = Number(start); end = end == null || end === "" ? undefined : Number(end);
    if (!Number.isSafeInteger(start) || start <= 0) throw new Error("Beginn fehlt oder ist ungültig.");
    if (end !== undefined && (!Number.isSafeInteger(end) || end < start)) throw new Error("Das Ende liegt vor dem Beginn.");
  }
  const participants = [...new Set(f.participants ?? [])];
  if (!participants.every((p) => HEX64.test(p))) throw new Error("Teilnehmende als Pubkeys (hex) angeben.");
  const clean = (a) => [...new Set((a ?? []).map((x) => String(x).trim()).filter(Boolean))];
  return {
    title, allDay, start, end, tz: f.tz || localZone(), summary: String(f.summary ?? "").trim(),
    description: String(f.description ?? ""), locations: clean(f.locations).slice(0, 5), participants: participants.slice(0, 100),
    hashtags: clean(f.hashtags).map((t) => t.replace(/^#/, "").toLowerCase()).slice(0, 20), links: clean(f.links).filter((u) => /^https?:\/\//.test(u)).slice(0, 10),
  };
}

const isConflict = (e) => /conflict|prev|current revision|stale|outdated/i.test(String(e?.message ?? e));

// NIP-AR: d = UUIDv8(erste 16 Byte von SHA-256("nip-ar-artifact\0" + h + "\0" + type + "\0" + key)).
export async function derivedId(h, type, key) {
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`nip-ar-artifact\0${h}\0${type}\0${key}`))).slice(0, 16);
  bytes[6] = (bytes[6] & 0x0f) | 0x80; // Version 8
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // Variante RFC 9562
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function createStore(getSession) {
  const session = () => {
    const s = getSession();
    if (!s?.snapshotRead) throw new Error("Nicht mit der Community verbunden.");
    return s;
  };
  const read = (filters, signal) => session().snapshotRead(filters, signal ? { signal } : {});
  const writer = () => {
    const w = session().configArtifactWriter;
    if (!w) throw new Error("Speichern von Artefakten ist auf dieser Verbindung nicht möglich.");
    return w;
  };
  async function sign(tagsList, content, signal) {
    const w = writer();
    const ac = signal ?? AbortSignal.timeout(20_000);
    const event = await w.sign({ kind: KIND, created_at: Math.floor(Date.now() / 1000), content, tags: tagsList }, ac);
    const out = await w.publish(event, ac);
    // Agent-Sitzungen signieren erst beim Veröffentlichen und geben das signierte Event zurück.
    return out && typeof out === "object" && out.id ? out : event;
  }

  async function publish(fields, target, signal) {
    const s = session();
    const f = checked(fields);
    const base = target.base;
    const creator = base ? base.creator : s.viewer;
    const via = base ? base.via : target.via;
    const id = base?.id ?? target.id;
    const content = JSON.stringify({ ...(base?.extraContent ?? {}), version: 1, description: f.description });
    if (content.length > MAX_CONTENT) throw new Error("Beschreibung zu lang zum Speichern.");
    const event = await sign([
      ["ar", "1"], ["d", id], ["h", base?.channel ?? target.channel], ["type", TYPE],
      ["title", f.title], ["op", base ? "update" : "create"],
      ...(base ? [["prev", base.revision]] : []),
      ["nip52", f.allDay ? "31922" : "31923"],
      ["start", String(f.start)], ...(f.end !== undefined ? [["end", String(f.end)]] : []),
      ...(f.allDay ? [] : [["start_tzid", f.tz], ["end_tzid", f.tz]]),
      ...(f.summary ? [["summary", f.summary.slice(0, 500)]] : []),
      ...f.locations.map((l) => ["location", l]),
      ...f.participants.map((p) => ["participant", p]),
      ...f.hashtags.map((t) => ["t", t]),
      ...f.links.map((u) => ["r", u]),
      ...(creator ? [["creator", creator]] : []),
      ...(via ? [["via", via]] : []),
      ...(base?.extraTags ?? []),
    ], content, signal);
    return eventOf(event);
  }

  const query = (type, channels, extra = {}) => [{ kinds: [KIND], "#h": channels, "#type": [type], artifact: "current", limit: 500, ...extra }];
  async function readMany(type, channels, signal) {
    const ids = [...new Set(channels)].filter((c) => UUID.test(c));
    if (!ids.length) return [];
    if (ids.length === 1) return read(query(type, ids), signal);
    const groups = [];
    for (let i = 0; i < ids.length; i += H_BATCH) groups.push(ids.slice(i, i + H_BATCH));
    const parts = await Promise.all(groups.map(async (g) => {
      try { return await read(query(type, g), signal); } catch (error) {
        if (signal?.aborted) throw error;
        const one = await Promise.allSettled(g.map((c) => read(query(type, [c]), signal)));
        if (one.every((r) => r.status === "rejected")) throw one[0].reason;
        return one.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
      }
    }));
    return parts.flat();
  }

  async function list(channels, signal) {
    return sortEvents(newestBy(await readMany(TYPE, channels, signal), eventOf));
  }
  async function rsvps(channels, signal) {
    return newestBy(await readMany(RSVP_TYPE, channels, signal), rsvpOf);
  }
  async function get(channel, id, signal) {
    return newestBy(await read([{ kinds: [KIND], "#h": [channel], "#d": [id], "#type": [TYPE], artifact: "current", limit: 2 }], signal), eventOf)[0] ?? null;
  }
  async function rsvpsFor(channel, eventId, signal) {
    return newestBy(await read(query(RSVP_TYPE, [channel], { "#event": [eventId] }), signal), rsvpOf).filter((r) => r.event === eventId);
  }
  async function create(channel, fields, signal, via) {
    if (!UUID.test(channel)) throw new Error("Ungültige Kanal-ID.");
    return publish(fields, { id: crypto.randomUUID(), channel, via }, signal);
  }
  async function update(ev, patch, signal) {
    let base = ev;
    for (let attempt = 0; ; attempt++) {
      try { return await publish({ ...base, ...patch }, { base }, signal); } catch (error) {
        if (!isConflict(error) || attempt === 2) throw error;
        const current = await get(base.channel, base.id, signal);
        if (!current) throw new Error("Der Termin wurde inzwischen abgesagt.");
        base = current;
      }
    }
  }
  // Absagen: NIP-AR-Löschung; nur Hüll-Tags, leerer Inhalt.
  async function remove(ev, signal) {
    let base = ev;
    for (let attempt = 0; ; attempt++) {
      try {
        await sign([["ar", "1"], ["d", base.id], ["h", base.channel], ["type", TYPE], ["op", "delete"], ["prev", base.revision]], "", signal);
        return true;
      } catch (error) {
        if (!isConflict(error) || attempt === 2) throw error;
        base = await get(base.channel, base.id, signal);
        if (!base) return true;
      }
    }
  }
  // Eigene Zusage setzen (anlegen, ändern oder nach Löschung wiederherstellen).
  async function rsvp(ev, status, signal, fb) {
    if (!RSVP.includes(status)) throw new Error("Status: accepted, tentative oder declined.");
    const me = session().viewer;
    if (!me) throw new Error("Nicht angemeldet.");
    const d = await derivedId(ev.channel, RSVP_TYPE, `${ev.id}:${me}`);
    const body = (op, prev) => [["ar", "1"], ["d", d], ["h", ev.channel], ["type", RSVP_TYPE], ["title", `${RSVP_LABEL[status]}: ${ev.title}`.slice(0, 200)],
      ["op", op], ...(prev ? [["prev", prev]] : []), ["event", ev.id], ["status", status], ["fb", fb ?? (status === "declined" ? "free" : "busy")]];
    const content = JSON.stringify({ version: 1 });
    try { return rsvpOf(await sign(body("create"), content, signal)); } catch (error) {
      if (!/conflict|exists|in use|taken|duplicate/i.test(String(error?.message ?? error))) throw error;
    }
    for (let attempt = 0; attempt < 3; attempt++) {
      const heads = await read([{ kinds: [KIND], "#h": [ev.channel], "#d": [d], artifact: "head", limit: 1 }], signal).catch(() => []);
      const head = heads.sort((a, b) => b.created_at - a.created_at)[0];
      if (!head) break;
      const deleted = tag(head, "op") === "delete";
      try { return rsvpOf(await sign(body(deleted ? "restore" : "update", head.id), content, signal)); } catch (error) {
        if (!isConflict(error)) throw error;
      }
    }
    throw new Error("Zusage konnte nicht gespeichert werden (Konflikt).");
  }
  return { list, rsvps, rsvpsFor, get, create, update, remove, rsvp };
}

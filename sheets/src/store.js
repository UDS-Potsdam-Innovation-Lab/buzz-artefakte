// Tabellen als NIP-AR-Kanal-Artefakte (kind 45010, type uds.sheet).
// Inhalt: {"v":1,"enc":"deflate-b64","data":"…"} mit dem Arbeitsbuch
// {sheets:[{name, cells:{"A1":"Wert oder =Formel"}, styles:{"A1":"css"}, widths:{"0":120}}]}.
// Zellen-Adressen wie in Tabellenkalkulationen (A1), angelehnt an nips#1189.

export const KIND = 45010;
export const TYPE = "uds.sheet";
const MAX_CONTENT = 56_000; // Rahmen der Buzz-App: 65536 Byte pro Event

const tag = (event, name) => event?.tags?.find((t) => t[0] === name)?.[1];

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

export const emptyBook = () => ({ sheets: [{ name: "Tabelle1", cells: {}, styles: {}, widths: {} }] });

export async function encodeBook(book) {
  const packed = await pipe(new TextEncoder().encode(JSON.stringify(book)), new CompressionStream("deflate-raw"));
  const content = JSON.stringify({ v: 1, enc: "deflate-b64", data: b64(packed) });
  if (content.length > MAX_CONTENT)
    throw new Error(`Tabelle zu groß zum Speichern (${Math.round(content.length / 1024)} KB, max. ${Math.round(MAX_CONTENT / 1024)} KB).`);
  return content;
}
export async function decodeBook(content) {
  if (!content) return emptyBook();
  const wrap = JSON.parse(content);
  if (wrap.enc === "deflate-b64")
    return JSON.parse(new TextDecoder().decode(await pipe(unb64(wrap.data), new DecompressionStream("deflate-raw"))));
  return wrap.book ?? emptyBook();
}

// Adressen: A1 <-> [Spalte, Zeile] (0-basiert)
export function colName(c) {
  let s = "";
  for (c += 1; c > 0; c = Math.floor((c - 1) / 26)) s = String.fromCharCode(65 + ((c - 1) % 26)) + s;
  return s;
}
export function parseRef(ref) {
  const m = /^([A-Z]+)(\d+)$/.exec(String(ref).toUpperCase().trim());
  if (!m) return null;
  let c = 0;
  for (const ch of m[1]) c = c * 26 + (ch.charCodeAt(0) - 64);
  return [c - 1, Number(m[2]) - 1];
}
export const ref = (c, r) => colName(c) + (r + 1);

export function sheetOf(event) {
  if (!event || event.kind !== KIND || tag(event, "type") !== TYPE) return null;
  if (tag(event, "op") === "delete") return null;
  return { id: tag(event, "d"), channel: tag(event, "h"), title: tag(event, "title") || "Tabelle", revision: event.id, author: event.pubkey, updatedAt: event.created_at, event };
}
function newestPerD(events) {
  const byD = new Map();
  for (const e of events) {
    const b = sheetOf(e);
    if (b && (!byD.has(b.id) || byD.get(b.id).updatedAt < b.updatedAt)) byD.set(b.id, b);
  }
  return [...byD.values()].sort((a, b) => b.updatedAt - a.updatedAt);
}

// Zusammenführen bei gleichzeitiger Bearbeitung: Basis ist der neueste Stand
// des Relays, darauf kommen nur die Zellen, die ich selbst geändert habe.
export function applyEdits(book, edits) {
  const out = structuredClone(book);
  for (const e of edits) {
    let sh = out.sheets.find((s) => s.name === e.sheet);
    if (!sh) { sh = { name: e.sheet, cells: {}, styles: {}, widths: {} }; out.sheets.push(sh); }
    const field = e.kind === "style" ? "styles" : e.kind === "width" ? "widths" : "cells";
    sh[field] ??= {};
    if (e.value === "" || e.value == null) delete sh[field][e.key];
    else sh[field][e.key] = e.value;
  }
  return out;
}

export function createStore(getSession) {
  const session = () => {
    const s = getSession();
    if (!s?.snapshotRead) throw new Error("Nicht mit der Community verbunden.");
    return s;
  };
  const read = (filters, signal) => session().snapshotRead(filters, signal ? { signal } : {});
  async function publish(template, signal) {
    const writer = session().configArtifactWriter;
    if (!writer) throw new Error("Speichern von Artefakten ist auf dieser Verbindung nicht möglich.");
    const ac = signal ?? new AbortController().signal;
    const event = await writer.sign({ ...template, created_at: Math.floor(Date.now() / 1000) }, ac);
    await writer.publish(event, ac);
    return event;
  }
  async function list(channels, signal) {
    if (!channels.length) return [];
    return newestPerD(await read([{ kinds: [KIND], "#h": channels, "#type": [TYPE], artifact: "current", limit: 200 }], signal));
  }
  async function get(channel, id, signal) {
    const s = newestPerD(await read([{ kinds: [KIND], "#h": [channel], "#d": [id], artifact: "current", limit: 2 }], signal))[0];
    return s ? { ...s, book: await decodeBook(s.event.content) } : null;
  }
  async function create(channel, title, book, signal) {
    const event = await publish({
      kind: KIND,
      tags: [["ar", "1"], ["d", crypto.randomUUID()], ["h", channel], ["type", TYPE], ["title", title], ["op", "create"]],
      content: await encodeBook(book ?? emptyBook()),
    }, signal);
    return sheetOf(event);
  }
  // Speichert book; bei Konflikt: neuesten Stand holen, eigene edits anwenden, erneut.
  async function save(sheet, book, edits, signal, title) {
    let base = sheet;
    let next = book;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const event = await publish({
          kind: KIND,
          tags: [["ar", "1"], ["d", base.id], ["h", base.channel], ["type", TYPE], ["title", title ?? base.title], ["op", "update"], ["prev", base.revision]],
          content: await encodeBook(next),
        }, signal);
        return { sheet: sheetOf(event), book: next, merged: next !== book };
      } catch (error) {
        const msg = String(error?.message ?? error);
        if (!/conflict|prev|current revision|stale/i.test(msg) || attempt === 2) throw error;
        const current = await get(base.channel, base.id, signal);
        if (!current) throw error;
        base = current;
        next = applyEdits(current.book, edits ?? []);
      }
    }
    throw new Error("Speichern fehlgeschlagen");
  }
  return { list, get, create, save };
}

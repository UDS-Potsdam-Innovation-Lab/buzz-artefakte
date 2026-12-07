// Whiteboards als NIP-AR-Kanal-Artefakte (kind 45010, type uds.whiteboard).
// Inhalt: {"v":1,"enc":"deflate-b64","data":"…"} mit der Szene
// {elements, appState:{viewBackgroundColor}} deflate-komprimiert.

export const KIND = 45010;
export const TYPE = "uds.whiteboard";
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
  const res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
  return new Uint8Array(await res.arrayBuffer());
}

export async function encodeScene(scene) {
  const json = new TextEncoder().encode(JSON.stringify(scene));
  const packed = await pipe(json, new CompressionStream("deflate-raw"));
  const content = JSON.stringify({ v: 1, enc: "deflate-b64", data: b64(packed) });
  if (content.length > MAX_CONTENT)
    throw new Error(`Whiteboard zu groß zum Speichern (${Math.round(content.length / 1024)} KB, max. ${Math.round(MAX_CONTENT / 1024)} KB).`);
  return content;
}

export async function decodeScene(content) {
  if (!content) return { elements: [], appState: {} };
  const wrap = JSON.parse(content);
  if (wrap.enc === "deflate-b64") {
    const json = await pipe(unb64(wrap.data), new DecompressionStream("deflate-raw"));
    return JSON.parse(new TextDecoder().decode(json));
  }
  return wrap.scene ?? { elements: [], appState: {} };
}

// Board aus einem Event.
export function boardOf(event) {
  if (!event || event.kind !== KIND || tag(event, "type") !== TYPE) return null;
  const op = tag(event, "op");
  if (op === "delete") return null;
  return {
    id: tag(event, "d"),
    channel: tag(event, "h"),
    title: tag(event, "title") || "Whiteboard",
    revision: event.id,
    author: event.pubkey,
    updatedAt: event.created_at,
    event,
  };
}

function newestPerD(events) {
  const byD = new Map();
  for (const e of events) {
    const b = boardOf(e);
    if (!b) continue;
    const old = byD.get(b.id);
    if (!old || old.updatedAt < b.updatedAt) byD.set(b.id, b);
  }
  return [...byD.values()].sort((a, b) => b.updatedAt - a.updatedAt);
}

export function createStore(getSession) {
  const session = () => {
    const s = getSession();
    if (!s?.snapshotRead) throw new Error("Nicht mit der Community verbunden.");
    return s;
  };

  async function read(filters, signal) {
    return session().snapshotRead(filters, signal ? { signal } : {});
  }

  async function publish(template, signal) {
    const writer = session().configArtifactWriter;
    if (!writer) throw new Error("Speichern von Artefakten ist auf dieser Verbindung nicht möglich.");
    const ac = signal ?? new AbortController().signal;
    const event = await writer.sign({ ...template, created_at: Math.floor(Date.now() / 1000) }, ac);
    await writer.publish(event, ac);
    return event;
  }

  // Kanäle, in denen ich Mitglied bin (relay-signierte Mitgliederlisten).
  async function myChannels(signal) {
    const s = session();
    if (!s.viewer || !s.relayAuthor) return [];
    const members = await read([{ kinds: [39002], authors: [s.relayAuthor], "#p": [s.viewer], limit: 500 }], signal);
    const ids = [...new Set(members.map((e) => tag(e, "d")).filter(Boolean))];
    if (!ids.length) return [];
    const meta = await read([{ kinds: [39000], authors: [s.relayAuthor], "#d": ids, limit: ids.length * 4 }], signal);
    // Pro Kanal nur die neueste Metadaten-Version (Relay liefert ggf. mehrere).
    const newest = new Map();
    for (const e of meta) {
      const d = tag(e, "d");
      if (d && (!newest.has(d) || newest.get(d).created_at < e.created_at)) newest.set(d, e);
    }
    return [...newest.values()]
      .map((e) => ({ id: tag(e, "d"), name: tag(e, "name") || "(ohne Namen)", hidden: e.tags.some((t) => t[0] === "hidden"), type: tag(e, "t") }))
      .filter((c) => c.id)
      .sort((a, b) => a.name.localeCompare(b.name, "de"));
  }

  async function list(channels, signal) {
    if (!channels.length) return [];
    const events = await read([{ kinds: [KIND], "#h": channels, "#type": [TYPE], artifact: "current", limit: 200 }], signal);
    return newestPerD(events);
  }

  async function get(channel, id, signal) {
    const events = await read([{ kinds: [KIND], "#h": [channel], "#d": [id], artifact: "current", limit: 2 }], signal);
    const board = newestPerD(events)[0];
    if (!board) return null;
    return { ...board, scene: await decodeScene(board.event.content) };
  }

  async function create(channel, title, scene, signal) {
    const id = crypto.randomUUID();
    const event = await publish({
      kind: KIND,
      tags: [["ar", "1"], ["d", id], ["h", channel], ["type", TYPE], ["title", title], ["op", "create"]],
      content: await encodeScene(scene ?? { elements: [], appState: {} }),
    }, signal);
    return boardOf(event);
  }

  // Speichert eine neue Revision; bei Konflikt mergen und erneut versuchen.
  async function save(board, scene, signal, title) {
    let base = board;
    let next = scene;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const event = await publish({
          kind: KIND,
          tags: [["ar", "1"], ["d", base.id], ["h", base.channel], ["type", TYPE], ["title", title ?? base.title], ["op", "update"], ["prev", base.revision]],
          content: await encodeScene(next),
        }, signal);
        return { board: boardOf(event), scene: next, merged: next !== scene };
      } catch (error) {
        const msg = String(error?.message ?? error);
        if (!/conflict|prev|current revision|stale/i.test(msg) || attempt === 2) throw error;
        const current = await get(base.channel, base.id, signal);
        if (!current) throw error;
        base = current;
        next = mergeScenes(current.scene, next);
      }
    }
    throw new Error("Speichern fehlgeschlagen");
  }

  return { list, get, create, save, myChannels };
}

// Excalidraw-Elemente zusammenführen: pro id gewinnt die höhere version.
export function mergeScenes(a, b) {
  const byId = new Map();
  for (const el of [...(a?.elements ?? []), ...(b?.elements ?? [])]) {
    const old = byId.get(el.id);
    if (!old || el.version > old.version || (el.version === old.version && el.versionNonce < old.versionNonce)) byId.set(el.id, el);
  }
  return { elements: [...byId.values()], appState: { ...(a?.appState ?? {}), ...(b?.appState ?? {}) }, files: { ...(a?.files ?? {}), ...(b?.files ?? {}) } };
}

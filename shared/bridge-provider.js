// Yjs-Provider über die CollabHub-Brücke (host.spawn statt WebSocket). Spricht dasselbe Protokoll
// wie y-websocket (0 = Sync, 1 = Awareness), damit der CollabHub-Editor unverändert läuft.
import * as Y from "yjs";
import * as syncProtocol from "y-protocols/sync";
import * as awarenessProtocol from "y-protocols/awareness";
import * as encoding from "lib0/encoding";
import * as decoding from "lib0/decoding";

const MSG_SYNC = 0, MSG_AWARENESS = 1;

export function bridgeConnect(hub, signer, docId, me, onStatus) {
  const ydoc = new Y.Doc();
  const awareness = new awarenessProtocol.Awareness(ydoc);
  awareness.setLocalStateField("user", { name: me.name, color: me.color, colorLight: me.color + "33", kind: "human", id: me.id });
  const listeners = new Map();
  const provider = {
    synced: false, awareness,
    on(ev, f) { (listeners.get(ev) ?? listeners.set(ev, new Set()).get(ev)).add(f); },
    off(ev, f) { listeners.get(ev)?.delete(f); },
    emit(ev, ...a) { for (const f of listeners.get(ev) ?? []) f(...a); },
    destroy() {},
  };
  let link = null, closed = false, dead = false;
  const queue = [];
  const send = (u8) => { if (dead) return; if (link) link.send(u8); else queue.push(u8); };
  const onUpdate = (u, origin) => {
    if (origin === provider) return;
    const e = encoding.createEncoder(); encoding.writeVarUint(e, MSG_SYNC); syncProtocol.writeUpdate(e, u); send(encoding.toUint8Array(e));
  };
  const onAwareness = ({ added, updated, removed }, origin) => {
    if (origin === provider) return;
    const e = encoding.createEncoder(); encoding.writeVarUint(e, MSG_AWARENESS);
    encoding.writeVarUint8Array(e, awarenessProtocol.encodeAwarenessUpdate(awareness, [...added, ...updated, ...removed]));
    send(encoding.toUint8Array(e));
  };
  ydoc.on("update", onUpdate);
  awareness.on("update", onAwareness);
  function onFrame(u8) {
    const dec = decoding.createDecoder(u8);
    const type = decoding.readVarUint(dec);
    if (type === MSG_SYNC) {
      const e = encoding.createEncoder(); encoding.writeVarUint(e, MSG_SYNC);
      const step = syncProtocol.readSyncMessage(dec, e, ydoc, provider);
      if (encoding.length(e) > 1) send(encoding.toUint8Array(e));
      if (step === syncProtocol.messageYjsSyncStep2 && !provider.synced) { provider.synced = true; provider.emit("sync", true); onStatus?.("synced"); }
    } else if (type === MSG_AWARENESS) {
      awarenessProtocol.applyAwarenessUpdate(awareness, decoding.readVarUint8Array(dec), provider);
    }
  }
  // Bricht die Verbindung ab (z. B. Neustart des Servers), verbindet sich das Plugin neu; der Abgleich holt beide Seiten nach.
  // Nicht neu verbinden: 4000 (Node fehlt) und alles, womit der Server die Verbindung bewusst beendet (44xx).
  let versuch = 0, zeit = null;
  const connect = () => {
    let vorbei = false;
    dead = false; link = null;
    const ende = (why) => {
      if (vorbei) return;
      vorbei = dead = true; queue.length = 0;
      if (closed) return;
      const [, code, reason] = /^(\d{4})\s?(.*)$/s.exec(why ?? "") ?? [];
      const endgueltig = /^4(000|4\d\d)$/.test(code ?? "");
      onStatus?.("closed", endgueltig ? why : "verbindet neu …");
      // wie y-websocket: Arten hören auf Codes wie 4409 (Änderung abgelehnt)
      provider.emit("connection-close", { code: Number(code) || 1006, reason: reason ?? "" });
      if (!endgueltig && !closed) zeit = setTimeout(() => { hub.me(signer).catch(() => {}).then(() => { if (!closed) connect(); }); }, Math.min(30_000, 1000 * 2 ** versuch++));
    };
    return hub.live(signer, docId, {
      onFrame(u8) { if (!vorbei) { versuch = 0; onFrame(u8); } },
      onState(state, why) {
        if (state !== "open") return ende(why);
        const e = encoding.createEncoder(); encoding.writeVarUint(e, MSG_SYNC); syncProtocol.writeSyncStep1(e, ydoc); send(encoding.toUint8Array(e));
        onAwareness({ added: [ydoc.clientID], updated: [], removed: [] });
        onStatus?.(provider.synced ? "synced" : "open");
      },
    }).then((l) => { if (vorbei) return l; link = l; for (const u8 of queue.splice(0)) l.send(u8); if (closed) l.close(); return l; }, (e) => { ende(e?.message); });
  };
  const ready = connect();
  provider.destroy = () => {
    closed = true; clearTimeout(zeit);
    awarenessProtocol.removeAwarenessStates(awareness, [ydoc.clientID], "local");
    ydoc.off("update", onUpdate); awareness.off("update", onAwareness);
    if (!dead) link?.close();
    dead = true;
  };
  return { ydoc, awareness, provider, ready };
}

// UDS Ungelesen: Werkzeug unread_summary für die eigenen Agenten.
// Liest den Ungelesen-Stand der Besitzer:in (wie „Aktivität“ in Buzz: Erwähnungen, Direktnachrichten,
// Antworten in gefolgten Threads). Gibt bewusst KEINE Nachrichtentexte heraus, nur wer, wo, wann, wie viele
// und einen Link – damit eine Benachrichtigung (z. B. Mail) nichts Vertrauliches weiterträgt.
import { summarize } from "./summary.js";

export const inject = ["agents", "relay"];

export function apply(ctx) {
  const session = () => ctx.relay.snapshot()?.session;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function inbox() {
    const s = session();
    const u = s?.unread;
    if (!u?.inbox) throw new Error("Diese Buzz-Version gibt den Ungelesen-Stand nicht an Plugins weiter (ab 1.0.17).");
    try { await Promise.race([u.ensure?.(), wait(8000)]); } catch { /* inbox meldet den Fehler selbst */ }
    let snap = u.inbox();
    for (let i = 0; i < 80 && snap.status !== "ready" && snap.status !== "error"; i++) { await wait(100); snap = u.inbox(); }
    if (snap.status === "error") throw new Error("Ungelesen-Stand nicht lesbar: " + (snap.error || "unbekannter Fehler"));
    return { s, snap, sync: u.sync?.() };
  }

  async function lookup(s, items) {
    const q = s.channels;
    q?.ensureList?.();
    let list = q?.list?.();
    for (let i = 0; i < 30 && list && list.status !== "ready" && list.status !== "error"; i++) { await wait(100); list = q.list(); }
    const chans = new Map((list?.channels ?? []).map((c) => [c.id, c]));
    const people = new Set(items.map((i) => i.authorId));
    for (const i of items) for (const p of chans.get(i.channelId)?.participants ?? []) people.add(p);
    try { await s.profiles?.ensure?.([...people]); } catch { /* Namen optional */ }
    const profiles = s.profiles?.snapshot?.() ?? new Map();
    return { chans, profiles };
  }

  ctx.agents.addInstructions({
    id: "usage",
    text: "Ungelesen: unread_summary zeigt, was deine Besitzer:in in Buzz noch nicht gelesen hat (Erwähnungen, Direktnachrichten, Antworten in Threads), ohne Nachrichtentexte. Nutze es nur für Benachrichtigungen an die Besitzer:in selbst, nie für Dritte.",
  });

  ctx.agents.addTool({
    name: "unread_summary",
    description: "Ungelesene Aktivität deiner Besitzer:in (wie „Aktivität“ in Buzz), ohne Nachrichtentexte: pro Unterhaltung Ort, Absender, Anzahl, ob erwähnt, Zeit der ältesten ungelesenen Nachricht und Link. min_age_minutes (Standard 60) lässt Frisches weg, damit nur wirklich Liegengebliebenes zählt. Ergebnis enthält count; bei 0 nichts melden.",
    inputSchema: { type: "object", properties: {
      min_age_minutes: { type: "integer", minimum: 0, maximum: 10080 },
      mentions_only: { type: "boolean", description: "Nur Erwähnungen und Direktnachrichten, keine sonstigen Thread-Antworten" },
    }, additionalProperties: false },
    async call(_client, _context, args) {
      const { s, snap, sync } = await inbox();
      const { chans, profiles } = await lookup(s, snap.items);
      const out = summarize(snap.items, {
        now: Date.now() / 1000,
        minAge: (args?.min_age_minutes ?? 60) * 60,
        mentionsOnly: !!args?.mentions_only,
        viewer: s.viewer ?? s.pubkey,
        channel: (id) => chans.get(id),
        person: (pk) => profiles.get(pk),
      });
      out.freshness = snap.freshness;
      if (sync && sync.status && sync.status !== "ready") out.sync = sync.status;
      return JSON.stringify(out, null, 1);
    },
  });
}

// Reiter „Besprechung“: normaler Chat (kind 9) im privaten Speicher-Kanal des Foliensatzes.
// Lesen darf, wer den Foliensatz sehen darf; Agenten mit Zugriff bekommen Erwähnungen wie im Chat.
// Bezug auf eine Folie: Tag ["slide", <folien-id>] (bleibt richtig, wenn Folien umsortiert werden).

const PUBKEY = /^[0-9a-f]{64}$/;
export const MAX_MESSAGE = 4000;
const tag = (e, n) => e?.tags?.find((t) => t[0] === n)?.[1];

/** Nachrichten des Kanals, älteste zuerst, ohne Dubletten und ohne gelöschte. */
export function discussionOf(events, channel) {
  const deleted = new Set();
  for (const e of events ?? []) if (e?.kind === 5) for (const t of e.tags ?? []) if (t[0] === "e") deleted.add(`${e.pubkey}:${t[1]}`);
  const by = new Map();
  for (const e of events ?? []) {
    if (!e || e.kind !== 9 || tag(e, "h") !== channel || !PUBKEY.test(e.pubkey ?? "") || typeof e.content !== "string") continue;
    if (deleted.has(`${e.pubkey}:${e.id}`)) continue;
    by.set(e.id, {
      id: e.id, pubkey: e.pubkey, at: Number(e.created_at) || 0, text: e.content.slice(0, MAX_MESSAGE),
      slide: String(tag(e, "slide") ?? "").slice(0, 40) || null,
      mentions: (e.tags ?? []).filter((t) => t[0] === "p" && PUBKEY.test(t[1] ?? "")).map((t) => t[1]),
      reply: (e.tags ?? []).some((t) => t[0] === "e"),
    });
  }
  return [...by.values()].sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
}

/** Event-Vorlage für eine neue Nachricht. agents: [{pubkey, name}] werden erwähnt (Text beginnt mit @Name). */
export function discussionMessage({ channel, text, slide, agents = [], context = "" }) {
  const body = String(text ?? "").trim();
  if (!body) throw new Error("Die Nachricht ist leer.");
  if (body.length > MAX_MESSAGE) throw new Error(`Die Nachricht ist zu lang (max. ${MAX_MESSAGE} Zeichen).`);
  const named = agents.filter((a) => PUBKEY.test(a?.pubkey ?? ""));
  const prefix = named.map((a) => `@${a.name}`).filter((m) => !body.includes(m)).join(" ");
  // Agenten bekommen den Foliensatz-Link mit, damit sie wissen, worum es geht (wie bei „Mit KI“).
  const tail = named.length && context ? `\n\n${context}` : "";
  return {
    kind: 9,
    content: (prefix ? `${prefix} ${body}` : body) + tail,
    tags: [["h", channel], ...named.map((a) => ["p", a.pubkey]), ...(slide ? [["slide", String(slide).slice(0, 40)]] : [])],
  };
}

/** „Folie 3“ für eine Folien-id, oder „gelöschte Folie“. */
export function slideLabel(slides, id) {
  const k = (slides ?? []).findIndex((s) => s.id === id);
  return k < 0 ? "gelöschte Folie" : `Folie ${k + 1}`;
}

/** Anzahl der Nachrichten anderer seit dem letzten Lesen (für den Reiter). */
export function unreadCount(messages, viewer, seenAt) {
  return messages.filter((m) => m.pubkey !== viewer && m.at > (seenAt ?? 0)).length;
}

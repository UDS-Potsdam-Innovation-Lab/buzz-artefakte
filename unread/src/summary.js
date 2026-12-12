// Reine Funktion: Activity-Einträge → Übersicht ohne Nachrichtentexte.
const MAX = 50;
export function summarize(items, { now, minAge = 3600, mentionsOnly = false, viewer, channel, person }) {
  const name = (pk) => person(pk)?.name || person(pk)?.displayName || (pk ? pk.slice(0, 8) : "?");
  const rows = [];
  for (const it of items ?? []) {
    const unread = it.unreadCount ?? 0;
    if (unread <= 0 || it.authorId === viewer) continue;
    const c = channel(it.channelId);
    const dm = c?.channelType === "dm";
    if (mentionsOnly && !dm && !it.mentioned) continue;
    const times = (it.messages ?? []).map((m) => m.createdAt).filter(Number.isFinite);
    const oldest = times.length ? Math.min(...times) : it.createdAt;
    if (now - oldest < minAge) continue;
    const where = dm ? "Direktnachricht" : c?.name ? "#" + c.name : "Kanal";
    rows.push({
      kind: dm ? "dm" : it.mentioned ? "mention" : it.thread ? "thread" : "message",
      where,
      ...(dm ? { with: (c?.participants ?? []).filter((p) => p !== viewer).map(name) } : {}),
      from: name(it.authorId),
      from_agent: person(it.authorId)?.isAgent ? true : undefined,
      unread: unread,
      mentioned: !!it.mentioned,
      thread: !!it.thread,
      oldest_unread: new Date(oldest * 1000).toISOString(),
      link: `buzz://message?channel=${it.channelId}&id=${it.messageId}${it.rootId ? `&thread=${it.rootId}` : ""}`,
    });
  }
  const order = { dm: 0, mention: 1, thread: 2, message: 3 };
  rows.sort((a, b) => order[a.kind] - order[b.kind] || a.oldest_unread.localeCompare(b.oldest_unread));
  return { count: rows.length, messages: rows.reduce((n, r) => n + r.unread, 0), items: rows.slice(0, MAX), ...(rows.length > MAX ? { truncated: true } : {}) };
}

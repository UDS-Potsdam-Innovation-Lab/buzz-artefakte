// Nachgebaute Relay-Session für Tests (Speicher-Kanäle, Rollen, Artefakte mit prev-Prüfung).
export const RELAY = "a".repeat(64); export const ME = "b".repeat(64); export const AGENT = "c".repeat(64); export const BOB = "d".repeat(64);
export function fakeRelay() {
  const events = []; let n = 0; const follows = new Set();
  const push = (e) => { events.push(e); for (const f of follows) f(e); }; const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
  const meta = (ch, labels) => push({ id: "m" + n++, kind: 39000, pubkey: RELAY, created_at: n, content: "", tags: [["d", ch], ["private"], ["t", "system"], ...labels.map((l) => ["t", l])] });
  const roster = (ch, roles) => push({ id: "r" + n++, kind: 39002, pubkey: RELAY, created_at: n, content: "", tags: [["d", ch], ...Object.entries(roles).map(([k, r]) => ["p", k, "", r])] });
  const rolesOf = (ch) => { const r = events.filter((e) => e.kind === 39002 && tag(e, "d") === ch).at(-1); return Object.fromEntries(r.tags.filter((t) => t[0] === "p").map((t) => [t[1], t[3]])); };
  const match = (e, f) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.ids || f.ids.includes(e.id)) && (!f.authors || f.authors.includes(e.pubkey)) &&
    Object.entries(f).filter(([k]) => k.startsWith("#")).every(([k, v]) => e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
  const session = (viewer) => ({
    viewer, relayAuthor: RELAY,
    async snapshotRead(filters) {
      let out = [];
      for (const f of filters) {
        // Wie der echte Relay: System-Kanäle nur mit Opt-in "#t": ["system"] oder "#P"; "#P" ist kein Tag-Filter.
        const { "#P": members, ...rest } = f;
        let hits = events.filter((e) => match(e, rest));
        if (f.kinds?.includes(39000) && !f["#d"]) {
          const optIn = f["#t"]?.includes("system") || members;
          hits = hits.filter((e) => optIn || !e.tags.some((t) => t[0] === "t" && t[1] === "system"));
          if (members) hits = hits.filter((e) => members.some((m) => rolesOf(tag(e, "d"))[m]));
        }
        if (f.kinds?.includes(9)) hits = hits.filter((e) => e.kind !== 9 || rolesOf(tag(e, "h"))[viewer]);
        if (f.kinds?.includes(45010)) {
          hits = hits.filter((e) => rolesOf(tag(e, "h"))[viewer]);
          if (f.artifact === "current") { const by = new Map(); for (const e of hits) by.set(tag(e, "d"), e); hits = [...by.values()]; }
        }
        if (f.kinds?.includes(39000) && !f["#d"]) hits = hits.filter((e) => rolesOf(tag(e, "d"))[viewer]);
        out.push(...hits);
      }
      return out;
    },
    configArtifactWriter: {
      async sign(t) { return { ...t, id: "e" + n++, pubkey: viewer }; },
      async publish(e) {
        const ch = tag(e, "h"), d = tag(e, "d");
        const role = rolesOf(ch)[viewer];
        if (!role || role === "guest") throw new Error("restricted: not allowed");
        const cur = events.filter((x) => x.kind === 45010 && tag(x, "d") === d).at(-1);
        if (cur && tag(e, "prev") !== cur.id) throw new Error("conflict: prev is not the current revision");
        push(e); return e;
      },
    },
    channelCreation: { async create(input) { const ch = crypto.randomUUID(); meta(ch, input.labels); roster(ch, { [viewer]: "owner" }); return ch; } },
    memberAdditions: { async add(ch, key) { roster(ch, { ...rolesOf(ch), [key]: "member" }); } },
    memberAdministration: { async run(ch, c) { const r = { ...rolesOf(ch) }; if (c.role === "remove") delete r[c.pubkey]; else r[c.pubkey] = c.role; roster(ch, r); } },
    outbox: { supports: () => true, send(e) {
      const ch = tag(e, "h");
      if (e.kind === 9) {
        const role = rolesOf(ch)[viewer];
        if (!role || role === "guest") throw new Error("restricted: not allowed");
        const ev = { ...e, id: "k" + n++, pubkey: viewer, created_at: 1000 + n }; push(ev); return ev.id;
      }
      roster(ch, { ...rolesOf(ch), [tag(e, "p")]: tag(e, "role") }); return "x";
    } },
    channelWrites: { async delivered() {} },
    artifacts: {
      follow(channels, listener) {
        const want = new Set(channels);
        const f = (e) => { if (want.has(tag(e, e.kind === 45010 ? "h" : "d"))) queueMicrotask(() => listener([e])); };
        follows.add(f);
        return () => follows.delete(f);
      },
    },
  });
  return { events, session };
}

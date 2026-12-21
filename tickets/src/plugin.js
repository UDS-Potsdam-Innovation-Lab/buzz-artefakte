// Tickets auf KI-CollabHub: ein Board je Kanal (CollabHub-Datenbank, Ansicht Board), live über die Brücke.
// Menschen arbeiten im Board von CollabHub, Agents über die Werkzeuge tickets_* (MCP, eigener Schlüssel).
// Die frühere Relay-Fassung liegt in plugin-relay.js/store.js (für die einmalige Migration).
import { hubPlugin, STORED_IN } from "../../shared/hub-plugin.js";
import { mount as mountDb } from "collabhub-web/kinds/db.js";

export const inject = ["react", "pages", "panels", "agents", "relay", "host"];

const KIND = "db";
const BOARD_TITLE = "Tickets";
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4l6 0"/><path d="M14 4l6 0"/><path d="M4 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M14 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/></svg>';
const ICON = "data:image/svg+xml," + encodeURIComponent(SVG);

// Status wie bisher (Werkzeug-Werte) <-> Auswahl im Board
export const STATUS = { todo: "Offen", in_progress: "In Arbeit", done: "Erledigt", cancelled: "Abgebrochen" };
const STATUS_KEY = Object.fromEntries(Object.entries(STATUS).map(([k, v]) => [v, k]));
// Kurz-ID wie bisher: die ersten 6 Hex der Eintrags-ID (CollabHub: "r" + Hex)
export const shortId = (rid) => String(rid).replace(/^r/, "").slice(0, 6);

// Felder eines Ticket-Boards; aus dem CollabHub-Standard (Name, Status, Verantwortlich, Fällig) abgeleitet.
// Gibt die Zielliste zurück, oder null, wenn schon alles passt.
export function ticketFields(fields, newId) {
  const out = fields.map((f) => ({ ...f, ...(f.options ? { options: [...f.options] } : {}) }));
  let changed = false;
  const byName = (n) => out.find((f) => f.name.toLowerCase() === n.toLowerCase());
  const status = byName("Status");
  if (!status) { out.push({ id: newId(), name: "Status", type: "select", options: Object.values(STATUS) }); changed = true; }
  else for (const o of Object.values(STATUS)) if (!status.options?.includes(o)) { status.options = [...(status.options ?? []), o]; changed = true; }
  if (!byName("Zuständig")) {
    const v = byName("Verantwortlich");
    // Agents sind keine CollabHub-Personen: Zuständige als Text (Namen), damit Menschen und Agents gleich gehen
    if (v) { v.name = "Zuständig"; v.type = "text"; } else out.push({ id: newId(), name: "Zuständig", type: "text" });
    changed = true;
  }
  if (!byName("Übergeordnet")) { out.push({ id: newId(), name: "Übergeordnet", type: "text" }); changed = true; }
  return changed ? out : null;
}
// Externe Adresse über einen echten <a target="_blank"> im Light-DOM öffnen (so öffnet Buzz den Browser)
export function openExternal(url, doc = globalThis.document) {
  if (!/^https?:\/\//i.test(String(url))) return false;
  const a = doc.createElement("a");
  a.href = url; a.target = "_blank"; a.rel = "noreferrer"; a.style.display = "none";
  doc.body.append(a); a.click(); a.remove();
  return true;
}
// Namen für Vorschläge: ohne leere/doppelte, Menschen vor Agents, alphabetisch
export function memberNames(people) {
  const seen = new Set();
  return people.filter((p) => typeof p?.name === "string" && p.name.trim())
    .sort((a, b) => (Number(!!a.agent) - Number(!!b.agent)) || a.name.trim().localeCompare(b.name.trim(), "de"))
    .map((p) => p.name.trim()).filter((n) => !seen.has(n.toLowerCase()) && seen.add(n.toLowerCase()));
}
const hex8 = () => Math.random().toString(16).slice(2, 10).padEnd(8, "0");

export function apply(ctx) {
  // Namen der Kanalmitglieder (Menschen zuerst, dann Agents), aus der Buzz-Sitzung
  async function channelNames(channel) {
    const s = ctx.relay.snapshot()?.session;
    const row = s?.channels?.list?.()?.channels?.find((c) => c.id === channel);
    const keys = [...new Set(row?.members ?? [])];
    if (keys.length && s?.profiles?.ensure) { try { await s.profiles.ensure(keys); } catch { /* Namen optional */ } }
    const prof = s?.profiles?.snapshot?.() ?? new Map();
    return memberNames(keys.map((pk) => ({ name: prof.get(pk)?.name, agent: Boolean(prof.get(pk)?.isAgent) })));
  }
  const { asAgent, need, reply, targetOf, open } = hubPlugin(ctx, {
    toolPrefix: "tickets",
    kind: KIND, title: "Tickets", noun: "Board", icon: ICON, placeholder: BOARD_TITLE,
    intro: `Ein Ticket-Board gehört zu einem Kanal: Wer im Kanal ist, kann es live bearbeiten, auch Agents. ${STORED_IN}.`,
    filter: (d) => d.title?.startsWith(BOARD_TITLE),
    mount: mountDb, view: "board",
    cfg: ({ id, signer, hub, channel }) => {
      // Vorschläge für „Zuständig“: Menschen und Agents des Kanals (Namen wie in Buzz, so schreiben sich Agents selbst ein)
      const names = [];
      void channelNames(channel).then((ns) => { names.push(...ns); }, () => {});
      return {
      boardFields: ["Zuständig", "Fällig", "Übergeordnet"], cardTag: (rid) => "#" + shortId(rid),
      suggest: (field) => field === "Zuständig" ? names : [],
      // Verknüpfte Assets: Titel und Suche über den Schlüssel (CSP lässt im Plugin kein fetch zu)
      refApi: {
        resolve: (ids) => hub.api(signer, `/d/${encodeURIComponent(id)}/verweise?ids=${ids.map(encodeURIComponent).join(",")}`),
        search: (q) => hub.api(signer, `/d/${encodeURIComponent(id)}/verweise/suche?q=${encodeURIComponent(q)}`),
      },
      };
    },
    afterMount({ view, conn, root }) {
      // Links im Schatten-DOM sieht der Link-Öffner von Buzz nicht: als echten Link im Light-DOM öffnen
      root.addEventListener("click", (e) => {
        const a = e.composedPath().find((n) => n?.matches?.(".db-ref a[href]"));
        if (!a || e.defaultPrevented) return;
        e.preventDefault();
        openExternal(a.href);
      });
      view.onView?.("board");
      // Felder für Tickets einrichten, sobald der Stand da ist (nur einmal, nur wenn etwas fehlt)
      const fix = () => {
        const fy = conn.ydoc.getArray("fields");
        const next = ticketFields(fy.toArray(), () => "f" + hex8());
        if (next) conn.ydoc.transact(() => { fy.delete(0, fy.length); fy.push(next); });
        view.onView?.("board");
      };
      if (conn.provider.synced) fix(); else conn.provider.on("sync", function once() { conn.provider.off("sync", once); fix(); });
    },
  });

  // ---------- Agent-Werkzeuge ----------
  const assetsArg = { type: "array", items: { type: "string" }, maxItems: 20, description: "Verknüpfte Assets in KI-CollabHub: Dokument-IDs (16 Hex) oder Links …/d/<id>, z. B. aus sheets_list/slides_list" };
  const statusArg = { type: "string", enum: Object.keys(STATUS), description: "todo (offen), in_progress, done, cancelled" };
  // hub.tool gibt den Text der Antwort zurück (bei Fehlern wirft es)
  const parse = (text) => { try { return JSON.parse(text); } catch { return null; } };

  // Board des Kanals finden (oder anlegen) und Felder sicherstellen
  async function board(hub, signer, channel, { create = true } = {}) {
    const docs = (await hub.list(signer, channel, KIND)).docs.filter((d) => d.title?.startsWith(BOARD_TITLE));
    let d = docs[0];
    if (!d) { if (!create) return null; d = await hub.create(signer, channel, KIND, BOARD_TITLE); }
    const data = parse(await hub.tool(signer, "read", { id: d.id }));
    const fields = data?.felder ?? [];
    const next = ticketFields(fields, () => "");
    if (next) {
      const ops = [];
      for (const f of next) {
        const old = fields.find((x) => x.id && x.id === f.id);
        if (!old) ops.push({ op: "add_field", name: f.name, type: f.type, ...(f.options ? { options: f.options } : {}) });
        else if (old.name !== f.name || old.type !== f.type || JSON.stringify(old.options ?? null) !== JSON.stringify(f.options ?? null))
          ops.push({ op: "update_field", field: old.id, name: f.name, type: f.type, ...(f.options ? { options: f.options } : {}) });
      }
      if (ops.length) await hub.tool(signer, "db_edit", { id: d.id, ops });
    }
    return d;
  }
  const records = async (hub, signer, id) => parse(await hub.tool(signer, "read", { id }))?.eintraege ?? [];
  const toTicket = (r, all) => {
    const kids = all.filter((k) => k["Übergeordnet"] === "#" + shortId(r.id));
    return {
      id: r.id, short_id: "#" + shortId(r.id), title: r.Name ?? "", status: STATUS_KEY[r.Status] ?? "todo",
      assignees: r["Zuständig"] ? String(r["Zuständig"]).split(/\s*,\s*/).filter(Boolean) : [],
      ...(r["Fällig"] ? { due: r["Fällig"] } : {}), ...(r["Übergeordnet"] ? { parent: r["Übergeordnet"] } : {}),
      ...(r._seite ? { description: r._seite } : {}),
      ...(Array.isArray(r._assets) && r._assets.length ? { assets: r._assets } : {}),
      ...(kids.length ? { subtickets: kids.map((k) => ({ short_id: "#" + shortId(k.id), title: k.Name ?? "", status: STATUS_KEY[k.Status] ?? "todo" })) } : {}),
    };
  };
  const find = (all, ref) => {
    const k = String(ref ?? "").trim().replace(/^#/, "");
    const hit = all.filter((r) => r.id === k || r.id === "r" + k || shortId(r.id) === k.slice(0, 6));
    if (!hit.length) throw new Error(`Ticket ${ref} nicht gefunden.`);
    if (hit.length > 1) throw new Error(`Kurz-ID ${ref} ist nicht eindeutig; nimm die volle id.`);
    return hit[0];
  };
  // Zuständige: Namen; "me" wird zum eigenen Namen in CollabHub
  const names = async (hub, signer, list) => {
    if (!Array.isArray(list)) return undefined;
    const me = list.includes("me") ? (await hub.me(signer)).name : null;
    return list.map((x) => (x === "me" ? me : String(x).trim())).filter(Boolean).join(", ");
  };
  const edit = (hub, signer, id, ops) => hub.tool(signer, "db_edit", { id, ops });

  ctx.agents.addInstructions({
    id: "usage",
    text: "Tickets (Kanban) gehören zu einem Kanal und liegen in KI-CollabHub (ein Board je Kanal). Werkzeuge tickets_*: auflisten, anlegen, Status/Zuständige/Text ändern, Board neben dem Chat öffnen. Übernimm Tickets, an denen du arbeitest (assignees [\"me\"], Status in_progress), und setze done mit Beleg-Link in der Beschreibung. Jedes Ticket hat eine Kurz-ID (#23df51, short_id), mit der du es in Nachrichten nennst und in tickets_update ansprichst. Große Aufgaben teilst du in Untertickets (tickets_create mit parent). Mit assets verknüpfst du ein Ticket mit Tabellen, Folien, Whiteboards oder Texten aus KI-CollabHub (IDs oder Links). Beim ersten Mal kann ein Werkzeug einen Link zum Verbinden liefern: gib ihn deiner Person.",
  });
  ctx.agents.addTool({
    name: "tickets_list",
    description: "Tickets eines Kanals (Standard: diese Unterhaltung). Optional status-Filter (Liste) und assignee (Name oder \"me\"). Ohne status: alle außer cancelled.",
    inputSchema: { type: "object", properties: { channel: { type: "string" }, status: { type: "array", items: statusArg }, assignee: { type: "string" } }, additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const b = await board(hub, signer, channel, { create: false });
      if (!b) return reply({ channel, tickets: [] });
      const all = await records(hub, signer, b.id);
      const want = new Set(args?.status?.length ? args.status : ["todo", "in_progress", "done"]);
      const who = args?.assignee === "me" ? (await hub.me(signer)).name : args?.assignee;
      const list = all.map((r) => toTicket(r, all)).filter((t) => want.has(t.status) && (!who || t.assignees.some((a) => a.toLowerCase() === String(who).toLowerCase())));
      return reply({ channel, board: b.url, tickets: list });
    }),
  });
  ctx.agents.addTool({
    name: "tickets_create",
    description: "Lege ein Ticket im Kanal an (Standard: diese Unterhaltung). parent: Kurz-ID (#abc123) oder id des übergeordneten Tickets. assignees: Namen oder \"me\". assets: verknüpfte Assets aus KI-CollabHub (Tabellen, Folien, Texte …).",
    inputSchema: {
      type: "object",
      properties: { title: { type: "string" }, description: { type: "string" }, status: statusArg, assignees: { type: "array", items: { type: "string" } }, due: { type: "string", description: "YYYY-MM-DD" }, channel: { type: "string" }, parent: { type: "string" }, assets: assetsArg },
      required: ["title"], additionalProperties: false,
    },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const b = await board(hub, signer, channel);
      const all = args.parent ? await records(hub, signer, b.id) : [];
      const up = args.parent ? find(all, args.parent) : null;
      const values = { Name: need(args, "title"), Status: STATUS[args.status ?? "todo"] };
      const who = await names(hub, signer, args.assignees); if (who) values["Zuständig"] = who;
      if (args.due) values["Fällig"] = args.due;
      if (up) values["Übergeordnet"] = "#" + shortId(up.id);
      if (args.description) values._seite = args.description;
      if (Array.isArray(args.assets) && args.assets.length) values._assets = args.assets;
      const r = await edit(hub, signer, b.id, [{ op: "add", values }]);
      const id = /Eintrag (r[0-9a-f]+) angelegt/.exec(r ?? "")?.[1];
      return reply({ ...(id ? { id, short_id: "#" + shortId(id) } : {}), title: values.Name, channel, board: b.url });
    }),
  });
  ctx.agents.addTool({
    name: "tickets_update",
    description: "Ändere ein Ticket (id oder Kurz-ID #abc123): status, title, description, assignees (ersetzt die Liste; Namen oder \"me\"), due, parent (\"\" entfernt), assets (verknüpfte Assets, ersetzt die Liste; [] entfernt alle).",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" }, channel: { type: "string" }, status: statusArg, title: { type: "string" }, description: { type: "string" }, assignees: { type: "array", items: { type: "string" } }, due: { type: "string" }, parent: { type: "string" }, assets: assetsArg },
      required: ["id"], additionalProperties: false,
    },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const b = await board(hub, signer, channel, { create: false });
      if (!b) throw new Error("In diesem Kanal gibt es noch kein Ticket-Board.");
      const all = await records(hub, signer, b.id);
      const t = find(all, need(args, "id"));
      const values = {};
      if (args.status) values.Status = STATUS[args.status];
      if (typeof args.title === "string") values.Name = args.title;
      if (typeof args.description === "string") values._seite = args.description;
      if (typeof args.due === "string") values["Fällig"] = args.due;
      if (Array.isArray(args.assignees)) values["Zuständig"] = (await names(hub, signer, args.assignees)) || null;
      if (Array.isArray(args.assets)) values._assets = args.assets;
      if (typeof args.parent === "string") values["Übergeordnet"] = args.parent ? "#" + shortId(find(all, args.parent).id) : null;
      if (!Object.keys(values).length) throw new Error("Nichts zu ändern.");
      await edit(hub, signer, b.id, [{ op: "update", record: t.id, values }]);
      const after = await records(hub, signer, b.id);
      return reply(toTicket(after.find((r) => r.id === t.id) ?? t, after));
    }),
  });
  ctx.agents.addTool({
    name: "tickets_open",
    description: "Öffne das Ticket-Board des Kanals neben dieser Unterhaltung in Buzz.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const b = await board(hub, signer, channel);
      return open(context, args, b.id) + ` (${targetOf(channel, b.id)})`;
    }),
  });
}

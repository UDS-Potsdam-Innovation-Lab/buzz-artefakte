// UDS Tickets: Kanban-Board pro Kanal auf Buzz-Tasks (NIP-AR, type buzz.task).
// Menschen und Agents sind gleichwertig: Agents signieren mit ihrem eigenen Schlüssel.
import { createStore, STATUSES, STATUS_LABEL, MAX_ASSIGNEES } from "./store.js";
import { buzzKit } from "../../shared/buzz-kit.js";

export const inject = ["react", "pages", "panels", "agents", "relay"];

const TARGET = /^uds-tickets:([0-9a-f-]{36})$/;
const targetOf = (channel) => `uds-tickets:${channel}`;
// Tabler "layout-kanban" (currentColor, Strich 2) wie die Buzz-Icons.
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4l6 0"/><path d="M14 4l6 0"/><path d="M4 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M14 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/></svg>';
const ICON = "data:image/svg+xml," + encodeURIComponent(SVG);
const COLUMNS = ["todo", "in_progress", "done"];
const LAST = "uds.tickets.channel";
const ALL = "*"; // Pseudo-Kanal „Alle Kanäle“
const ALL_ENTRY = { id: ALL, special: true, name: "Alle Kanäle", hint: "Tickets aus allen deinen Kanälen", type: "all", dm: false, last: 0 };

export function apply(ctx) {
  const React = ctx.react;
  const kit = buzzKit(ctx);
  const { h, ui, Btn, TextInput, FieldBox, muted } = kit;
  const session = () => ctx.relay.snapshot()?.session;
  const store = createStore(session);
  const agentSession = (client) => (ctx.agents.relay?.(client?.key)?.snapshot() ?? ctx.relay.snapshot())?.session;
  const agentStore = (client) => createStore(() => agentSession(client));

  // Mitglieder eines Kanals mit Namen; Agents nach ihrem Profil markiert.
  async function members(channel) {
    const s = session();
    const row = s?.channels?.list?.()?.channels?.find((c) => c.id === channel);
    const keys = [...new Set(row?.members ?? [])];
    if (keys.length && s.profiles?.ensure) { try { await s.profiles.ensure(keys); } catch { /* Namen optional */ } }
    const prof = s?.profiles?.snapshot?.() ?? new Map();
    return keys.map((pk) => ({ pubkey: pk, name: prof.get(pk)?.name || pk.slice(0, 8), agent: Boolean(prof.get(pk)?.isAgent) }))
      .sort((a, b) => (a.agent - b.agent) || a.name.localeCompare(b.name, "de"));
  }
  const profileOf = (pk) => session()?.profiles?.snapshot?.()?.get(pk);
  const agentOf = (people, pk) => people.find((p) => p.pubkey === pk)?.agent ?? Boolean(profileOf(pk)?.isAgent);
  function nameOf(people, pk) {
    const p = people.find((x) => x.pubkey === pk);
    if (p) return p.name;
    return session()?.profiles?.snapshot?.()?.get(pk)?.name || pk.slice(0, 8);
  }

  const chip = (text, agent) => h("span", { key: text, style: {
    display: "inline-flex", alignItems: "center", gap: "4px", padding: "1px 8px", borderRadius: "999px", fontSize: "var(--text-body-sm, 12px)",
    background: agent ? "var(--surface-accent-subtle, rgba(99,102,241,.16))" : "var(--surface-hover, rgba(127,127,127,.14))",
  } }, agent ? "🤖 " + text : text);

  // ---------- Formular (Anlegen und Bearbeiten) ----------
  function TicketDialog({ open, ticket, channel: fixed, channelChoices, initialStatus, onClose, onSave, onCancelTicket }) {
    const [chan, setChan] = React.useState("");
    const [people, setPeople] = React.useState([]);
    const [title, setTitle] = React.useState("");
    const [desc, setDesc] = React.useState("");
    const [status, setStatus] = React.useState("todo");
    const [assignees, setAssignees] = React.useState([]);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    React.useEffect(() => {
      if (!open) return;
      setTitle(ticket?.title ?? ""); setDesc(ticket?.description ?? ""); setStatus(ticket?.status ?? initialStatus ?? "todo");
      setAssignees(ticket?.assignees ?? []); setError(""); setBusy(false);
      setChan(ticket?.channel ?? (fixed && fixed !== ALL ? fixed : ""));
    }, [open, ticket?.revision]);
    React.useEffect(() => {
      if (!open || !chan) { setPeople([]); return; }
      let live = true;
      void members(chan).then((p) => { if (live) setPeople(p); }).catch(() => { if (live) setPeople([]); });
      return () => { live = false; };
    }, [open, chan]);
    const pickChannel = (id) => { setChan(id); setAssignees([]); };
    const toggle = (pk) => setAssignees((a) => a.includes(pk) ? a.filter((x) => x !== pk) : a.length >= MAX_ASSIGNEES ? a : [...a, pk]);
    async function save() {
      setBusy(true); setError("");
      try { await onSave({ title, description: desc, status, assignees }, chan); onClose(); }
      catch (e) { setError(String(e?.message ?? e)); } finally { setBusy(false); }
    }
    const statusMenu = ui?.Menu
      ? h(ui.Menu, { label: STATUS_LABEL[status] + " ▾", "aria-label": "Status", items: STATUSES.map((s) => ({ label: STATUS_LABEL[s], onSelect: () => setStatus(s) })) })
      : h("select", { value: status, onChange: (e) => setStatus(e.target.value), "aria-label": "Status" }, ...STATUSES.map((s) => h("option", { key: s, value: s }, STATUS_LABEL[s])));
    const person = (p) => {
      const on = assignees.includes(p.pubkey);
      return h("button", { key: p.pubkey, type: "button", role: "checkbox", "aria-checked": on, onClick: () => toggle(p.pubkey),
        disabled: !on && assignees.length >= MAX_ASSIGNEES,
        style: { display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", borderRadius: "999px", font: "inherit", cursor: "pointer", color: "inherit",
          border: "1px solid " + (on ? "var(--border-focus, #6366f1)" : "var(--border-standard, rgba(127,127,127,.3))"),
          background: on ? "var(--surface-accent-subtle, rgba(99,102,241,.16))" : "transparent" } },
        on ? "✓" : "", (p.agent ? "🤖 " : "") + p.name);
    };
    const choosing = !ticket && channelChoices?.length;
    const channelField = choosing ? h(FieldBox, { label: "Kanal" }, h("select", {
      value: chan, onChange: (e) => pickChannel(e.target.value), "aria-label": "Kanal",
      style: { width: "100%", boxSizing: "border-box", font: "inherit", color: "inherit", padding: "8px 10px",
        background: "var(--surface-input, transparent)", border: "1px solid var(--border-standard, rgba(127,127,127,.3))", borderRadius: "var(--radius-control, 8px)" },
    }, h("option", { value: "" }, "Kanal wählen …"), ...channelChoices.map((c) => h("option", { key: c.id, value: c.id }, kit.label(c))))) : null;
    const body = h("div", { style: { display: "grid", gap: "var(--space-3, 12px)" } },
      channelField,
      h(FieldBox, { label: "Titel" }, h(TextInput, { value: title, onValueChange: setTitle, maxLength: 200, placeholder: "Was ist zu tun?", "aria-label": "Titel" })),
      h(FieldBox, { label: "Beschreibung" }, h("textarea", { value: desc, onChange: (e) => setDesc(e.target.value), rows: 5, "aria-label": "Beschreibung",
        placeholder: "Details, Links auf PR, Commit oder Datei …",
        style: { width: "100%", boxSizing: "border-box", resize: "vertical", font: "inherit", color: "inherit", padding: "8px 10px",
          background: "var(--surface-input, transparent)", border: "1px solid var(--border-standard, rgba(127,127,127,.3))", borderRadius: "var(--radius-control, 8px)" } })),
      h("div", { style: { display: "flex", alignItems: "center", gap: "var(--space-2, 8px)" } }, h("span", { style: muted }, "Status"), statusMenu),
      h("div", { style: { display: "grid", gap: "6px" } },
        h("span", { style: muted }, `Zuständig (bis ${MAX_ASSIGNEES}, Menschen und Agents aus dem Kanal)`),
        people.length
          ? h("div", { role: "group", "aria-label": "Zuständig", style: { display: "flex", flexWrap: "wrap", gap: "6px" } }, ...people.map(person))
          : h("span", { style: muted }, chan ? "Mitgliederliste dieses Kanals ist nicht verfügbar." : "Erst den Kanal wählen.")),
      ticket ? h("span", { style: { ...muted, fontSize: "var(--text-body-sm, 13px)" } },
        `Angelegt von ${ticket.creator ? nameOf(people, ticket.creator) : "unbekannt"}${ticket.via ? " über " + nameOf(people, ticket.via) : ""} · zuletzt ${nameOf(people, ticket.editor)}, ${new Date(ticket.updatedAt * 1000).toLocaleString("de-DE")}`) : null,
      error ? h("p", { role: "alert", style: { margin: 0, color: "var(--text-danger, #c00)" } }, error) : null);
    const actions = h(React.Fragment, null,
      ticket && ticket.status !== "cancelled" && onCancelTicket ? h(Btn, { variant: "ghost", onClick: async () => { setBusy(true); try { await onCancelTicket(); onClose(); } catch (e) { setError(String(e?.message ?? e)); setBusy(false); } } }, "Ticket abbrechen") : null,
      h(Btn, { variant: "subtle", onClick: onClose }, "Schließen"),
      h(Btn, { variant: "prominent", onClick: save, loading: busy, disabled: !title.trim() || !chan }, ticket ? "Speichern" : "Anlegen"));
    if (!ui?.Dialog) return open ? h("div", { role: "dialog", style: { ...kit.card, cursor: "default" } }, body, h("div", { style: { display: "flex", gap: 8 } }, actions)) : null;
    return h(ui.Dialog, { open, onOpenChange: (o) => { if (!o) onClose(); }, title: ticket ? "Ticket bearbeiten" : "Neues Ticket", actions }, body);
  }

  // ---------- Board ----------
  // channel: Kanal-ID oder ALL; channels: alle wählbaren Kanäle ({id, name}) für ALL.
  function Board({ channel, channels = [], toolbar }) {
    const all = channel === ALL;
    const scope = all ? channels.map((c) => c.id) : [channel];
    const scopeKey = scope.join(",");
    const chanName = (id) => { const c = channels.find((x) => x.id === id); return c ? kit.label(c) : "#" + id.slice(0, 8); };
    const [, setNamesTick] = React.useState(0);
    const [tickets, setTickets] = React.useState([]);
    const [people, setPeople] = React.useState([]);
    const [status, setStatus] = React.useState("Lädt …");
    const [error, setError] = React.useState("");
    const [edit, setEdit] = React.useState(null); // {ticket} | {status} für neu
    const [showCancelled, setShowCancelled] = React.useState(false);
    const [onlyMine, setOnlyMine] = React.useState(false);
    const [dragOver, setDragOver] = React.useState(null);
    const frame = React.useRef(null);
    const fs = kit.useFullscreen(frame, frame);
    const viewer = session()?.viewer;

    const reload = React.useCallback(async (signal) => {
      try {
        if (!scope.length) { setTickets([]); setStatus(all ? "Keine Kanäle." : ""); return; }
        const list = await store.list(scope, signal);
        setTickets(list); setStatus(""); setError("");
        if (all) {
          const keys = [...new Set(list.flatMap((t) => [...t.assignees, t.creator, t.editor]).filter(Boolean))];
          const s = session();
          if (keys.length && s?.profiles?.ensure) { try { await s.profiles.ensure(keys); setNamesTick((n) => n + 1); } catch { /* Namen optional */ } }
        }
      } catch (e) { if (!signal?.aborted) setError(String(e?.message ?? e)); }
    }, [channel, scopeKey]);
    React.useEffect(() => {
      const ac = new AbortController();
      setTickets([]); setStatus("Lädt …");
      void reload(ac.signal);
      if (all) setPeople([]); else void members(channel).then(setPeople).catch(() => setPeople([]));
      const t = setInterval(() => { if (!document.hidden) void reload(ac.signal); }, 5000);
      return () => { ac.abort(); clearInterval(t); };
    }, [channel, scopeKey, reload]);

    const replace = (t) => setTickets((all) => [t, ...all.filter((x) => x.id !== t.id)]);
    async function run(fn) {
      setError("");
      try { const t = await fn(); if (t) replace(t); return t; }
      catch (e) { setError(String(e?.message ?? e)); throw e; }
    }
    const move = (t, s) => t.status === s ? undefined : run(() => store.update(t, { status: s })).catch(() => {});

    const visible = tickets.filter((t) => !onlyMine || t.assignees.includes(viewer) || t.creator === viewer);
    const cols = showCancelled ? [...COLUMNS, "cancelled"] : COLUMNS;

    const card = (t) => h("div", {
      key: t.id, draggable: true, role: "listitem",
      onDragStart: (e) => { e.dataTransfer.setData("text/x-ticket", t.id); e.dataTransfer.effectAllowed = "move"; },
      style: { ...kit.card, cursor: "grab", gap: "6px", padding: "var(--space-3, 12px)" },
    },
      all ? h("span", { title: "Kanal", style: { alignSelf: "start", justifySelf: "start", width: "fit-content", maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", padding: "0 6px", borderRadius: "var(--radius-control, 6px)", fontSize: "var(--text-body-sm, 12px)",
        border: "1px solid var(--border-standard, rgba(127,127,127,.3))", color: "var(--text-secondary, inherit)" } }, chanName(t.channel)) : null,
      h("button", { type: "button", onClick: () => setEdit({ ticket: t }), style: { all: "unset", cursor: "pointer", fontWeight: 600, lineHeight: 1.35, overflowWrap: "anywhere" } }, t.title),
      t.description ? h("span", { style: { ...muted, fontSize: "var(--text-body-sm, 13px)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" } }, t.description) : null,
      h("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px", alignItems: "center" } },
        ...t.assignees.map((pk) => chip(nameOf(people, pk), agentOf(people, pk))),
        h("span", { style: { marginLeft: "auto" } },
          ui?.Menu ? h(ui.Menu, { "aria-label": `Status von „${t.title}“ ändern`, align: "end",
            items: [...STATUSES.filter((s) => s !== t.status).map((s) => ({ label: "→ " + STATUS_LABEL[s], onSelect: () => move(t, s) })),
              { label: "Bearbeiten …", onSelect: () => setEdit({ ticket: t }) }] }) : null)));

    const column = (s) => {
      const list = visible.filter((t) => t.status === s);
      return h("section", {
        key: s, "aria-label": STATUS_LABEL[s],
        onDragOver: (e) => { e.preventDefault(); setDragOver(s); },
        onDragLeave: () => setDragOver((d) => (d === s ? null : d)),
        onDrop: (e) => { e.preventDefault(); setDragOver(null); const t = tickets.find((x) => x.id === e.dataTransfer.getData("text/x-ticket")); if (t) move(t, s); },
        style: { flex: "1 1 240px", minWidth: "220px", display: "flex", flexDirection: "column", gap: "var(--space-2, 8px)", padding: "var(--space-2, 8px)",
          borderRadius: "var(--radius-card, 10px)", background: dragOver === s ? "var(--surface-hover, rgba(127,127,127,.14))" : "var(--surface-sunken, rgba(127,127,127,.06))",
          outline: dragOver === s ? "2px dashed var(--border-focus, #6366f1)" : "none" },
      },
        h("div", { style: { display: "flex", alignItems: "center", gap: "6px", padding: "2px 4px" } },
          h("strong", null, STATUS_LABEL[s]), h("span", { style: muted }, String(list.length)),
          s !== "cancelled" ? h("span", { style: { marginLeft: "auto" } }, h(Btn, { variant: "ghost", size: "sm", onClick: () => setEdit({ status: s }), "aria-label": `Neues Ticket in ${STATUS_LABEL[s]}`, title: "Neues Ticket" }, "+")) : null),
        h("div", { role: "list", style: { display: "grid", gap: "var(--space-2, 8px)", alignContent: "start", overflowY: "auto", minHeight: "60px" } },
          ...list.map(card),
          list.length || status ? null : h("p", { style: { margin: "4px", ...muted, fontSize: "var(--text-body-sm, 13px)" } }, s === "todo" ? "Keine offenen Tickets." : "Leer.")));
    };

    const sw = (label, checked, set) => ui?.Switch ? h(ui.Switch, { label, checked, onCheckedChange: set })
      : h("label", null, h("input", { type: "checkbox", checked, onChange: (e) => set(e.target.checked) }), " ", label);

    return h("div", { ref: frame, style: { ...fs.style, minHeight: fs.full ? undefined : "60vh" } },
      h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", alignItems: "center", flexWrap: "wrap", padding: "var(--space-2, 8px) var(--space-4, 16px)" } },
        toolbar ?? null,
        h(Btn, { variant: "prominent", size: "sm", onClick: () => setEdit({ status: "todo" }) }, "Neues Ticket"),
        sw("Nur meine", onlyMine, setOnlyMine),
        sw("Abgebrochene", showCancelled, setShowCancelled),
        h("span", { style: { marginLeft: "auto", ...muted } }, status),
        h(Btn, { variant: "ghost", size: "sm", onClick: () => reload() }, "Aktualisieren"),
        fs.button),
      error ? h("p", { role: "alert", style: { margin: "0 var(--space-4, 16px)", color: "var(--text-danger, #c00)" } }, error) : null,
      h("div", { style: { flex: 1, minHeight: 0, display: "flex", gap: "var(--space-3, 12px)", alignItems: "stretch", overflowX: "auto", padding: "0 var(--space-4, 16px) var(--space-4, 16px)" } },
        ...cols.map(column)),
      h(TicketDialog, {
        open: Boolean(edit), ticket: edit?.ticket, initialStatus: edit?.status, channel, channelChoices: all ? channels : null,
        onClose: () => setEdit(null),
        onSave: (f, ch) => edit?.ticket ? run(() => store.update(edit.ticket, f)) : run(() => store.create(ch, f)),
        onCancelTicket: edit?.ticket ? () => run(() => store.update(edit.ticket, { status: "cancelled" })) : undefined,
      }));
  }

  // ---------- Seite im App-Dock ----------
  function Page() {
    const [chans, setChans] = React.useState([]);
    const [channel, setChannel] = React.useState(() => { try { return localStorage.getItem(LAST) || ALL; } catch { return ALL; } });
    const [note, setNote] = React.useState("");
    const [error, setError] = React.useState("");
    React.useEffect(() => {
      kit.channels().then((cs) => setChans(cs.filter((c) => !c.dm))).catch((e) => setError(String(e?.message ?? e)));
    }, []);
    React.useEffect(() => { if (chans.length && channel !== ALL && !chans.some((c) => c.id === channel)) setChannel(ALL); }, [chans]);
    const choose = (id) => { setChannel(id); setNote(""); try { localStorage.setItem(LAST, id); } catch { /* egal */ } };
    const beside = () => {
      const ok = ctx.panels.requestOpen({ target: targetOf(channel), channelId: channel });
      setNote(ok ? "Neben dem Chat geöffnet." : "Öffne zuerst den Kanal; dann über Kanal-Menü → Tickets neben dem Chat.");
    };
    const picker = h(kit.ChannelPicker, { channels: chans.length ? [ALL_ENTRY, ...chans] : [], value: channel, onChange: choose });
    const all = channel === ALL;
    return h("div", { style: { display: "flex", flexDirection: "column", height: "100%" } },
      h("div", { style: { padding: "var(--space-panel-inset, 24px) var(--space-panel-inset, 24px) 0", display: "grid", gap: "var(--space-2, 8px)" } },
        h("h1", { style: { margin: 0, fontSize: "var(--text-title, 24px)", lineHeight: "var(--text-title--line-height, 1.3)", fontWeight: "var(--text-title--font-weight, 600)" } }, "Tickets"),
        h("p", { style: { margin: 0, ...muted } }, all ? "Alle Tickets aus deinen Kanälen. Jede Karte zeigt ihren Kanal; „Nur meine“ zeigt, was dir zugewiesen ist oder was du angelegt hast."
          : "Tickets gehören zu einem Kanal. Wer im Kanal ist, sieht und bearbeitet sie, Menschen wie Agents. Ziehe Karten zwischen die Spalten oder nutze ihr Menü."),
        error ? h("p", { role: "alert", style: { margin: 0, color: "var(--text-danger, #c00)" } }, error) : null,
        note ? h("p", { role: "status", style: { margin: 0, ...muted } }, note) : null),
      channel
        ? h("div", { style: { flex: 1, minHeight: 0 } }, h(Board, { key: channel, channel, channels: chans, toolbar: h(React.Fragment, null, picker, all ? null : h(Btn, { variant: "ghost", size: "sm", onClick: beside, title: "Board neben dem Chat dieses Kanals öffnen" }, "Neben Chat")) }))
        : h("div", { style: { padding: "var(--space-4, 16px) var(--space-panel-inset, 24px)", display: "flex", gap: "var(--space-2, 8px)", alignItems: "center" } }, h("span", { style: muted }, "Kanal:"), picker));
  }
  ctx.pages.register({ id: "main", title: "Tickets", primary: true, placement: "dock", icon: ICON, component: Page });

  // ---------- Board neben dem Chat (Kanal-Menü → Tickets, oder tickets_open) ----------
  ctx.panels.register({
    id: "board",
    title: "Tickets",
    inline: false,
    keepOpen: true,
    matches: (target) => typeof target === "string" && TARGET.test(target),
    channelMenu: {
      label: "Tickets",
      eligible: (c, s) => !c.cached && !c.readOnly && c.channelType !== "dm" && (!c.viewerMembership || c.viewerMembership.joined) && (!c.members || c.members.includes(s?.viewer)),
    },
    component: ({ target, channelContext }) => {
      ctx.panels.useTabTitle?.("Tickets");
      const channel = (typeof target === "string" && TARGET.exec(target)?.[1]) || channelContext?.channelId;
      if (!channel) return h("p", { role: "status", style: { padding: 16 } }, "Kein Kanal.");
      return h(Board, { channel });
    },
  });

  // ---------- Agent-Werkzeuge (signieren mit dem Schlüssel des Agents) ----------
  const reply = (v) => JSON.stringify(v, null, 2);
  const chan = (args, context) => {
    const c = (typeof args?.channel === "string" && args.channel.trim()) || context?.channel;
    if (!c) throw new Error("Kein Kanal: channel angeben oder in einer Unterhaltung aufrufen.");
    return c;
  };
  const need = (args, k) => {
    const v = args?.[k];
    if (typeof v !== "string" || !v.trim()) throw new Error(`${k} fehlt`);
    return v.trim();
  };
  // Kanäle, in denen der Agent Mitglied ist (Kanalliste seiner Sitzung, sonst die des Besitzers,
  // gefiltert nach Mitgliederliste, wo bekannt). Ohne DMs, Systemkanäle und Archiv.
  async function agentChannels(client) {
    const own = agentSession(client), owner = session();
    const me = own?.viewer;
    for (const s of [own, owner]) {
      const q = s?.channels;
      if (!q?.list) continue;
      q.ensureList?.();
      let l = q.list();
      for (let i = 0; i < 30 && l.status !== "ready" && l.status !== "error"; i++) { await new Promise((r) => setTimeout(r, 100)); l = q.list(); }
      const rows = (l.channels ?? []).filter((c) => !c.archived && !c.huddle && c.channelType !== "system" && c.channelType !== "dm"
        && (!c.members || !me || c.members.includes(me)));
      if (rows.length) return [...new Map(rows.map((c) => [c.id, { id: c.id, name: c.name }])).values()];
    }
    return [];
  }
  const view = (t) => ({ id: t.id, title: t.title, status: t.status, assignees: t.assignees, creator: t.creator, description: t.description, updated: new Date(t.updatedAt * 1000).toISOString() });
  const statusArg = { type: "string", enum: STATUSES, description: "todo (offen), in_progress, done, cancelled" };
  const hex = (list) => (list ?? []).map(String).map((p) => p.trim().toLowerCase());

  ctx.agents.addInstructions({
    id: "usage",
    text: "Tickets (Kanban) gehören zu einem Kanal. Werkzeuge tickets_*: auflisten, anlegen, Status/Zuständige/Text ändern, Board neben dem Chat öffnen. Du signierst selbst; übernimm Tickets, an denen du arbeitest (assignees mit deinem Pubkey, Status in_progress), und setze done mit Beleg-Link in der Beschreibung.",
  });

  ctx.agents.addTool({
    name: "tickets_list",
    description: "Tickets auflisten. Ohne channel: alle Kanäle, in denen du Mitglied bist (Übersicht wie „Alle Tickets“); mit channel: nur dieser Kanal (\"here\" = diese Unterhaltung). Optional status-Filter und assignee (Pubkey hex oder \"me\"). Ohne status: alle außer cancelled.",
    inputSchema: { type: "object", properties: { channel: { type: "string" }, status: { type: "array", items: statusArg }, assignee: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      const arg = typeof args?.channel === "string" ? args.channel.trim() : "";
      const one = arg === "here" ? context?.channel : arg;
      if (arg === "here" && !one) throw new Error("Keine Unterhaltung: channel angeben oder weglassen für alle Kanäle.");
      const chans = one ? [{ id: one }] : await agentChannels(client);
      const names = new Map(chans.map((c) => [c.id, c.name]));
      const list = await agentStore(client).list(chans.map((c) => c.id), client?.signal);
      const want = args?.status?.length ? args.status : ["todo", "in_progress", "done"];
      let who = args?.assignee?.trim().toLowerCase();
      if (who === "me") who = agentSession(client)?.viewer;
      return reply(list.filter((t) => want.includes(t.status) && (!who || t.assignees.includes(who)))
        .map((t) => ({ ...view(t), channel: t.channel, ...(names.get(t.channel) ? { channel_name: names.get(t.channel) } : {}) })));
    },
  });

  ctx.agents.addTool({
    name: "tickets_create",
    description: "Lege ein Ticket im Kanal an (Standard: diese Unterhaltung). assignees: Pubkeys (hex) von Kanal-Mitgliedern, Menschen oder Agents, höchstens 4.",
    inputSchema: {
      type: "object",
      properties: { title: { type: "string" }, description: { type: "string" }, status: statusArg, assignees: { type: "array", items: { type: "string" } }, channel: { type: "string" } },
      required: ["title"], additionalProperties: false,
    },
    async call(client, context, args) {
      const t = await agentStore(client).create(chan(args, context), {
        title: need(args, "title"), description: args.description ?? "", status: args.status ?? "todo", assignees: hex(args.assignees),
      }, client?.signal);
      return reply({ ...view(t), channel: t.channel, target: targetOf(t.channel) });
    },
  });

  ctx.agents.addTool({
    name: "tickets_update",
    description: "Ändere ein Ticket (channel aus tickets_list; ohne channel wird gesucht): status, title, description, assignees (ersetzt die Liste) oder add_assignees/remove_assignees. Gleichzeitige Änderungen anderer bleiben erhalten.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" }, channel: { type: "string" }, status: statusArg, title: { type: "string" }, description: { type: "string" },
        assignees: { type: "array", items: { type: "string" } }, add_assignees: { type: "array", items: { type: "string" } }, remove_assignees: { type: "array", items: { type: "string" } },
      },
      required: ["id"], additionalProperties: false,
    },
    async call(client, context, args) {
      const st = agentStore(client);
      const id = need(args, "id");
      const explicit = typeof args?.channel === "string" && args.channel.trim();
      let t = explicit || context?.channel ? await st.get(chan(args, context), id, client?.signal) : null;
      if (!t && !explicit) t = (await st.list((await agentChannels(client)).map((c) => c.id), client?.signal)).find((x) => x.id === id) ?? null;
      if (!t) throw new Error("Ticket nicht gefunden oder kein Zugriff.");
      const patch = {};
      if (args.status) patch.status = args.status;
      if (typeof args.title === "string") patch.title = args.title;
      if (typeof args.description === "string") patch.description = args.description;
      if (args.assignees || args.add_assignees || args.remove_assignees) {
        const drop = new Set(hex(args.remove_assignees));
        patch.assignees = [...new Set([...(args.assignees ? hex(args.assignees) : t.assignees), ...hex(args.add_assignees)])].filter((p) => !drop.has(p));
      }
      if (!Object.keys(patch).length) throw new Error("Nichts zu ändern angegeben.");
      return reply(view(await st.update(t, patch, client?.signal)));
    },
  });

  ctx.agents.addTool({
    name: "tickets_open",
    description: "Öffne das Ticket-Board eines Kanals neben dieser Unterhaltung, wenn der Besitzer sie gerade ansieht.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    async call(_client, context, args) {
      if (!context?.channel) throw new Error("Keine Unterhaltung, neben der das Board aufgehen kann");
      const opened = ctx.panels.requestOpen({ target: targetOf(chan(args, context)), channelId: context.channel, ...(context.root ? { rootId: context.root } : {}) });
      return opened ? "Neben der Unterhaltung geöffnet." : "Nicht geöffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App.";
    },
  });
}

// UDS Tabellen: Tabellen mit Formeln als Kanal-Artefakte (NIP-AR, type uds.sheet).
import { createStore, applyEdits, emptyBook, parseRef, ref } from "./store.js";
import { buzzKit } from "../../shared/buzz-kit.js";

export const inject = ["react", "pages", "panels", "agents", "relay"];

const TARGET = /^uds-sheet:([0-9a-f-]{36})\/([0-9a-f-]{36})$/;
const targetOf = (channel, id) => `uds-sheet:${channel}/${id}`;
const ICON = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20%3E%20%3Cpath%20stroke%3D%22none%22%20d%3D%22M0%200h24v24H0z%22%20fill%3D%22none%22%20/%3E%20%3Cpath%20d%3D%22M3%205a2%202%200%200%201%202%20-2h14a2%202%200%200%201%202%202v14a2%202%200%200%201%20-2%202h-14a2%202%200%200%201%20-2%20-2v-14%22%20/%3E%20%3Cpath%20d%3D%22M3%2010h18%22%20/%3E%20%3Cpath%20d%3D%22M10%203v18%22%20/%3E%20%3C/svg%3E";

let gridLib = null;
// eslint-disable-next-line no-undef
const grid = () => (gridLib ??= require("./grid.js"));

export function apply(ctx) {
  const React = ctx.react;
  const kit = buzzKit(ctx);
  const { h, Btn, TextInput, muted } = kit;
  const store = createStore(() => ctx.relay.snapshot()?.session);
  const agentStore = (client) => createStore(() => (ctx.agents.relay?.(client?.key)?.snapshot() ?? ctx.relay.snapshot())?.session);

  function Sheet({ channel, id, onBack }) {
    const box = React.useRef(null);
    const frame = React.useRef(null);
    const api = React.useRef(null);
    const [status, setStatus] = React.useState("Lädt …");
    const [title, setTitle] = React.useState("");
    const [renaming, setRenaming] = React.useState(null);
    const [, bump] = React.useState(0);
    const fs = kit.useFullscreen(frame, box);
    React.useEffect(() => {
      let alive = true, handle = null, sheet = null, book = null;
      let pending = null, edits = [], saving = false, timer = 0;
      const ac = new AbortController();
      async function flush() {
        if (!pending || saving || !sheet) return;
        saving = true;
        const mine = pending, myEdits = edits;
        pending = null; edits = [];
        setStatus("Speichert …");
        try {
          const r = await store.save(sheet, mine, myEdits, ac.signal);
          sheet = r.sheet; book = r.book;
          if (r.merged) handle?.update(book);
          if (alive) setStatus("Gespeichert");
        } catch (e) {
          if (alive) setStatus("Fehler beim Speichern: " + (e?.message ?? e));
          pending = pending ?? mine; edits = [...myEdits, ...edits];
        } finally {
          saving = false;
          if (pending) schedule();
        }
      }
      function schedule() { clearTimeout(timer); timer = setTimeout(flush, 1000); }
      async function poll() {
        if (!alive || pending || saving || !sheet) return;
        try {
          const cur = await store.get(channel, id, ac.signal);
          if (cur && cur.revision !== sheet.revision && !pending && !saving) {
            sheet = cur; book = cur.book; handle?.update(book); setTitle(cur.title); bump((n) => n + 1);
          }
        } catch { /* nächster Versuch */ }
      }
      (async () => {
        try {
          const cur = await store.get(channel, id, ac.signal);
          if (!alive) return;
          if (!cur) { setStatus("Tabelle nicht gefunden oder kein Zugriff."); return; }
          sheet = cur; book = cur.book; setTitle(cur.title);
          handle = grid().mount(box.current, {
            book,
            onChange: (next, e) => { book = next; pending = next; edits.push(...e); setStatus("Ungespeichert …"); schedule(); bump((n) => n + 1); },
          });
          api.current = handle;
          setStatus("Gespeichert");
          bump((n) => n + 1);
        } catch (e) { if (alive) setStatus("Fehler: " + (e?.message ?? e)); }
      })();
      const pollTimer = setInterval(poll, 5000);
      return () => {
        alive = false;
        clearInterval(pollTimer); clearTimeout(timer);
        if (pending && sheet && !saving) void store.save(sheet, pending, edits).catch(() => {});
        ac.abort();
        handle?.destroy();
        api.current = null;
      };
    }, [channel, id]);

    const x = (cmd, arg) => () => { api.current?.exec(cmd, arg); bump((n) => n + 1); };
    const tool = (label, cmd, arg, extra) => h(Btn, { variant: "ghost", size: "sm", onClick: x(cmd, arg), disabled: !api.current, ...extra }, label);
    const sep = () => h("span", { "aria-hidden": true, style: { width: 1, alignSelf: "stretch", background: "var(--border-standard, #ccc)", margin: "4px 2px" } });
    const renameBar = renaming !== null
      ? h("form", { style: { display: "flex", gap: "var(--space-2, 8px)", alignItems: "center" }, onSubmit: (e) => {
            e.preventDefault();
            const name = renaming.trim();
            if (name && api.current?.exec("renameSheet", name) !== false) setRenaming(null);
          } },
          h(TextInput, { value: renaming, onValueChange: setRenaming, "aria-label": "Name des Blatts", maxLength: 40 }),
          h(Btn, { type: "submit", size: "sm", variant: "prominent" }, "Umbenennen"),
          h(Btn, { size: "sm", variant: "ghost", onClick: () => setRenaming(null) }, "Abbrechen"))
      : null;

    return h("div", { ref: frame, style: fs.style },
      h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", alignItems: "center", padding: "var(--space-2) var(--space-4, 16px)" } },
        onBack && !fs.full ? h(Btn, { variant: "ghost", size: "sm", onClick: onBack }, "← Zurück") : null,
        h("strong", null, title || "Tabelle"),
        h("span", { style: { marginLeft: "auto", ...muted } }, status),
        fs.button),
      h("div", { role: "toolbar", "aria-label": "Tabelle bearbeiten", style: { display: "flex", gap: "2px", alignItems: "center", flexWrap: "wrap", padding: "0 var(--space-4, 16px) var(--space-2, 8px)" } },
        tool(h("b", null, "F"), "bold", null, { title: "Fett", "aria-label": "Fett" }),
        tool(h("i", null, "K"), "italic", null, { title: "Kursiv", "aria-label": "Kursiv" }),
        sep(),
        tool("Links", "align", "left", { title: "Linksbündig" }),
        tool("Mitte", "align", "center", { title: "Zentriert" }),
        tool("Rechts", "align", "right", { title: "Rechtsbündig" }),
        sep(),
        tool("+ Zeile", "addRow"),
        tool("+ Spalte", "addColumn"),
        sep(),
        tool("+ Blatt", "addSheet"),
        h(Btn, { variant: "ghost", size: "sm", disabled: !api.current, onClick: () => setRenaming(api.current?.activeSheetName() ?? "") }, "Blatt umbenennen"),
        tool("Blatt löschen", "deleteSheet", null, { disabled: !api.current || (api.current?.sheetCount?.() ?? 1) < 2 })),
      renameBar ? h("div", { style: { padding: "0 var(--space-4, 16px) var(--space-2, 8px)" } }, renameBar) : null,
      h("div", { ref: box, style: { position: "relative", flex: 1, minHeight: fs.full ? 0 : "60vh", overflow: "auto", padding: "0 var(--space-4, 16px) var(--space-4, 16px)" } }));
  }

  const Page = kit.ArtifactPage({
    title: "Tabellen",
    intro: "Tabellen gehören zu einem Kanal. Wer im Kanal ist, kann sie sehen und bearbeiten, auch Agents. Formeln wie =SUM(A1:A5) funktionieren.",
    noun: "Tabelle",
    placeholder: "Neue Tabelle",
    list: (ids) => store.list(ids),
    create: (channel, title) => store.create(channel, title),
    Open: Sheet,
  });
  ctx.pages.register({ id: "main", title: "Tabellen", primary: true, placement: "dock", icon: ICON, component: Page });

  ctx.panels.register({
    id: "sheet",
    title: "Tabelle",
    inline: false,
    keepOpen: true,
    matches: (target) => typeof target === "string" && TARGET.test(target),
    component: ({ target }) => {
      const [, channel, id] = TARGET.exec(target);
      return h(Sheet, { channel, id });
    },
  });

  // ---------- Agent-Werkzeuge ----------
  const reply = (v) => JSON.stringify(v, null, 2);
  const need = (args, k) => {
    const v = args?.[k];
    if (typeof v !== "string" || !v.trim()) throw new Error(`${k} fehlt`);
    return v.trim();
  };
  const chan = (args, context) => {
    const c = (typeof args?.channel === "string" && args.channel.trim()) || context?.channel;
    if (!c) throw new Error("Kein Kanal: channel angeben oder in einer Unterhaltung aufrufen.");
    return c;
  };
  const rowsToCells = (rows, startRef = "A1") => {
    const [c0, r0] = parseRef(startRef) ?? [0, 0];
    const cells = {};
    (rows ?? []).forEach((row, r) => (Array.isArray(row) ? row : [row]).forEach((v, c) => {
      if (v !== "" && v != null) cells[ref(c0 + c, r0 + r)] = String(v);
    }));
    return cells;
  };
  const asRows = (sheet) => {
    let rows = 0, cols = 0;
    for (const k of Object.keys(sheet.cells ?? {})) { const p = parseRef(k); if (p) { cols = Math.max(cols, p[0] + 1); rows = Math.max(rows, p[1] + 1); } }
    const out = Array.from({ length: rows }, () => Array(cols).fill(""));
    for (const [k, v] of Object.entries(sheet.cells ?? {})) { const p = parseRef(k); if (p) out[p[1]][p[0]] = v; }
    return out;
  };

  ctx.agents.addInstructions({
    id: "usage",
    text: "Tabellen (wie Excel) gehören zu einem Kanal. Werkzeuge sheet_*: anlegen, lesen, Zellen setzen (Werte oder Formeln wie =SUM(A1:A5)), neben dem Chat öffnen. Nach dem Anlegen den Titel nennen und sheet_open aufrufen.",
  });

  ctx.agents.addTool({
    name: "sheet_list",
    description: "Tabellen eines Kanals (Standard: diese Unterhaltung) mit id, Titel und letzter Änderung.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      const items = await agentStore(client).list([chan(args, context)], client?.signal);
      return reply(items.map((s) => ({ id: s.id, title: s.title, updated: new Date(s.updatedAt * 1000).toISOString() })));
    },
  });

  ctx.agents.addTool({
    name: "sheet_create",
    description: "Lege eine Tabelle im Kanal an (Standard: diese Unterhaltung). Optional rows: Zeilen ab A1, z. B. [[\"Name\",\"Betrag\"],[\"Miete\",\"900\"],[\"Summe\",\"=SUM(B2:B2)\"]]. Liefert die id.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        channel: { type: "string" },
        sheet: { type: "string", description: "Name des ersten Blatts, Standard Tabelle1." },
        rows: { type: "array", items: { type: "array", items: {} } },
      },
      required: ["title"],
      additionalProperties: false,
    },
    async call(client, context, args) {
      const book = emptyBook();
      if (args.sheet) book.sheets[0].name = String(args.sheet).slice(0, 40);
      book.sheets[0].cells = rowsToCells(args.rows);
      const s = await agentStore(client).create(chan(args, context), need(args, "title"), book, client?.signal);
      return reply({ id: s.id, title: s.title, channel: s.channel, target: targetOf(s.channel, s.id) });
    },
  });

  ctx.agents.addTool({
    name: "sheet_get",
    description: "Lies eine Tabelle: pro Blatt die Zeilen als Liste (Formeln als =…, nicht berechnet).",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    async call(client, context, args) {
      const s = await agentStore(client).get(chan(args, context), need(args, "id"), client?.signal);
      if (!s) throw new Error("Tabelle nicht gefunden oder kein Zugriff.");
      return reply({ id: s.id, title: s.title, sheets: s.book.sheets.map((sh) => ({ name: sh.name, rows: asRows(sh) })) });
    },
  });

  ctx.agents.addTool({
    name: "sheet_set_cells",
    description: "Setze Zellen einer Tabelle. Entweder cells {\"A1\":\"Wert\",\"B3\":\"=A1*2\"} oder rows (Zeilen) ab start (Standard A1). Leerer Wert löscht die Zelle. sheet: Blattname (Standard erstes Blatt; neues Blatt wird angelegt).",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        channel: { type: "string" },
        sheet: { type: "string" },
        cells: { type: "object", additionalProperties: { type: "string" } },
        rows: { type: "array", items: { type: "array", items: {} } },
        start: { type: "string" },
      },
      required: ["id"],
      additionalProperties: false,
    },
    async call(client, context, args) {
      const st = agentStore(client);
      const s = await st.get(chan(args, context), need(args, "id"), client?.signal);
      if (!s) throw new Error("Tabelle nicht gefunden oder kein Zugriff.");
      const sheetName = (typeof args.sheet === "string" && args.sheet.trim()) || s.book.sheets[0]?.name || "Tabelle1";
      const cells = { ...rowsToCells(args.rows, args.start || "A1"), ...(args.cells ?? {}) };
      const bad = Object.keys(cells).filter((k) => !parseRef(k));
      if (bad.length) throw new Error("Ungültige Zelladressen: " + bad.join(", "));
      const edits = Object.entries(cells).map(([key, value]) => ({ kind: "cell", sheet: sheetName, key: key.toUpperCase(), value: String(value ?? "") }));
      if (!edits.length) throw new Error("Keine Zellen angegeben.");
      const r = await st.save(s, applyEdits(s.book, edits), edits, client?.signal);
      return reply({ id: s.id, sheet: sheetName, changed: edits.length, revision: r.sheet.revision });
    },
  });

  ctx.agents.addTool({
    name: "sheet_open",
    description: "Öffne eine Tabelle neben dieser Unterhaltung in Buzz, wenn der Besitzer sie gerade ansieht.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    async call(_client, context, args) {
      if (!context?.channel) throw new Error("Keine Unterhaltung, neben der die Tabelle aufgehen kann");
      const opened = ctx.panels.requestOpen({ target: targetOf(chan(args, context), need(args, "id")), channelId: context.channel, ...(context.root ? { rootId: context.root } : {}) });
      return opened ? "Neben der Unterhaltung geöffnet." : "Nicht geöffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App.";
    },
  });
}

// UDS Whiteboard: Excalidraw-Whiteboards als Kanal-Artefakte (NIP-AR).
import { createStore, mergeScenes } from "./store.js";

export const inject = ["react", "pages", "panels", "agents", "relay"];

const TARGET = /^uds-whiteboard:([0-9a-f-]{36})\/([0-9a-f-]{36})$/;
const targetOf = (channel, id) => `uds-whiteboard:${channel}/${id}`;

let editorLib = null;
function editor() {
  // Excalidraw (eigenes React) erst bei Bedarf laden.
  // eslint-disable-next-line no-undef
  if (!editorLib) editorLib = require("./editor.jsx");
  return editorLib;
}

export function apply(ctx) {
  const React = ctx.react;
  const h = React.createElement;
  const store = createStore(() => ctx.relay.snapshot()?.session);
  const agentStore = (client) => createStore(() => (ctx.agents.relay?.(client?.key)?.snapshot() ?? ctx.relay.snapshot())?.session);
  const ui = ctx.reflect?.get?.("ui");
  // Host-Bedienelemente (Buzz-Design); einfache Ersatzelemente für ältere Hosts.
  const Btn = (p) => ui?.Button
    ? h(ui.Button, p)
    : h("button", { type: p.type ?? "button", disabled: p.disabled || p.loading, onClick: p.onClick, title: p.title }, p.children);
  const TextInput = (p) => ui?.Input
    ? h(ui.Input, p)
    : h("input", { value: p.value, placeholder: p.placeholder, onChange: (e) => p.onValueChange?.(e.target.value), "aria-label": p["aria-label"] });
  const FieldBox = ({ label, children }) => ui?.Field ? h(ui.Field, { label }, children) : h("label", { style: { display: "grid", gap: "4px" } }, label, children);
  const card = {
    textAlign: "left", width: "100%", padding: "var(--space-3) var(--space-4)", display: "grid", gap: "2px",
    background: "var(--surface-panel, transparent)", border: "1px solid var(--border-standard, rgba(127,127,127,.3))",
    borderRadius: "var(--radius-card, 10px)", color: "inherit", cursor: "pointer", font: "inherit",
  };
  const isDark = () => document.documentElement.classList.contains("dark") || matchMedia("(prefers-color-scheme: dark)").matches;

  // Bilder: Excalidraw-Dateien landen im Medienspeicher der Community
  // (derselbe Upload wie Chat-Anhänge); die Szene speichert nur Verweise.
  const MAX_IMAGE = 10 * 1024 * 1024;
  async function uploadFiles(channel, fresh, signal) {
    const s = ctx.relay.snapshot()?.session;
    if (!s?.attachments?.upload) throw new Error("Bilder hochladen ist auf dieser Verbindung nicht möglich.");
    const refs = {};
    for (const [id, f] of Object.entries(fresh)) {
      const blob = await (await fetch(f.dataURL)).blob();
      if (blob.size > MAX_IMAGE) throw new Error(`Bild zu groß (${Math.round(blob.size / 1048576)} MB, max. 10 MB).`);
      const ext = (f.mimeType || blob.type || "image/png").split("/")[1]?.replace("svg+xml", "svg") || "png";
      const file = new File([blob], `whiteboard-${id.slice(0, 8)}.${ext}`, { type: f.mimeType || blob.type });
      const up = await s.attachments.upload(file, channel, signal);
      refs[id] = { url: up.url, mimeType: file.type, sha256: up.sha256, created: f.created ?? Date.now() };
    }
    return refs;
  }
  function toDataURL(blob) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
  }
  async function viaImage(src, mimeType) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext("2d").drawImage(img, 0, 0);
    return c.toDataURL(mimeType === "image/jpeg" ? "image/jpeg" : "image/png");
  }
  async function loadFiles(channel, refs) {
    const s = ctx.relay.snapshot()?.session;
    const out = [];
    for (const [id, ref] of Object.entries(refs ?? {})) {
      const src = s?.media?.(ref.url, undefined, channel) ?? ref.url;
      try {
        let dataURL;
        try { dataURL = await toDataURL(await (await fetch(src)).blob()); }
        catch { dataURL = await viaImage(src, ref.mimeType); }
        out.push({ id, mimeType: ref.mimeType, dataURL, created: ref.created ?? Date.now() });
      } catch { /* Bild nicht ladbar: Excalidraw zeigt einen Platzhalter */ }
    }
    return out;
  }

  // Ein Whiteboard: lädt, zeigt, speichert automatisch, holt fremde Änderungen.
  function Board({ channel, id, onBack }) {
    const box = React.useRef(null);
    const [status, setStatus] = React.useState("Lädt …");
    const [title, setTitle] = React.useState("");
    React.useEffect(() => {
      let alive = true;
      let handle = null;
      let board = null;
      let scene = null;
      let fileRefs = {};
      let freshFiles = {};
      let pending = null;
      let saving = false;
      let timer = 0;
      const ac = new AbortController();

      async function flush() {
        if (!pending || saving || !board) return;
        saving = true;
        const mine = pending;
        const freshNow = freshFiles;
        pending = null;
        freshFiles = {};
        setStatus(Object.keys(freshNow).length ? "Lädt Bild hoch …" : "Speichert …");
        try {
          if (Object.keys(freshNow).length) fileRefs = { ...fileRefs, ...(await uploadFiles(channel, freshNow, ac.signal)) };
          mine.files = { ...(mine.files ?? {}), ...fileRefs };
          const result = await store.save(board, mine, ac.signal);
          board = result.board;
          scene = result.scene;
          if (result.merged) handle?.update(scene);
          if (alive) setStatus("Gespeichert");
        } catch (e) {
          if (alive) setStatus("Fehler beim Speichern: " + (e?.message ?? e));
          pending = pending ?? mine;
          freshFiles = { ...freshNow, ...freshFiles };
        } finally {
          saving = false;
          if (pending) schedule();
        }
      }
      function schedule() {
        clearTimeout(timer);
        timer = setTimeout(flush, 1200);
      }
      async function poll() {
        if (!alive || pending || saving || !board) return;
        try {
          const current = await store.get(channel, id, ac.signal);
          if (current && current.revision !== board.revision && !pending && !saving) {
            board = current;
            scene = mergeScenes(scene, current.scene);
            fileRefs = { ...fileRefs, ...(current.scene.files ?? {}) };
            handle?.update(scene);
            setTitle(current.title);
          }
        } catch { /* nächster Versuch */ }
      }

      (async () => {
        try {
          const current = await store.get(channel, id, ac.signal);
          if (!alive) return;
          if (!current) { setStatus("Whiteboard nicht gefunden oder kein Zugriff."); return; }
          board = current;
          scene = current.scene;
          fileRefs = { ...(current.scene.files ?? {}) };
          setTitle(current.title);
          handle = editor().mount(box.current, {
            scene,
            dark: isDark(),
            loadFiles: (refs) => loadFiles(channel, refs),
            onChange: (next, fresh) => {
              next.files = fileRefs;
              scene = next; pending = next;
              if (fresh && Object.keys(fresh).length) freshFiles = { ...freshFiles, ...fresh };
              setStatus("Ungespeichert …"); schedule();
            },
          });
          setStatus("Gespeichert");
        } catch (e) {
          if (alive) setStatus("Fehler: " + (e?.message ?? e));
        }
      })();
      const pollTimer = setInterval(poll, 5000);
      return () => {
        alive = false;
        clearInterval(pollTimer);
        clearTimeout(timer);
        if (pending && board && !saving) {
          const last = pending, lastFresh = freshFiles, b = board;
          void (async () => {
            if (Object.keys(lastFresh).length) fileRefs = { ...fileRefs, ...(await uploadFiles(channel, lastFresh)) };
            await store.save(b, { ...last, files: { ...(last.files ?? {}), ...fileRefs } });
          })().catch(() => {});
        }
        ac.abort();
        handle?.destroy();
      };
    }, [channel, id]);
    // Vollbild: echtes Vollbild, wo Buzz es erlaubt; sonst füllt das Board das Buzz-Fenster.
    const frame = React.useRef(null);
    const [full, setFull] = React.useState(false);
    React.useEffect(() => {
      if (!full) return undefined;
      const onKey = (e) => { if (e.key === "Escape" && !document.fullscreenElement && !box.current?.contains(e.target)) setFull(false); };
      const onFs = () => { if (!document.fullscreenElement) setFull(false); };
      document.addEventListener("keydown", onKey);
      document.addEventListener("fullscreenchange", onFs);
      return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("fullscreenchange", onFs); };
    }, [full]);
    function toggleFull() {
      if (full) {
        setFull(false);
        if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
        return;
      }
      setFull(true);
      void frame.current?.requestFullscreen?.().catch(() => { /* Rückfall: füllt das Fenster */ });
    }
    const frameStyle = full
      ? { position: "fixed", inset: 0, zIndex: 2147483000, display: "flex", flexDirection: "column", background: "var(--surface-base, Canvas)", color: "var(--text-primary, CanvasText)" }
      : { display: "flex", flexDirection: "column", height: "100%", minHeight: "70vh" };
    return h("div", { ref: frame, style: frameStyle },
      h("div", { style: { display: "flex", gap: "var(--space-2)", alignItems: "center", padding: "var(--space-2) var(--space-4, 16px)" } },
        onBack && !full ? h(Btn, { variant: "ghost", size: "sm", onClick: onBack }, "← Zurück") : null,
        h("strong", null, title || "Whiteboard"),
        h("span", { style: { marginLeft: "auto", color: "var(--text-secondary, inherit)" } }, status),
        h(Btn, { variant: "ghost", size: "sm", onClick: toggleFull, title: full ? "Vollbild beenden (Esc)" : "Vollbild" }, full ? "Vollbild beenden" : "Vollbild"),
      ),
      h("div", { ref: box, style: { position: "relative", flex: 1, minHeight: full ? 0 : "60vh" } }),
    );
  }

  // Kanäle wie die Buzz-Seitenleiste: Liste und Namen aus session.channels
  // (ChannelSummary) und session.profiles; DMs heißen nach den Teilnehmern.
  // Ältere Hosts: Rückfall auf die Relay-Mitgliederlisten.
  async function hostChannels() {
    const session = ctx.relay.snapshot()?.session;
    const q = session?.channels;
    if (!q?.list || !q.ensureList) return null;
    q.ensureList();
    let list = q.list();
    for (let i = 0; i < 50 && list.status !== "ready" && list.status !== "error"; i++) {
      await new Promise((r) => setTimeout(r, 100));
      list = q.list();
    }
    const rows = (list.channels ?? []).filter((c) =>
      !c.archived && !c.huddle && !c.pending && c.channelType !== "system" &&
      (c.viewerMembership ? c.viewerMembership.joined : true) && !c.readOnly);
    const people = [...new Set(rows.flatMap((c) => (c.channelType === "dm" ? c.participants ?? [] : [])))];
    if (people.length && session.profiles?.ensure) {
      try { await session.profiles.ensure(people); } catch { /* Namen optional */ }
    }
    const profiles = session.profiles?.snapshot?.() ?? new Map();
    const personName = (pk) => profiles.get(pk)?.name || pk.slice(0, 8);
    return rows.map((c) => {
      const dm = c.channelType === "dm";
      const name = dm ? (c.participants?.length ? c.participants.map(personName).join(", ") : "Notizen an mich") : c.name;
      return { id: c.id, name, dm, solo: c.channelType === "solo" };
    }).sort((a, b) => (a.dm - b.dm) || a.name.localeCompare(b.name, "de"));
  }

  function WhiteboardsPage() {
    const [channels, setChannels] = React.useState([]);
    const [channel, setChannel] = React.useState("");
    const [boards, setBoards] = React.useState([]);
    const [open, setOpen] = React.useState(null);
    const [error, setError] = React.useState("");
    const [busy, setBusy] = React.useState(false);

    const load = React.useCallback(async () => {
      setError("");
      setBusy(true);
      try {
        const cs = (await hostChannels()) ?? (await store.myChannels()).filter((c) => !c.hidden || c.type === "dm");
        setChannels(cs);
        setBoards(await store.list(cs.map((c) => c.id)));
      } catch (e) {
        setError(String(e?.message ?? e));
      } finally {
        setBusy(false);
      }
    }, []);
    React.useEffect(() => { void load(); }, [load]);

    const [newTitle, setNewTitle] = React.useState("");
    async function createBoard(event) {
      event?.preventDefault?.();
      setError("");
      if (!channel) return setError("Bitte zuerst einen Kanal wählen.");
      const title = newTitle.trim() || "Neues Whiteboard";
      setBusy(true);
      try {
        const b = await store.create(channel, title);
        setNewTitle("");
        setOpen({ channel: b.channel, id: b.id });
      } catch (e) {
        setError(String(e?.message ?? e));
      } finally {
        setBusy(false);
      }
    }

    if (open) return h(Board, { ...open, onBack: () => { setOpen(null); void load(); } });
    const name = (id) => channels.find((c) => c.id === id)?.name ?? id.slice(0, 8);
    const channelName = channel ? name(channel) : "";
    // Kanalwahl: Host-Menü, sonst natives select.
    const channelPicker = ui?.Menu
      ? h(ui.Menu, {
          label: channelName ? (channels.find((c) => c.id === channel)?.dm ? "" : "#") + channelName : "Kanal wählen",
          disabled: !channels.length,
          items: channels.map((c) => ({ label: (c.dm ? "" : "#") + c.name, onSelect: () => setChannel(c.id) })),
        })
      : h("select", { value: channel, onChange: (e) => setChannel(e.target.value), "aria-label": "Kanal" },
          h("option", { value: "" }, "Kanal wählen …"),
          ...channels.map((c) => h("option", { key: c.id, value: c.id }, "#" + c.name)));
    return h("section", { style: { padding: "var(--space-panel-inset, 24px)", display: "grid", gap: "var(--space-4, 16px)", maxWidth: "760px" } },
      h("div", { style: { display: "grid", gap: "var(--space-1, 4px)" } },
        h("h1", { style: { margin: 0, fontSize: "var(--text-title, 24px)", lineHeight: "var(--text-title--line-height, 1.3)", fontWeight: "var(--text-title--font-weight, 600)" } }, "Whiteboards"),
        h("p", { style: { margin: 0, color: "var(--text-secondary, inherit)" } }, "Whiteboards gehören zu einem Kanal. Wer im Kanal ist, kann sie sehen und bearbeiten, auch Agents."),
      ),
      h("form", { onSubmit: createBoard, style: { ...card, cursor: "default", gap: "var(--space-3, 12px)" } },
        h("strong", null, "Neues Whiteboard"),
        h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", flexWrap: "wrap", alignItems: "center" } },
          h("span", { style: { color: "var(--text-secondary, inherit)" } }, "in"),
          channelPicker,
        ),
        h(FieldBox, { label: "Titel" }, h(TextInput, { value: newTitle, placeholder: "Neues Whiteboard", onValueChange: setNewTitle, maxLength: 120 })),
        h("div", null, h(Btn, { type: "submit", variant: "prominent", disabled: !channel, loading: busy }, "Anlegen")),
      ),
      error ? h("p", { role: "alert", style: { margin: 0, color: "var(--text-danger, #c00)" } }, error) : null,
      h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        h("h2", { style: { margin: 0, fontSize: "var(--text-heading, 18px)", lineHeight: "var(--text-heading--line-height, 1.3)", fontWeight: "var(--text-heading--font-weight, 600)" } }, "Vorhandene Whiteboards"),
        h(Btn, { variant: "ghost", size: "sm", onClick: load, loading: busy }, "Aktualisieren"),
      ),
      !busy && !boards.length ? h("p", { style: { margin: 0, color: "var(--text-secondary, inherit)" } }, "Noch keine Whiteboards.") : null,
      h("div", { style: { display: "grid", gap: "var(--space-2, 8px)" } },
        ...boards.map((b) => h("button", { key: b.id, type: "button", style: card, onClick: () => setOpen({ channel: b.channel, id: b.id }) },
          h("strong", null, b.title),
          h("span", { style: { color: "var(--text-secondary, inherit)", fontSize: "var(--text-body-sm, 13px)" } }, `${channels.find((c) => c.id === b.channel)?.dm ? "" : "#"}${name(b.channel)} · ${new Date(b.updatedAt * 1000).toLocaleString("de-DE")}`),
        )),
      ),
    );
  }

  ctx.pages.register({ id: "main", title: "Whiteboards", primary: true, placement: "dock", icon: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20%3E%20%3Cpath%20stroke%3D%22none%22%20d%3D%22M0%200h24v24H0z%22%20fill%3D%22none%22%20/%3E%20%3Cpath%20d%3D%22M8%2019h-3a2%202%200%200%201%20-2%20-2v-10a2%202%200%200%201%202%20-2h14a2%202%200%200%201%202%202v11a1%201%200%200%201%20-1%201%22%20/%3E%20%3Cpath%20d%3D%22M11%2017a1%201%200%200%201%201%20-1h4a1%201%200%200%201%201%201v1a1%201%200%200%201%20-1%201h-4a1%201%200%200%201%20-1%20-1l0%20-1%22%20/%3E%20%3C/svg%3E', component: WhiteboardsPage });

  ctx.panels.register({
    id: "board",
    title: "Whiteboard",
    inline: false,
    keepOpen: true,
    matches: (target) => typeof target === "string" && TARGET.test(target),
    component: ({ target }) => {
      const [, channel, id] = TARGET.exec(target);
      return h(Board, { channel, id });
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
  const SKELETON = {
    type: "array",
    description: "Excalidraw-Skelett-Elemente, z. B. {type:'rectangle',x,y,width,height,label:{text}}, {type:'ellipse'|'diamond',…}, {type:'text',x,y,text}, {type:'arrow',x,y,width,height, start:{id}, end:{id}} oder Pfeile zwischen Elementen über start/end mit deren id. Optional: id, strokeColor, backgroundColor, fillStyle.",
    items: { type: "object" },
  };
  const brief = (el) => ({
    id: el.id, type: el.type, x: Math.round(el.x), y: Math.round(el.y),
    width: Math.round(el.width), height: Math.round(el.height),
    ...(el.text ? { text: el.text } : {}),
    ...(el.containerId ? { in: el.containerId } : {}),
    ...(el.startBinding ? { from: el.startBinding.elementId } : {}),
    ...(el.endBinding ? { to: el.endBinding.elementId } : {}),
  });

  ctx.agents.addInstructions({
    id: "usage",
    text: "Whiteboards (Excalidraw) gehören zu einem Kanal. Werkzeuge whiteboard_*: anlegen, lesen, Elemente ergänzen, neben dem Chat öffnen. Nach dem Anlegen den Titel nennen und whiteboard_open aufrufen.",
  });

  ctx.agents.addTool({
    name: "whiteboard_list",
    description: "Whiteboards eines Kanals (Standard: diese Unterhaltung) mit id, Titel und Stand.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      const boards = await agentStore(client).list([chan(args, context)]);
      return reply(boards.map(({ id, channel, title, updatedAt }) => ({ id, channel, title, updated: new Date(updatedAt * 1000).toISOString() })));
    },
  });

  ctx.agents.addTool({
    name: "whiteboard_create",
    description: "Neues Whiteboard in einem Kanal (Standard: diese Unterhaltung) anlegen, optional mit ersten Elementen.",
    inputSchema: { type: "object", properties: { title: { type: "string" }, channel: { type: "string" }, elements: SKELETON }, required: ["title"], additionalProperties: false },
    async call(client, context, args) {
      const elements = Array.isArray(args.elements) && args.elements.length ? editor().toElements(args.elements) : [];
      const b = await agentStore(client).create(chan(args, context), need(args, "title"), { elements, appState: {} });
      return reply({ id: b.id, channel: b.channel, title: b.title, elements: elements.length });
    },
  });

  ctx.agents.addTool({
    name: "whiteboard_get",
    description: "Inhalt eines Whiteboards lesen: Elemente kurz gefasst (Typ, Position, Größe, Text, Verbindungen).",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    async call(client, context, args) {
      const b = await agentStore(client).get(chan(args, context), need(args, "id"));
      if (!b) throw new Error("Whiteboard nicht gefunden oder kein Zugriff.");
      const live = b.scene.elements.filter((e) => !e.isDeleted);
      return reply({ id: b.id, title: b.title, elements: live.map(brief) });
    },
  });

  ctx.agents.addTool({
    name: "whiteboard_add",
    description: "Elemente zu einem Whiteboard hinzufügen (bestehende bleiben). Positionen so wählen, dass nichts überlappt; vorher whiteboard_get lesen.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" }, elements: SKELETON }, required: ["id", "elements"], additionalProperties: false },
    async call(client, context, args) {
      const s = agentStore(client);
      const b = await s.get(chan(args, context), need(args, "id"));
      if (!b) throw new Error("Whiteboard nicht gefunden oder kein Zugriff.");
      const added = editor().toElements(args.elements ?? []);
      await s.save(b, { elements: [...b.scene.elements, ...added], appState: b.scene.appState ?? {}, files: b.scene.files ?? {} });
      return reply({ id: b.id, added: added.length });
    },
  });

  ctx.agents.addTool({
    name: "whiteboard_open",
    description: "Whiteboard neben dieser Unterhaltung öffnen, wenn der Besitzer sie gerade ansieht.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    async call(_client, context, args) {
      if (!context?.channel) throw new Error("Keine Unterhaltung, neben der es aufgehen kann.");
      const opened = ctx.panels.requestOpen({ target: targetOf(chan(args, context), need(args, "id")), channelId: context.channel, ...(context.root ? { rootId: context.root } : {}) });
      return opened ? "Neben der Unterhaltung geöffnet." : "Nicht geöffnet: Der Besitzer sieht diese Unterhaltung gerade nicht. Er findet das Whiteboard unter Whiteboards in der Leiste.";
    },
  });
}

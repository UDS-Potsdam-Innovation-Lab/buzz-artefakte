// Gemeinsame Bausteine für UDS-Artefakt-Plugins: Buzz-Bedienelemente,
// Kanalliste wie die Seitenleiste, Vollbild, Seite mit Kanalwahl und Liste.
/** Setzt ein Stylesheet; ersetzt den Inhalt, wenn schon eins mit der id da ist (sonst bliebe nach einem Plugin-Update das alte CSS bis zum Neustart). */
export function ensureStyle(id, css) {
  if (typeof document === "undefined") return;
  let el = document.getElementById(id);
  if (!el) { el = document.createElement("style"); el.id = id; document.head.appendChild(el); }
  if (el.textContent !== css) el.textContent = css;
}

export function buzzKit(ctx) {
  const React = ctx.react;
  const h = React.createElement;
  const ui = ctx.reflect?.get?.("ui");

  const Btn = (p) => ui?.Button
    ? h(ui.Button, p)
    : h("button", { type: p.type ?? "button", disabled: p.disabled || p.loading, onClick: p.onClick, title: p.title, "aria-label": p["aria-label"] }, p.children);
  const TextInput = (p) => ui?.Input
    ? h(ui.Input, p)
    : h("input", { value: p.value, placeholder: p.placeholder, maxLength: p.maxLength, onChange: (e) => p.onValueChange?.(e.target.value), "aria-label": p["aria-label"] });
  const FieldBox = ({ label, children }) => ui?.Field ? h(ui.Field, { label }, children) : h("label", { style: { display: "grid", gap: "4px" } }, label, children);
  const card = {
    textAlign: "left", width: "100%", padding: "var(--space-3) var(--space-4)", display: "grid", gap: "2px",
    background: "var(--surface-panel, transparent)", border: "1px solid var(--border-standard, rgba(127,127,127,.3))",
    borderRadius: "var(--radius-card, 10px)", color: "inherit", cursor: "pointer", font: "inherit",
  };
  const muted = { color: "var(--text-secondary, inherit)" };

  // Kanäle wie die Buzz-Seitenleiste (session.channels + session.profiles).
  // Ausgeblendet: archiviert, Huddles, Systemkanäle, unbestätigte Metadaten,
  // verlassene und nur lesbare Kanäle. Gelöschte Kanäle liefert der Relay nicht mehr.
  async function channels() {
    const session = ctx.relay.snapshot()?.session;
    const q = session?.channels;
    if (!q?.list || !q.ensureList) throw new Error("Diese Buzz-Version liefert keine Kanalliste.");
    q.ensureList();
    let list = q.list();
    for (let i = 0; i < 50 && list.status !== "ready" && list.status !== "error"; i++) {
      await new Promise((r) => setTimeout(r, 100));
      list = q.list();
    }
    const all = list.channels ?? [];
    const byId = new Map();
    for (const c of all) {
      if (c.archived || c.huddle || c.pending || c.metadataPending || c.channelType === "system") continue;
      if (c.viewerMembership ? !c.viewerMembership.joined : false) continue;
      if (c.readOnly) continue;
      const seen = byId.get(c.id);
      if (!seen || (c.lastActivityAt ?? 0) > (seen.lastActivityAt ?? 0)) byId.set(c.id, c);
    }
    const rows = [...byId.values()];
    const people = [...new Set(rows.flatMap((c) => (c.channelType === "dm" ? c.participants ?? [] : [])))];
    if (people.length && session.profiles?.ensure) {
      try { await session.profiles.ensure(people); } catch { /* Namen optional */ }
    }
    const profiles = session.profiles?.snapshot?.() ?? new Map();
    const personName = (pk) => profiles.get(pk)?.name || pk.slice(0, 8);
    const names = new Map(all.map((c) => [c.id, c.name]));
    const out = rows.map((c) => {
      const dm = c.channelType === "dm";
      return {
        id: c.id, dm,
        name: dm ? (c.participants?.length ? c.participants.map(personName).join(", ") : "Notizen an mich") : c.name,
        type: c.channelType ?? "stream",
        private: Boolean(c.private || c.visibility === "private"),
        members: c.members?.length,
        last: c.lastActivityAt ?? c.updatedAt ?? c.createdAt ?? 0,
        parent: c.parentChannelId ? names.get(c.parentChannelId) : undefined,
      };
    });
    // Gleiche Namen unterscheidbar machen.
    const count = new Map();
    const key = (c) => label(c) + "\u0000" + c.type;
    for (const c of out) count.set(key(c), (count.get(key(c)) ?? 0) + 1);
    for (const c of out) c.twin = count.get(key(c)) > 1;
    return out.sort((a, b) => (a.dm - b.dm) || a.name.localeCompare(b.name, "de"));
  }
  const label = (c) => (c ? (c.dm || c.special ? "" : "#") + c.name : "");
  const TYPE = { stream: "Kanal", forum: "Forum", dm: "Direktnachricht", solo: "Solo-Chat" };
  function ago(sec) {
    if (!sec) return "";
    const days = Math.floor((Date.now() / 1000 - sec) / 86400);
    if (days < 1) return "heute aktiv";
    if (days < 2) return "gestern aktiv";
    if (days < 30) return `vor ${days} Tagen aktiv`;
    return "aktiv " + new Date(sec * 1000).toLocaleDateString("de-DE");
  }
  const hint = (c) => c.special ? c.hint ?? "" : [TYPE[c.type] ?? c.type, c.private && !c.dm ? "privat" : "", c.parent ? "in #" + c.parent : "",
    c.members && !c.dm ? `${c.members} Mitglieder` : "", ago(c.last), c.twin ? "ID " + c.id.slice(0, 8) : ""].filter(Boolean).join(" · ");

  // Kanal-Liste mit Suche und Sortierung (im Kanal-Finder und im Anlegen-Dialog).
  const SORTS = { recent: "Zuletzt aktiv", name: "Name A–Z" };
  function ChannelList({ channels: chans, value, onChange, onChoose }) {
    const [query, setQuery] = React.useState("");
    const [sort, setSort] = React.useState("recent");
    const [active, setActive] = React.useState(0);
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = chans
      .filter((c) => words.every((w) => (c.name + " " + hint(c)).toLowerCase().includes(w)))
      .sort(sort === "recent" ? (a, b) => (b.last - a.last) || a.name.localeCompare(b.name, "de") : (a, b) => (a.dm - b.dm) || a.name.localeCompare(b.name, "de"))
      .sort((a, b) => Boolean(b.special) - Boolean(a.special)); // Sondereinträge (z. B. „Alle Kanäle“) immer oben
    React.useEffect(() => { setActive(0); }, [query, sort]);
    const choose = (c) => { onChange(c.id); onChoose?.(c); };
    const onKey = (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(i + 1, shown.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
      else if (e.key === "Enter" && shown[active]) { e.preventDefault(); choose(shown[active]); }
    };
    const row = (c, i) => h("button", {
      key: c.id, type: "button", role: "option", "aria-selected": c.id === value, onClick: () => choose(c), onMouseEnter: () => setActive(i),
      className: "uds-option", "data-active": i === active || undefined,
    }, h("span", { className: "text-body-sm", style: { fontWeight: c.id === value ? 600 : 500 } }, label(c) + (c.id === value ? "  ✓" : "")),
      h("span", { className: "text-caption text-subtle" }, hint(c)));
    return h("div", { style: { display: "grid", gap: "var(--space-3, 12px)" }, onKeyDown: onKey },
      h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", alignItems: "center" } },
        h("div", { style: { flex: 1 } }, h(Search, { value: query, onValueChange: setQuery, placeholder: "Kanal suchen", label: "Kanal suchen" })),
        ui?.Menu
          ? h(ui.Menu, { label: SORTS[sort], align: "end", items: Object.entries(SORTS).map(([k, v]) => ({ label: v, onSelect: () => setSort(k) })) })
          : h("select", { value: sort, onChange: (e) => setSort(e.target.value), "aria-label": "Sortierung" }, ...Object.entries(SORTS).map(([k, v]) => h("option", { key: k, value: k }, v)))),
      h("div", { role: "listbox", "aria-label": "Kanäle", className: "uds-options" },
        ...shown.map(row),
        shown.length ? null : h("p", { className: "text-body-sm text-subtle", style: { margin: "var(--space-2, 8px)" } }, "Kein Kanal passt zur Suche.")),
      h("span", { className: "text-caption text-subtle" }, `${shown.filter((c) => !c.special).length} von ${chans.filter((c) => !c.special).length} Kanälen`));
  }

  // Kanal-Finder: Knopf öffnet einen Buzz-Dialog mit der Kanal-Liste.
  function ChannelPicker({ channels: chans, value, onChange, size = "md" }) {
    const [open, setOpen] = React.useState(false);
    const selected = chans.find((c) => c.id === value);
    const button = h(Btn, { variant: "subtle", size, disabled: !chans.length, onClick: () => setOpen(true), "aria-label": "Kanal wählen", title: "Kanal wählen" }, selected ? label(selected) : "Kanal wählen …");
    if (!ui?.Dialog) {
      return h("select", { value: value ?? "", onChange: (e) => onChange(e.target.value), "aria-label": "Kanal" },
        h("option", { value: "" }, "Kanal wählen …"), ...chans.map((c) => h("option", { key: c.id, value: c.id }, label(c) + (c.twin ? " (" + hint(c) + ")" : ""))));
    }
    return h(React.Fragment, null, button,
      h(ui.Dialog, { open, onOpenChange: setOpen, title: "Kanal wählen", description: "Nur Kanäle, in denen du Mitglied bist. Archivierte erscheinen nicht.", dismissOnOutsideClick: true },
        open ? h(ChannelList, { channels: chans, value, onChange, onChoose: () => setOpen(false) }) : null));
  }

  // ---------- Seitenaufbau wie die Buzz-Plugins Docs und Workflows ----------
  // Host-Klassen: .panel (Fläche), .panel-header/.panel-header-label (Kopfzeile),
  // .buzz-button (Knöpfe). Eigene Regeln nur mit Host-Tokens, Präfix uds-.
  const CSS = `
.uds-page{display:flex;flex-direction:column;height:100%;min-height:0}
.uds-page[data-full]{position:fixed;inset:0;z-index:2147483000;border-radius:0;background:var(--surface-panel);color:var(--text-standard)}
.uds-body{flex:1;min-height:0;overflow:auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4)}
.uds-fill{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.uds-header-status{color:var(--text-metadata);white-space:nowrap;padding-inline:var(--space-2)}
.uds-icon{display:inline-block;flex:0 0 auto;background:currentColor;-webkit-mask:var(--uds-icon) center/contain no-repeat;mask:var(--uds-icon) center/contain no-repeat}
.uds-search{box-sizing:border-box;display:flex;width:100%;min-height:var(--size-control);align-items:center;gap:var(--space-row-gap);border:1px solid var(--border-prominent);border-radius:var(--radius-pill);padding:0 var(--space-control-inset);background:var(--surface-panel);color:var(--text-metadata);font-size:var(--text-body-sm);line-height:var(--text-body-sm--line-height)}
.uds-search:has(.uds-search-actions){padding-inline-end:var(--space-1)}
.uds-search>svg{flex-shrink:0}
.uds-search input{flex:1;width:0;min-width:0;margin:0;padding:0;border:0;outline:none;box-shadow:none;background:transparent;color:var(--text-standard);font:inherit;appearance:none}
.uds-search input::placeholder{color:var(--text-metadata);opacity:1}
.uds-search input::-webkit-search-cancel-button{display:none}
.uds-search-actions{display:flex;align-items:center;gap:var(--space-1)}
.uds-grid{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,clamp(8rem,(100% - var(--space-4)) / 2,11rem)),1fr));gap:var(--space-4)}
.uds-tile{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-1);border-radius:var(--radius-row);color:var(--text-standard);text-align:start;width:100%}
.uds-thumb,.uds-new{display:block;width:100%;aspect-ratio:8/5;overflow:hidden;border-radius:var(--radius-row);background:var(--affordance-subtle)}
.uds-thumb{margin-block-end:var(--space-1)}
.uds-new{display:grid;place-content:center;color:var(--text-standard)}
.uds-tile:is(:hover,:focus-visible) .uds-thumb,.uds-tile:is(:hover,:focus-visible).uds-new{background:var(--affordance-subtle-hover)}
.uds-tile:focus-visible{outline:2px solid var(--text-standard);outline-offset:2px}
.uds-paper{fill:var(--surface-preview-paper);filter:drop-shadow(var(--shadow-xs))}
.uds-thumb-text{display:grid;row-gap:var(--space-1);justify-items:start;color:var(--text-metadata);overflow-wrap:anywhere}
.uds-tile-title{overflow-wrap:anywhere}
.uds-meta{display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-1);min-width:0}
.uds-options{display:grid;gap:2px;max-height:min(52vh,420px);overflow-y:auto;margin:0 calc(-1 * var(--space-2));padding:0 var(--space-2)}
[role=dialog] form .uds-options{max-height:min(34vh,300px)}
.uds-option{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:1px;width:100%;padding:var(--space-2) var(--space-3);border-radius:var(--radius-row);color:var(--text-standard)}
.uds-option[data-active]{background:var(--affordance-subtle-hover)}
.uds-error{margin:0;color:var(--text-danger)}
.uds-body.uds-body>*{flex-shrink:0;width:min(100%,52rem);margin-inline:auto}
.uds-body.uds-body[data-wide]>*{width:100%}
.uds-body.uds-body>p{margin-block:0}
.uds-tile.uds-new{grid-template-columns:auto}
`;
  ensureStyle("uds-kit-css", CSS);

  // Tabler-Icons, Strich 2, currentColor.
  const PATHS = {
    refresh: ["M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4", "M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"],
    back: ["M15 6l-6 6l6 6"],
    plus: ["M12 5l0 14", "M5 12l14 0"],
    search: ["M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0", "M21 21l-6 -6"],
    x: ["M18 6l-12 12", "M6 6l12 12"],
    maximize: ["M4 8v-2a2 2 0 0 1 2 -2h2", "M4 16v2a2 2 0 0 0 2 2h2", "M16 4h2a2 2 0 0 1 2 2v2", "M16 20h2a2 2 0 0 0 2 -2v-2"],
    minimize: ["M15 19v-2a2 2 0 0 1 2 -2h2", "M15 5v2a2 2 0 0 0 2 2h2", "M5 15h2a2 2 0 0 1 2 2v2", "M5 9h2a2 2 0 0 0 2 -2v-2"],
    calendar: ["M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z", "M16 3v4", "M8 3v4", "M4 11h16", "M8 15h2v2h-2z"],
    columns: ["M9 4v16", "M15 4v16", "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"],
  };
  const Svg = ({ name, size = 16 }) => h("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
    ...(PATHS[name] ?? []).map((d, i) => h("path", { key: i, d })));
  // Icon aus einer data:-URL (wie das Dock-Icon), eingefärbt mit currentColor.
  const Icon = ({ src, size = 16 }) => h("span", { className: "uds-icon", "aria-hidden": "true", style: { width: size, height: size, "--uds-icon": `url("${src}")` } });

  // Icon-Knopf im Stil des Host-IconButton (ghost, sm).
  function IconBtn({ icon, label: name, onClick, disabled, busy, pressed }) {
    return h("button", {
      type: "button", "data-buzz-ui": "", className: "buzz-button", "data-variant": "ghost", "data-size": "sm",
      "data-icon-variant": "ghost", "data-icon-size": "sm", "data-icon-shape": "control",
      "aria-label": name, title: name, onClick, disabled: disabled || busy, "aria-busy": busy || undefined, "aria-pressed": pressed,
    }, h("span", { className: "buzz-button-label" }, typeof icon === "string" ? h(Svg, { name: icon }) : icon));
  }

  // Kapsel-Suchfeld wie in Docs.
  function Search({ value, onValueChange, placeholder = "Suchen", label: name = "Suchen", trailing }) {
    const ref = React.useRef(null);
    return h("div", { className: "search-field uds-search", "data-buzz-ui": "", "data-variant": "capsule" },
      h(Svg, { name: "search" }),
      h("input", { ref, type: "search", value, placeholder, "aria-label": name, autoCorrect: "off", autoCapitalize: "none", spellCheck: false, onChange: (e) => onValueChange(e.target.value) }),
      value || trailing ? h("span", { className: "search-field-actions uds-search-actions" },
        value ? h(IconBtn, { icon: "x", label: name + " leeren", onClick: () => { onValueChange(""); ref.current?.focus(); } }) : null,
        trailing ?? null) : null);
  }

  // Host-Bausteine ohne eigene Regeln: Abzeichen, Zähler, Leer-Zustand.
  const Badge = ({ children, title, tone }) => h("span", { className: "buzz-badge", "data-buzz-ui": "", "data-tone": tone, title }, children);
  const CountBadge = ({ count, label: name }) => h("span", { className: "buzz-count-badge", "data-buzz-ui": "", "aria-label": name }, String(count));
  function EmptyState({ icon, title, description, action, frame = "none" }) {
    return h("div", { "data-buzz-ui": "", className: "buzz-empty-state", "data-frame": frame === "none" ? "none" : undefined },
      h("div", { className: "buzz-empty-state-content" },
        icon ? h("span", { className: "buzz-empty-state-icon", "aria-hidden": "true" }, typeof icon === "string" && icon.startsWith("data:") ? h(Icon, { src: icon, size: 32 }) : icon) : null,
        h("div", { className: "buzz-empty-state-copy" },
          h("h3", { className: "buzz-empty-state-title" }, title),
          description ? h("p", { className: "buzz-empty-state-description" }, description) : null),
        action ? h("div", { className: "buzz-empty-state-action" }, action) : null));
  }

  // Fläche der Seite (Host-Panel) und Kopfzeile (Host-PanelHeader).
  const Panel = React.forwardRef(function Panel({ label: name, full, children }, ref) {
    return h("section", { ref, "aria-label": name, "data-buzz-surface": "", "data-shape": "panel", className: "panel uds-page", "data-full": full || undefined }, children);
  });
  const Plain = React.forwardRef(function Plain({ label: name, full, children }, ref) {
    return h("div", { ref, "aria-label": name, className: "uds-page", "data-full": full || undefined }, children);
  });
  function Header({ title, icon, onBack, backLabel = "Zurück", status, actions }) {
    return h("header", { "data-buzz-ui": "", className: "panel-header", "data-variant": "default" },
      onBack ? h(IconBtn, { icon: "back", label: backLabel, onClick: onBack }) : null,
      h("div", { className: "panel-header-title" },
        h("div", { className: "panel-header-label", style: onBack ? { paddingInlineStart: 0 } : undefined },
          icon ? h("span", { className: "panel-header-label-icon", "aria-hidden": "true" }, typeof icon === "string" && icon.startsWith("data:") ? h(Icon, { src: icon }) : icon) : null,
          h("h2", { title: typeof title === "string" ? title : undefined }, title))),
      status || actions ? h("div", { className: "panel-header-actions" },
        status ? h("span", { className: "uds-header-status text-caption", role: "status" }, status) : null,
        actions ?? null) : null);
  }
  function Body({ wide, children }) {
    return h("div", { className: "uds-body", "data-wide": wide || undefined }, children);
  }

  // Vollbild: echtes Vollbild, wo erlaubt; sonst füllt das Element das Fenster.
  function useFullscreen(frame, inner) {
    const [full, setFull] = React.useState(false);
    React.useEffect(() => {
      if (!full) return undefined;
      const onKey = (e) => { if (e.key === "Escape" && !document.fullscreenElement && !inner.current?.contains(e.target)) setFull(false); };
      const onFs = () => { if (!document.fullscreenElement) setFull(false); };
      document.addEventListener("keydown", onKey);
      document.addEventListener("fullscreenchange", onFs);
      return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("fullscreenchange", onFs); };
    }, [full]);
    const toggle = () => {
      if (full) {
        setFull(false);
        if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
        return;
      }
      setFull(true);
      void frame.current?.requestFullscreen?.().catch(() => {});
    };
    const style = full
      ? { position: "fixed", inset: 0, zIndex: 2147483000, display: "flex", flexDirection: "column", background: "var(--surface-panel, Canvas)", color: "var(--text-standard, CanvasText)" }
      : { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 };
    const button = h(IconBtn, { icon: full ? "minimize" : "maximize", label: full ? "Vollbild beenden (Esc)" : "Vollbild", onClick: toggle });
    return { full, style, button, toggle };
  }

  const when = (sec) => {
    const d = new Date(sec * 1000);
    return d.toDateString() === new Date().toDateString()
      ? d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })
      : d.toLocaleDateString("de-DE", { day: "numeric", month: "short", year: d.getFullYear() === new Date().getFullYear() ? undefined : "numeric" });
  };

  // Kachel wie die Doc-Vorschau: Papier mit Icon und Titel, darunter Titel und Kanal · Zeit.
  // thumb (optional): eigene Vorschau statt des Papiers (z. B. erste Folie).
  function Tile({ title, meta, icon, onOpen, thumb }) {
    return h("li", null,
      h("button", { type: "button", className: "uds-tile", "aria-label": title, "aria-description": meta, onClick: onOpen },
        thumb ? h("span", { className: "uds-thumb", "aria-hidden": "true" }, thumb) : h("svg", { className: "uds-thumb", viewBox: "0 0 240 150", "aria-hidden": "true" },
          h("path", { className: "uds-paper", d: "M22 149V48a18 18 0 0 1 18-18h160a18 18 0 0 1 18 18v101Z" }),
          h("foreignObject", { x: 40, y: 50, width: 160, height: 99, overflow: "hidden" },
            h("div", { className: "uds-thumb-text" },
              icon ? h(Icon, { src: icon, size: 20 }) : null,
              h("div", { className: "line-clamp-2 text-caption", dir: "auto" }, title)))),
        h("span", { className: "uds-tile-title line-clamp-2 text-card-title", dir: "auto", title }, title),
        h("span", { className: "uds-meta text-caption text-subtle" }, meta)));
  }

  // Übersichtsseite wie Docs: Kopfzeile, Suche, Kacheln mit „+“ zum Anlegen.
  // opts: {title, icon, intro, noun, placeholder, list(channelIds), create(channel, title), Open}
  // Open bekommt {channel, id, onBack, icon} und zeichnet seine Kopfzeile selbst (kit.Header).
  function ArtifactPage(opts) {
    return function Page() {
      const [chans, setChans] = React.useState([]);
      const [items, setItems] = React.useState([]);
      const [open, setOpen] = React.useState(null);
      const [error, setError] = React.useState("");
      const [loading, setLoading] = React.useState(true);
      const [query, setQuery] = React.useState("");
      const [creating, setCreating] = React.useState(false);
      const load = React.useCallback(async () => {
        setError(""); setLoading(true);
        try {
          const cs = await channels();
          setChans(cs);
          setItems(await opts.list(cs.map((c) => c.id)));
        } catch (e) { setError(String(e?.message ?? e)); } finally { setLoading(false); }
      }, []);
      React.useEffect(() => { void load(); }, [load]);
      if (open) return h(opts.Open, { ...open, icon: opts.icon, onBack: () => { setOpen(null); void load(); } });
      const find = (id) => chans.find((c) => c.id === id);
      const words = query.toLowerCase().split(/\s+/).filter(Boolean);
      const visible = items
        .filter((b) => words.every((w) => (b.title + " " + label(find(b.channel))).toLowerCase().includes(w)))
        .sort((a, b) => b.updatedAt - a.updatedAt);
      return h(Panel, { label: opts.title },
        h(Header, { title: opts.title, icon: opts.icon, actions: h(IconBtn, { icon: "refresh", label: "Aktualisieren", onClick: load, busy: loading }) }),
        h(Body, null,
          h(Search, { value: query, onValueChange: setQuery, label: opts.title + " durchsuchen", placeholder: "Suchen" }),
          error ? h("div", { style: { display: "flex", gap: "var(--space-2)", alignItems: "center", flexWrap: "wrap" } },
            h("p", { role: "alert", className: "uds-error" }, error), h(Btn, { size: "sm", variant: "subtle", onClick: load }, "Erneut versuchen")) : null,
          h("ul", { className: "uds-grid", "aria-label": opts.title, "aria-busy": loading || undefined },
            query ? null : h("li", null, h("button", { type: "button", className: "uds-tile uds-new", "aria-label": opts.placeholder, title: opts.placeholder, onClick: () => setCreating(true) }, h(Svg, { name: "plus", size: 20 }))),
            ...visible.map((b) => h(Tile, {
              key: b.channel + "/" + b.id, title: b.title, icon: opts.icon, thumb: opts.thumb?.(b),
              meta: [b.tag, label(find(b.channel)) || "#" + b.channel.slice(0, 8), when(b.updatedAt)].filter(Boolean).join(" · "),
              onOpen: () => setOpen({ channel: b.channel, id: b.id }),
            }))),
          !loading && query && !visible.length ? h("p", { role: "status", className: "text-body-sm text-subtle" }, `Keine passenden ${opts.plural ?? opts.title}.`) : null,
          !loading && !query && !items.length && !error ? h(EmptyState, { icon: opts.icon, title: `Noch keine ${opts.plural ?? opts.title}`, description: opts.intro,
            action: h(Btn, { variant: "prominent", size: "sm", onClick: () => setCreating(true) }, opts.placeholder) }) : null),
        h(CreateDialog, { open: creating, opts, chans, onClose: () => setCreating(false), onCreated: (it) => { setCreating(false); setOpen({ channel: it.channel, id: it.id }); } }));
    };
  }

  // Anlegen: ein Dialog mit Titel und Kanal-Liste (wie „New doc“, nur mit Kanalwahl).
  function CreateDialog({ open, opts, chans, onClose, onCreated }) {
    const [title, setTitle] = React.useState("");
    // Mehrere Arten in einem Plugin (opts.arten: [{ id, name, hinweis? }]): die erste ist vorgewählt
    const [art, setArt] = React.useState(opts.arten?.[0]?.id);
    const [channel, setChannel] = React.useState("");
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    const formId = React.useId();
    React.useEffect(() => { if (open) { setTitle(""); setError(""); setArt(opts.arten?.[0]?.id); } }, [open]);
    async function submit(event) {
      event?.preventDefault?.();
      if (!channel) return setError("Bitte einen Kanal wählen.");
      setBusy(true); setError("");
      try { onCreated(await opts.create(channel, title.trim() || opts.placeholder, art)); }
      catch (e) { setError(String(e?.message ?? e)); } finally { setBusy(false); }
    }
    const body = h("form", { id: formId, onSubmit: submit, style: { display: "grid", gap: "var(--space-4, 16px)" } },
      h(FieldBox, { label: "Titel" }, h(TextInput, { value: title, placeholder: opts.placeholder, onValueChange: setTitle, maxLength: 120 })),
      opts.arten?.length > 1 ? h("fieldset", { style: { border: 0, margin: 0, padding: 0, display: "grid", gap: "var(--space-2, 8px)" } },
        h("legend", { className: "text-label", style: { padding: 0, marginBottom: "var(--space-2, 8px)" } }, "Art"),
        ...opts.arten.map((a) => h("label", { key: a.id, style: { display: "flex", gap: "8px", alignItems: "baseline", cursor: "pointer" } },
          h("input", { type: "radio", name: formId + "-art", value: a.id, checked: art === a.id, onChange: () => setArt(a.id) }),
          h("span", null, a.name, a.hinweis ? h("span", { className: "text-body-sm text-subtle", style: { display: "block" } }, a.hinweis) : null)))) : null,
      h("div", { style: { display: "grid", gap: "var(--space-2, 8px)" } },
        h("span", { className: "text-label" }, "Kanal"),
        h(ChannelList, { channels: chans, value: channel, onChange: (id) => { setChannel(id); setError(""); } })),
      error ? h("p", { role: "alert", className: "uds-error text-body-sm" }, error) : null);
    const actions = h(React.Fragment, null,
      h(Btn, { variant: "subtle", onClick: onClose, disabled: busy }, "Abbrechen"),
      h(Btn, { variant: "prominent", type: "submit", form: formId, loading: busy, disabled: !channel }, "Anlegen"));
    if (!ui?.Dialog) return open ? h("div", { role: "dialog", "aria-label": opts.placeholder, style: { ...card, cursor: "default", margin: "var(--space-4)" } }, body, h("div", { style: { display: "flex", gap: 8 } }, actions)) : null;
    return h(ui.Dialog, { open, onOpenChange: (o) => { if (!o) onClose(); }, title: opts.placeholder, description: opts.intro, actions, dismissOnOutsideClick: false, preventClose: busy }, open ? body : null);
  }

  // Tabler-Icon als data-URL (currentColor, Strich 2) wie die Buzz-Icons.
  return { h, ui, Btn, TextInput, FieldBox, card, muted, channels, label, hint, when, ChannelList, ChannelPicker, useFullscreen, ArtifactPage, Panel, Plain, Header, Body, IconBtn, Icon, Svg, Search, Tile, Badge, CountBadge, EmptyState };
}

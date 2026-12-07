// Gemeinsame Bausteine für UDS-Artefakt-Plugins: Buzz-Bedienelemente,
// Kanalliste wie die Seitenleiste, Vollbild, Seite mit Kanalwahl und Liste.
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

  // Kanal-Finder: Knopf öffnet einen Buzz-Dialog mit Suche und Sortierung.
  const SORTS = { recent: "Zuletzt aktiv", name: "Name A–Z" };
  function ChannelPicker({ channels: chans, value, onChange }) {
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [sort, setSort] = React.useState("recent");
    const [active, setActive] = React.useState(0);
    const selected = chans.find((c) => c.id === value);
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = chans
      .filter((c) => words.every((w) => (c.name + " " + hint(c)).toLowerCase().includes(w)))
      .sort(sort === "recent" ? (a, b) => (b.last - a.last) || a.name.localeCompare(b.name, "de") : (a, b) => (a.dm - b.dm) || a.name.localeCompare(b.name, "de"))
      .sort((a, b) => Boolean(b.special) - Boolean(a.special)); // Sondereinträge (z. B. „Alle Kanäle“) immer oben
    React.useEffect(() => { setActive(0); }, [query, sort, open]);
    const choose = (c) => { onChange(c.id); setOpen(false); setQuery(""); };
    const onKey = (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(i + 1, shown.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
      else if (e.key === "Enter" && shown[active]) { e.preventDefault(); choose(shown[active]); }
    };
    const row = (c, i) => h("button", {
      key: c.id, type: "button", role: "option", "aria-selected": c.id === value, onClick: () => choose(c), onMouseEnter: () => setActive(i),
      style: { textAlign: "left", display: "grid", gap: "1px", width: "100%", padding: "var(--space-2, 8px) var(--space-3, 12px)", border: 0, borderRadius: "var(--radius-control, 8px)", font: "inherit", color: "inherit", cursor: "pointer",
        background: i === active ? "var(--surface-hover, rgba(127,127,127,.14))" : "transparent" },
    }, h("span", { style: { fontWeight: c.id === value ? 600 : 500 } }, label(c) + (c.id === value ? "  ✓" : "")),
      h("span", { style: { ...muted, fontSize: "var(--text-body-sm, 13px)" } }, hint(c)));
    const body = h("div", { style: { display: "grid", gap: "var(--space-3, 12px)" }, onKeyDown: onKey },
      h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", alignItems: "center" } },
        h("div", { style: { flex: 1 } }, h(TextInput, { value: query, onValueChange: setQuery, placeholder: "Kanal suchen …", "aria-label": "Kanal suchen" })),
        ui?.Menu
          ? h(ui.Menu, { label: SORTS[sort], align: "end", items: Object.entries(SORTS).map(([k, v]) => ({ label: v, onSelect: () => setSort(k) })) })
          : h("select", { value: sort, onChange: (e) => setSort(e.target.value), "aria-label": "Sortierung" }, ...Object.entries(SORTS).map(([k, v]) => h("option", { key: k, value: k }, v)))),
      h("div", { role: "listbox", "aria-label": "Kanäle", style: { display: "grid", gap: "2px", maxHeight: "min(52vh, 420px)", overflowY: "auto", margin: "0 calc(-1 * var(--space-2, 8px))", padding: "0 var(--space-2, 8px)" } },
        ...shown.map(row),
        shown.length ? null : h("p", { style: { margin: "var(--space-2, 8px) 0", ...muted } }, "Kein Kanal passt zur Suche.")),
      h("span", { style: { ...muted, fontSize: "var(--text-body-sm, 13px)" } }, `${shown.filter((c) => !c.special).length} von ${chans.filter((c) => !c.special).length} Kanälen`));
    const button = h(Btn, { variant: "subtle", disabled: !chans.length, onClick: () => setOpen(true), "aria-label": "Kanal wählen" }, selected ? label(selected) : "Kanal wählen …");
    if (!ui?.Dialog) {
      return h("select", { value: value ?? "", onChange: (e) => onChange(e.target.value), "aria-label": "Kanal" },
        h("option", { value: "" }, "Kanal wählen …"), ...chans.map((c) => h("option", { key: c.id, value: c.id }, label(c) + (c.twin ? " (" + hint(c) + ")" : ""))));
    }
    return h(React.Fragment, null, button,
      h(ui.Dialog, { open, onOpenChange: (o) => { setOpen(o); if (!o) setQuery(""); }, title: "Kanal wählen", description: "Nur Kanäle, in denen du Mitglied bist. Archivierte erscheinen nicht.", dismissOnOutsideClick: true }, body));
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
      ? { position: "fixed", inset: 0, zIndex: 2147483000, display: "flex", flexDirection: "column", background: "var(--surface-base, Canvas)", color: "var(--text-primary, CanvasText)" }
      : { display: "flex", flexDirection: "column", height: "100%", minHeight: "70vh" };
    const button = h(Btn, { variant: "ghost", size: "sm", onClick: toggle, title: full ? "Vollbild beenden (Esc)" : "Vollbild" }, full ? "Vollbild beenden" : "Vollbild");
    return { full, style, button };
  }

  // Übersichtsseite: neu anlegen (Kanal + Titel) und Liste der vorhandenen.
  // opts: {title, intro, noun, placeholder, list(channelIds), create(channel, title), Open}
  function ArtifactPage(opts) {
    return function Page() {
      const [chans, setChans] = React.useState([]);
      const [channel, setChannel] = React.useState("");
      const [items, setItems] = React.useState([]);
      const [open, setOpen] = React.useState(null);
      const [error, setError] = React.useState("");
      const [busy, setBusy] = React.useState(false);
      const [newTitle, setNewTitle] = React.useState("");
      const load = React.useCallback(async () => {
        setError(""); setBusy(true);
        try {
          const cs = await channels();
          setChans(cs);
          setItems(await opts.list(cs.map((c) => c.id)));
        } catch (e) { setError(String(e?.message ?? e)); } finally { setBusy(false); }
      }, []);
      React.useEffect(() => { void load(); }, [load]);
      async function create(event) {
        event?.preventDefault?.();
        setError("");
        if (!channel) return setError("Bitte zuerst einen Kanal wählen.");
        setBusy(true);
        try {
          const it = await opts.create(channel, newTitle.trim() || opts.placeholder);
          setNewTitle("");
          setOpen({ channel: it.channel, id: it.id });
        } catch (e) { setError(String(e?.message ?? e)); } finally { setBusy(false); }
      }
      if (open) return h(opts.Open, { ...open, onBack: () => { setOpen(null); void load(); } });
      const find = (id) => chans.find((c) => c.id === id);
      const picker = h(ChannelPicker, { channels: chans, value: channel, onChange: setChannel });
      return h("section", { style: { padding: "var(--space-panel-inset, 24px)", display: "grid", gap: "var(--space-4, 16px)", maxWidth: "760px" } },
        h("div", { style: { display: "grid", gap: "var(--space-1, 4px)" } },
          h("h1", { style: { margin: 0, fontSize: "var(--text-title, 24px)", lineHeight: "var(--text-title--line-height, 1.3)", fontWeight: "var(--text-title--font-weight, 600)" } }, opts.title),
          h("p", { style: { margin: 0, ...muted } }, opts.intro)),
        h("form", { onSubmit: create, style: { ...card, cursor: "default", gap: "var(--space-3, 12px)" } },
          h("strong", null, "Neu: " + opts.noun),
          h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", flexWrap: "wrap", alignItems: "center" } }, h("span", { style: muted }, "in"), picker),
          h(FieldBox, { label: "Titel" }, h(TextInput, { value: newTitle, placeholder: opts.placeholder, onValueChange: setNewTitle, maxLength: 120 })),
          h("div", null, h(Btn, { type: "submit", variant: "prominent", disabled: !channel, loading: busy }, "Anlegen"))),
        error ? h("p", { role: "alert", style: { margin: 0, color: "var(--text-danger, #c00)" } }, error) : null,
        h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
          h("h2", { style: { margin: 0, fontSize: "var(--text-heading, 18px)", lineHeight: "var(--text-heading--line-height, 1.3)", fontWeight: "var(--text-heading--font-weight, 600)" } }, "Vorhanden"),
          h(Btn, { variant: "ghost", size: "sm", onClick: load, loading: busy }, "Aktualisieren")),
        !busy && !items.length ? h("p", { style: { margin: 0, ...muted } }, "Noch nichts angelegt.") : null,
        h("div", { style: { display: "grid", gap: "var(--space-2, 8px)" } },
          ...items.map((b) => h("button", { key: b.id, type: "button", style: card, onClick: () => setOpen({ channel: b.channel, id: b.id }) },
            h("strong", null, b.title),
            h("span", { style: { ...muted, fontSize: "var(--text-body-sm, 13px)" } }, `${label(find(b.channel)) || b.channel.slice(0, 8)} · ${new Date(b.updatedAt * 1000).toLocaleString("de-DE")}`)))));
    };
  }

  // Tabler-Icon als data-URL (currentColor, Strich 2) wie die Buzz-Icons.
  return { h, ui, Btn, TextInput, FieldBox, card, muted, channels, label, hint, ChannelPicker, useFullscreen, ArtifactPage };
}

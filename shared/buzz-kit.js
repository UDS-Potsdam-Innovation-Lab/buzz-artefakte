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
      return { id: c.id, dm, name: dm ? (c.participants?.length ? c.participants.map(personName).join(", ") : "Notizen an mich") : c.name };
    }).sort((a, b) => (a.dm - b.dm) || a.name.localeCompare(b.name, "de"));
  }
  const label = (c) => (c ? (c.dm ? "" : "#") + c.name : "");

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
      const picker = ui?.Menu
        ? h(ui.Menu, { label: channel ? label(find(channel)) : "Kanal wählen", disabled: !chans.length, items: chans.map((c) => ({ label: label(c), onSelect: () => setChannel(c.id) })) })
        : h("select", { value: channel, onChange: (e) => setChannel(e.target.value), "aria-label": "Kanal" },
            h("option", { value: "" }, "Kanal wählen …"), ...chans.map((c) => h("option", { key: c.id, value: c.id }, label(c))));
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
  return { h, ui, Btn, TextInput, FieldBox, card, muted, channels, label, useFullscreen, ArtifactPage };
}

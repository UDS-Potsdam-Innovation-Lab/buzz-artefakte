// Foliensätze v2: Presentons Editor (vendor/presenton) + Speicherung nach dem Docs-Muster (deck-store.js).
// Die Folien selbst rendert Presentons Konva-Oberfläche in eigenen React-Wurzeln (mountSlide);
// alles Drumherum (Liste, Leiste, Teilen, Verlauf, Präsentieren) nutzt das React der Buzz-App.
import { createDeckStore, slideFromLayout, cleanDeck, newSlideId, ACCESS } from "./deck-store.js";
import { mountSlide, bridge, SLIDE_W, SLIDE_H } from "./presenton/editor";
import { listTemplates, loadTemplate } from "./presenton/assets";

export const TEMPLATE_BASE = "https://raw.githubusercontent.com/janrenz/buzz-folien-vorlagen/main";
const PLUGIN = "uds.slides";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export const presentationLink = (d) => `buzz://plugin?id=${PLUGIN}&page=main&route.view=p&route.channel=${d.channel}&route.id=${d.id}`;
export const routeOfV2 = (p) => (p && typeof p === "object" && p.view === "p" && UUID.test(p.channel ?? "") && UUID.test(p.id ?? "") ? p : null);
const SAVE_DELAY = 1200;
const ROLE_TEXT = { owner: "Besitzer:in", admin: "Darf teilen", edit: "Bearbeiten", read: "Nur lesen" };

export function setupV2(ctx, kit, getSession) {
  const React = ctx.react;
  const { h, Btn, TextInput, FieldBox } = kit;
  const store = createDeckStore(getSession);
  const errText = (e) => String(e?.message ?? e);

  bridge.assetBase = TEMPLATE_BASE;
  if (ctx.host?.requestBytes) {
    bridge.fetchBytes = async (url) => {
      const r = await ctx.host.requestBytes({ url, maxBytes: 16 * 1024 * 1024, timeoutMs: 30000 });
      if (r.status !== 200) throw new Error(`Vorlagen-Datei nicht gefunden (${r.status})`);
      return r.body;
    };
  }

  // ---------- Eine Presenton-Folie in eigener React-Wurzel ----------
  function PSlide({ template, slide, scale, edit = false, onChange }) {
    const ref = React.useRef(null);
    const handle = React.useRef(null);
    const emitted = React.useRef(null);
    const change = React.useRef(onChange);
    change.current = onChange;
    const [tpl, setTpl] = React.useState(null);
    React.useEffect(() => { let on = true; loadTemplate(template).then((t) => on && setTpl(t)).catch(() => on && setTpl({ fonts: {} })); return () => { on = false; }; }, [template]);
    const props = () => ({
      layout: slide.ui, edit, scale, slideId: slide.id, index: 0, fonts: tpl?.fonts,
      onChange: edit ? (l) => { emitted.current = l; change.current?.(l); } : undefined,
    });
    React.useEffect(() => {
      if (!tpl || !ref.current) return undefined;
      bridge.template = template;
      handle.current = mountSlide(ref.current, props());
      return () => { handle.current?.destroy(); handle.current = null; };
    }, [tpl, slide.id, edit]);
    React.useEffect(() => {
      // Eigene Änderungen nicht zurückspielen (würde die laufende Bearbeitung stören), fremde schon.
      if (handle.current && slide.ui !== emitted.current) { bridge.template = template; handle.current.update(props()); }
    }, [slide.ui, scale]);
    return h("div", { ref, className: "uds-sl-host", style: { width: SLIDE_W * scale, height: SLIDE_H * scale, background: "#fff" } });
  }
  // Breite eines Elements, das erst später erscheint (Callback-Ref statt useRef).
  function useWidth() {
    const [el, setEl] = React.useState(null);
    const [w, setW] = React.useState(0);
    React.useLayoutEffect(() => {
      if (!el) return undefined;
      const ro = new ResizeObserver(([e]) => setW(Math.floor(e.contentRect.width)));
      ro.observe(el);
      return () => ro.disconnect();
    }, [el]);
    return [setEl, w];
  }

  // ---------- Vorlagen- und Layout-Auswahl ----------
  function LayoutPicker({ template, onPick, onClose }) {
    const [tpl, setTpl] = React.useState(null);
    const [error, setError] = React.useState("");
    React.useEffect(() => { loadTemplate(template).then(setTpl).catch((e) => setError(errText(e))); }, [template]);
    return h("div", { role: "dialog", "aria-label": "Folie hinzufügen", className: "uds-sl-picker" },
      h("div", { className: "uds-sl-row", style: { justifyContent: "space-between" } }, h("strong", null, "Layout wählen"), h(kit.IconBtn, { icon: "x", label: "Schließen", onClick: onClose })),
      error ? h("p", { role: "alert", className: "uds-error" }, error) : null,
      !tpl ? h("p", { role: "status", className: "text-body-sm text-subtle" }, "Vorlage lädt …") :
        h("div", { className: "uds-sl-grid" }, ...tpl.layouts.map((l) => h("button", { key: l.id, type: "button", className: "uds-sl-pick", title: l.id, onClick: () => onPick(l) },
          h(PSlide, { template, slide: { id: "pick-" + l.id, ui: l }, scale: 200 / SLIDE_W }),
          h("span", null, l.id.replace(/_/g, " "))))));
  }
  function TemplatePicker({ onPick, busy }) {
    const [list, setList] = React.useState(null);
    const [error, setError] = React.useState("");
    React.useEffect(() => { listTemplates().then(setList).catch((e) => setError(errText(e))); }, []);
    if (error) return h("p", { role: "alert", className: "uds-error" }, "Vorlagen nicht erreichbar: ", error);
    if (!list) return h("p", { role: "status", className: "text-body-sm text-subtle" }, "Vorlagen laden …");
    return h("div", { className: "uds-sl-grid" }, ...list.map((t) => h(TemplateTile, { key: t.id, t, busy, onPick })));
  }
  function TemplateTile({ t, busy, onPick }) {
    const [first, setFirst] = React.useState(null);
    React.useEffect(() => { loadTemplate(t.id).then((x) => setFirst(x.layouts[0])).catch(() => {}); }, [t.id]);
    return h("button", { type: "button", className: "uds-sl-pick", disabled: busy, onClick: () => onPick(t.id) },
      first ? h(PSlide, { template: t.id, slide: { id: "tpl-" + t.id, ui: first }, scale: 220 / SLIDE_W }) : h("span", { style: { width: 220, height: 124, display: "block" } }),
      h("span", null, t.name));
  }

  // ---------- Präsentieren ----------
  function Show({ d, start = 0, onClose }) {
    const [i, setI] = React.useState(start);
    const [notes, setNotes] = React.useState(false);
    const [size, setSize] = React.useState({ w: innerWidth, h: innerHeight });
    const ref = React.useRef(null);
    const n = d.deck.slides.length;
    React.useEffect(() => {
      const r = () => setSize({ w: innerWidth, h: innerHeight });
      addEventListener("resize", r);
      ref.current?.focus();
      ref.current?.requestFullscreen?.().catch(() => {});
      return () => { removeEventListener("resize", r); if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); };
    }, []);
    const key = (e) => {
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { setI((x) => Math.min(n - 1, x + 1)); e.preventDefault(); }
      else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { setI((x) => Math.max(0, x - 1)); e.preventDefault(); }
      else if (e.key === "Escape") onClose();
      else if (e.key === "n") setNotes((x) => !x);
    };
    const slide = d.deck.slides[i];
    const scale = Math.min(size.w / SLIDE_W, size.h / SLIDE_H);
    return h("div", { ref, tabIndex: -1, className: "uds-sl-show", role: "dialog", "aria-label": "Präsentation", onKeyDown: key },
      slide ? h(PSlide, { key: slide.id, template: d.deck.template, slide, scale }) : null,
      notes && slide?.notes ? h("div", { className: "uds-sl-notes" }, slide.notes) : null,
      h("div", { className: "uds-sl-showbar" },
        h("button", { type: "button", onClick: () => setI(Math.max(0, i - 1)), "aria-label": "Zurück" }, "‹"),
        h("span", null, `${i + 1} / ${n}`),
        h("button", { type: "button", onClick: () => setI(Math.min(n - 1, i + 1)), "aria-label": "Weiter" }, "›"),
        h("button", { type: "button", onClick: () => setNotes(!notes) }, "Notizen"),
        h("button", { type: "button", onClick: onClose }, "Beenden")));
  }

  // ---------- Teilen ----------
  function ShareDialog({ d, onClose }) {
    const [state, setState] = React.useState(null);
    const [who, setWho] = React.useState("");
    const [access, setAccess] = React.useState("edit");
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    const profiles = getSession()?.profiles;
    const nameOf = (pk) => profiles?.snapshot?.()?.get?.(pk)?.displayName || profiles?.snapshot?.()?.get?.(pk)?.name || pk.slice(0, 10) + "…";
    const load = () => store.sharing(d).then(setState).catch((e) => setError(errText(e)));
    React.useEffect(() => { void load(); }, [d.channel]);
    const run = async (pk, acc) => {
      setBusy(true); setError("");
      try { setState(await store.share(d, pk, acc)); setWho(""); } catch (e) { setError(errText(e)); } finally { setBusy(false); }
    };
    const key = () => {
      const v = who.trim();
      if (/^[0-9a-f]{64}$/.test(v)) return v;
      const hit = [...(profiles?.snapshot?.()?.entries?.() ?? [])].find(([, p]) => [p?.displayName, p?.name].some((x) => x && x.toLowerCase() === v.toLowerCase()));
      return hit?.[0];
    };
    const people = state ? Object.entries(state.roles) : [];
    return h("div", { role: "dialog", "aria-label": "Foliensatz teilen", className: "uds-sl-picker" },
      h("div", { className: "uds-sl-row", style: { justifyContent: "space-between" } }, h("strong", null, "Teilen"), h(kit.IconBtn, { icon: "x", label: "Schließen", onClick: onClose })),
      h("p", { className: "text-body-sm text-subtle", style: { margin: 0 } }, "Neue Foliensätze sind privat. Nur Personen in dieser Liste sehen ihn; ein Link allein gibt keinen Zugriff."),
      error ? h("p", { role: "alert", className: "uds-error" }, error) : null,
      !state ? h("p", { role: "status" }, "Lädt …") : h("ul", { className: "uds-sl-people" }, ...people.map(([pk, role]) => {
        const acc = role === "owner" ? "owner" : role === "admin" ? "admin" : role === "guest" ? "read" : "edit";
        return h("li", { key: pk }, h("span", null, nameOf(pk)),
          acc === "owner" || !state.canShare || pk === getSession()?.viewer ? h("span", { className: "text-body-sm text-subtle" }, ROLE_TEXT[acc]) :
            h("span", { className: "uds-sl-row" },
              h("select", { "aria-label": "Freigabe für " + nameOf(pk), value: acc, disabled: busy, onChange: (e) => run(pk, e.target.value) },
                ...Object.keys(ACCESS).map((a) => h("option", { key: a, value: a }, ROLE_TEXT[a]))),
              h(kit.IconBtn, { icon: "x", label: "Entfernen", disabled: busy, onClick: () => run(pk, "remove") })));
      })),
      state?.canShare ? h("form", { className: "uds-sl-row", onSubmit: (e) => { e.preventDefault(); const k = key(); if (!k) setError("Person nicht gefunden. Gib den Namen oder den Schlüssel (hex) ein."); else void run(k, access); } },
        h(TextInput, { value: who, onValueChange: setWho, placeholder: "Name oder Schlüssel", "aria-label": "Person" }),
        h("select", { "aria-label": "Freigabe", value: access, onChange: (e) => setAccess(e.target.value) }, ...Object.keys(ACCESS).map((a) => h("option", { key: a, value: a }, ROLE_TEXT[a]))),
        h(Btn, { type: "submit", size: "sm", variant: "prominent", disabled: busy || !who.trim() }, "Hinzufügen")) : null);
  }

  // ---------- Verlauf ----------
  function HistoryDialog({ d, onRestore, onClose }) {
    const [list, setList] = React.useState(null);
    const [error, setError] = React.useState("");
    React.useEffect(() => { store.history(d).then(setList).catch((e) => setError(errText(e))); }, [d.revision]);
    const back = async (r) => { try { const full = await store.revision(d, r.revision); if (full) onRestore(full.deck, full.title); } catch (e) { setError(errText(e)); } };
    return h("div", { role: "dialog", "aria-label": "Verlauf", className: "uds-sl-picker" },
      h("div", { className: "uds-sl-row", style: { justifyContent: "space-between" } }, h("strong", null, "Verlauf"), h(kit.IconBtn, { icon: "x", label: "Schließen", onClick: onClose })),
      error ? h("p", { role: "alert", className: "uds-error" }, error) : null,
      !list ? h("p", { role: "status" }, "Lädt …") : h("ul", { className: "uds-sl-people" }, ...list.map((r, k) => h("li", { key: r.revision },
        h("span", null, `${kit.when(r.updatedAt)} · ${r.deleted ? "in den Papierkorb" : r.count + " Folien"}`),
        k === 0 || r.deleted ? h("span", { className: "text-body-sm text-subtle" }, k === 0 ? "aktuell" : "") : h(Btn, { size: "sm", onClick: () => back(r) }, "Wiederherstellen")))));
  }

  // ---------- Editor ----------
  function Editor({ channel, id, onBack }) {
    const [d, setD] = React.useState(null);
    const [error, setError] = React.useState("");
    const [cur, setCur] = React.useState(0);
    const [status, setStatus] = React.useState("");
    const [dialog, setDialog] = React.useState(null);
    const [show, setShow] = React.useState(false);
    const [canEdit, setCanEdit] = React.useState(true);
    const pending = React.useRef(null);
    const timer = React.useRef(0);
    const saving = React.useRef(Promise.resolve());
    const [stageRef, stageW] = useWidth();

    React.useEffect(() => {
      const ac = new AbortController();
      store.get(channel, id, ac.signal).then((x) => { if (!x) setError("Foliensatz nicht gefunden oder nicht für dich freigegeben."); else setD(x); }).catch((e) => setError(errText(e)));
      store.sharing({ channel, id }, ac.signal).then((s) => setCanEdit(s.me && s.me !== "read")).catch(() => {});
      return () => ac.abort();
    }, [channel, id]);

    const flush = React.useCallback(() => {
      clearTimeout(timer.current);
      const job = pending.current;
      if (!job) return saving.current;
      pending.current = null;
      setStatus("Speichert …");
      saving.current = saving.current.then(async () => {
        try {
          const out = await store.save(job.base, job.deck, undefined, job.title);
          setD((prev) => ({ ...out, deck: prev && !pending.current && !out.merged ? prev.deck : out.deck }));
          setStatus(out.merged ? "Gespeichert (mit Änderungen anderer zusammengeführt)" : "Gespeichert");
        } catch (e) { setStatus(""); setError("Speichern fehlgeschlagen: " + errText(e)); }
      });
      return saving.current;
    }, []);
    React.useEffect(() => () => { void flush(); }, [flush]);
    const change = (fn, title) => {
      setD((prev) => {
        const deck = cleanDeck(fn(structuredClone(prev.deck)));
        pending.current = { base: pending.current?.base ?? prev, deck, title: title ?? pending.current?.title ?? prev.title };
        clearTimeout(timer.current);
        timer.current = setTimeout(() => void flush(), SAVE_DELAY);
        setStatus("Ungespeichert");
        return { ...prev, deck, ...(title !== undefined ? { title } : {}) };
      });
    };

    if (error && !d) return h(kit.Plain, { label: "Folien" }, h(kit.Header, { title: "Folien", onBack }), h(kit.Body, null, h("p", { role: "alert", className: "uds-error" }, error)));
    if (!d) return h(kit.Plain, { label: "Folien" }, h(kit.Header, { title: "Folien", onBack }), h(kit.Body, null, h("p", { role: "status" }, "Lädt …")));
    const slides = d.deck.slides;
    const at = Math.min(cur, Math.max(0, slides.length - 1));
    const slide = slides[at];
    const scale = stageW ? Math.min((stageW - 48) / SLIDE_W, 1) : 0;
    const move = (k, dir) => change((deck) => { const j = k + dir; if (j < 0 || j >= deck.slides.length) return deck; [deck.slides[k], deck.slides[j]] = [deck.slides[j], deck.slides[k]]; return deck; });

    return h(kit.Plain, { label: d.title, full: true },
      h("div", { className: "uds-sl-bar" },
        onBack ? h(kit.IconBtn, { icon: "back", label: "Zurück", onClick: async () => { await flush(); onBack(); } }) : null,
        h("input", { className: "uds-sl-name", "aria-label": "Titel", value: d.title, disabled: !canEdit, onChange: (e) => change((x) => x, e.target.value) }),
        h("span", { className: "text-body-sm text-subtle", role: "status" }, canEdit ? status : "Nur lesen"),
        h("span", { style: { flex: 1 } }),
        h(Btn, { size: "sm", onClick: () => setDialog("share") }, "Teilen"),
        h(Btn, { size: "sm", onClick: () => setDialog("history") }, "Verlauf"),
        h(Btn, { size: "sm", variant: "prominent", disabled: !slides.length, onClick: async () => { await flush(); setShow(true); } }, "Präsentieren")),
      error ? h("p", { role: "alert", className: "uds-error", style: { margin: "8px 16px" } }, error, " ", h(Btn, { size: "sm", onClick: () => setError("") }, "OK")) : null,
      h("div", { className: "uds-sl-editor" },
        h("nav", { className: "uds-sl-rail", "aria-label": "Folien" },
          ...slides.map((s, k) => h("button", { key: s.id, type: "button", className: "uds-sl-thumb", "aria-current": k === at, "aria-label": `Folie ${k + 1}`, onClick: () => setCur(k) },
            h("span", null, k + 1), h(PSlide, { template: d.deck.template, slide: s, scale: 140 / SLIDE_W }))),
          canEdit ? h(Btn, { size: "sm", onClick: () => setDialog("add") }, "+ Folie") : null),
        h("div", { ref: stageRef, className: "uds-sl-stage" },
          slide && scale ? h(PSlide, { key: slide.id, template: d.deck.template, slide, scale, edit: canEdit,
            onChange: (ui) => change((deck) => { const s = deck.slides.find((x) => x.id === slide.id); if (s) s.ui = ui; return deck; }) })
            : !slides.length ? h(kit.EmptyState, { title: "Noch keine Folien", description: "Füge links eine Folie hinzu." }) : null),
        h("aside", { className: "uds-sl-side", "aria-label": "Folie" },
          slide ? h(FieldBox, { label: "Sprechernotizen" }, h("textarea", { rows: 6, value: slide.notes ?? "", disabled: !canEdit,
            onChange: (e) => { const v = e.target.value; change((deck) => { const s = deck.slides.find((x) => x.id === slide.id); if (s) s.notes = v; return deck; }); } })) : null,
          slide && canEdit ? h("div", { className: "uds-sl-row" },
            h(Btn, { size: "sm", disabled: at === 0, onClick: () => { move(at, -1); setCur(at - 1); } }, "Nach oben"),
            h(Btn, { size: "sm", disabled: at === slides.length - 1, onClick: () => { move(at, 1); setCur(at + 1); } }, "Nach unten"),
            h(Btn, { size: "sm", onClick: () => { change((deck) => { deck.slides.splice(at + 1, 0, { ...structuredClone(slide), id: newSlideId() }); return deck; }); setCur(at + 1); } }, "Duplizieren"),
            h(Btn, { size: "sm", onClick: () => { change((deck) => { deck.slides.splice(at, 1); return deck; }); setCur(Math.max(0, at - 1)); } }, "Löschen")) : null,
          h("p", { className: "text-body-sm text-subtle" }, `Vorlage: ${d.deck.template} · ${slides.length} Folien`),
          canEdit ? h(Btn, { size: "sm", onClick: async () => { await flush(); if (confirm("Foliensatz in den Papierkorb legen?")) { try { await store.trash(d); onBack?.(); } catch (e) { setError(errText(e)); } } } }, "In den Papierkorb") : null)),
      dialog === "add" ? h(LayoutPicker, { template: d.deck.template, onClose: () => setDialog(null), onPick: (l) => { change((deck) => { deck.slides.splice(at + 1, 0, slideFromLayout(l)); return deck; }); setCur(slides.length ? at + 1 : 0); setDialog(null); } }) : null,
      dialog === "share" ? h(ShareDialog, { d, onClose: () => setDialog(null) }) : null,
      dialog === "history" ? h(HistoryDialog, { d, onClose: () => setDialog(null), onRestore: (deck, title) => { change(() => deck, title); setDialog(null); } }) : null,
      show ? h(Show, { d, start: at, onClose: () => setShow(false) }) : null);
  }

  // ---------- Übersicht ----------
  function Overview({ onOpen, legacy }) {
    const [list, setList] = React.useState(null);
    const [trash, setTrash] = React.useState(false);
    const [error, setError] = React.useState("");
    const [creating, setCreating] = React.useState(false);
    const [busy, setBusy] = React.useState(false);
    const load = React.useCallback(() => { setList(null); store.list({ trash }).then(setList).catch((e) => { setError(errText(e)); setList([]); }); }, [trash]);
    React.useEffect(() => { void load(); }, [load]);
    const create = async (template) => {
      setBusy(true); setError("");
      try {
        const t = await loadTemplate(template);
        const d = await store.create({ title: "Neuer Foliensatz", deck: { template, slides: [slideFromLayout(t.layouts[0])] } });
        onOpen(d);
      } catch (e) { setError(errText(e)); } finally { setBusy(false); }
    };
    const me = getSession()?.viewer;
    return h(kit.Plain, { label: "Folien" },
      h(kit.Body, { wide: true },
        h("div", { className: "uds-sl-row" },
          h(Btn, { size: "sm", variant: "prominent", onClick: () => setCreating(!creating) }, creating ? "Abbrechen" : "Neuer Foliensatz"),
          h(Btn, { size: "sm", pressed: trash, onClick: () => setTrash(!trash) }, trash ? "Zurück zur Liste" : "Papierkorb"),
          h(kit.IconBtn, { icon: "refresh", label: "Aktualisieren", onClick: load }),
          legacy ? h(Btn, { size: "sm", variant: "ghost", onClick: legacy }, "Ältere Foliensätze (pro Kanal)") : null),
        creating ? h("section", { "aria-label": "Vorlage wählen" }, h("h2", null, "Vorlage wählen"), h(TemplatePicker, { busy, onPick: create })) : null,
        error ? h("p", { role: "alert", className: "uds-error" }, error) : null,
        list === null ? h("p", { role: "status", className: "text-body-sm text-subtle" }, "Lädt …")
          : list.length ? h("ul", { className: "uds-grid", "aria-label": trash ? "Papierkorb" : "Foliensätze" }, ...list.map((d) => h(kit.Tile, {
            key: d.id, title: d.title,
            thumb: d.preview?.slides?.[0] ? h(PSlide, { template: d.preview.template, slide: d.preview.slides[0], scale: 220 / SLIDE_W }) : null,
            meta: `${d.count} Folien · ${kit.when(d.updatedAt)}${d.creator && d.creator !== me ? " · geteilt" : ""}`,
            onOpen: trash ? async () => { try { await store.restore(d); load(); } catch (e) { setError(errText(e)); } } : () => onOpen(d),
          })))
            : h(kit.EmptyState, { title: trash ? "Papierkorb ist leer" : "Noch keine Foliensätze", description: trash ? "" : "Neue Foliensätze sind privat. Über „Teilen“ holst du andere dazu." })));
  }

  return { store, Editor, Overview, PSlide };
}

export const V2_CSS = `
.uds-sl-picker{position:fixed;inset:auto 24px 24px auto;z-index:1000;width:min(720px,calc(100vw - 48px));max-height:min(80vh,720px);overflow:auto;display:flex;flex-direction:column;gap:var(--space-3);padding:var(--space-4);background:var(--surface-raised,var(--background,#fff));border:1px solid var(--border-standard);border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.25)}
.uds-sl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:var(--space-3)}
.uds-sl-pick{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:6px;justify-items:start;font-size:12px;color:var(--text-metadata)}
.uds-sl-pick .uds-sl-host{border-radius:6px;outline:1px solid var(--border-standard)}
.uds-sl-pick:hover .uds-sl-host,.uds-sl-pick:focus-visible .uds-sl-host{outline:2px solid var(--affordance-accent-prominent)}
.uds-sl-people{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.uds-sl-people li{display:flex;justify-content:space-between;align-items:center;gap:8px}
.uds-thumb .uds-sl-host{pointer-events:none}
`;

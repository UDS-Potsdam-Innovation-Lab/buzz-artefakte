// UDS Folien: Foliensätze pro Kanal (NIP-AR-Artefakte), bearbeiten direkt auf der Folie,
// Präsentieren (Vollbild), eigenes Fenster / HTML-Datei, Export als PowerPoint.
// Agents legen Foliensätze mit eigenem Schlüssel an und ändern sie (slides_*).
import { createStore, LAYOUTS, THEMES, cleanSlide, cleanDeck, findDeck, newSlideId, starterDeck } from "./store.js";
import { slideHtml, slideCss, deckHtml, themeOf, W, H } from "./render.js";
import { buzzKit, ensureStyle } from "../../shared/buzz-kit.js";
import { setupV2, routeOfV2, V2_CSS, PRESENTATION_TARGET, PRESENTATION_LINK, PRESENTATION_LINK_MD } from "./v2.js";

export const inject = ["react", "pages", "panels", "agents", "relay", "conversation", "host"];

const PLUGIN = "uds.slides";
const TARGET = /^uds-slides:([0-9a-f-]{36})(?::([0-9a-f-]{36}))?$/;
const targetOf = (channel, id) => `uds-slides:${channel}${id ? ":" + id : ""}`;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export const deckLink = (d) => `buzz://plugin?id=${PLUGIN}&page=main&route.view=deck&route.channel=${d.channel}&route.id=${d.id}`;
const LINK = /buzz:\/\/plugin\/?\?id=uds\.slides&page=main&route\.view=deck&route\.channel=([0-9a-f-]{36})&route\.id=([0-9a-f-]{36})/;
const LINK_MD = /\[([^\]]*)\]\((buzz:\/\/plugin\/?\?id=uds\.slides&page=main&route\.view=deck&route\.channel=[0-9a-f-]{36}&route\.id=[0-9a-f-]{36})\)/g;
// Tabler "presentation" (currentColor, Strich 2).
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 4l18 0"/><path d="M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-10"/><path d="M12 16l0 4"/><path d="M9 20l6 0"/><path d="M8 12l3 -3l2 2l3 -3"/></svg>';
const ICON = "data:image/svg+xml," + encodeURIComponent(SVG);
const PLAY = ["M7 4v16l13 -8z"];
const PH = { title: "Titel", subtitle: "Untertitel", body: "Punkte, eine Zeile pro Punkt", left: "Linke Spalte", right: "Rechte Spalte", caption: "Bildunterschrift", quote: "Zitat", author: "Quelle", stat: "42 %", label: "Was die Zahl bedeutet" };
const LIST_FIELDS = new Set(["body", "left", "right"]);
const MULTI = new Set(["body", "left", "right", "subtitle", "quote"]);

const CSS = `
.uds-sl-host{display:block;position:relative;overflow:hidden;flex:none}
.uds-sl-editor{flex:1;min-height:0;display:grid;grid-template-columns:184px minmax(0,1fr) 260px;gap:0}
.uds-sl-rail{overflow:auto;padding:var(--space-3);display:flex;flex-direction:column;gap:var(--space-2);border-inline-end:1px solid var(--border-standard)}
.uds-sl-thumb{all:unset;box-sizing:border-box;display:grid;grid-template-columns:18px 1fr;gap:6px;align-items:start;cursor:pointer;border-radius:var(--radius-row);padding:4px}
.uds-sl-thumb>span{font-size:11px;color:var(--text-metadata);text-align:right;padding-top:2px}
.uds-sl-thumb .uds-sl-host{border-radius:6px;outline:1px solid var(--border-standard)}
.uds-sl-thumb[aria-current=true] .uds-sl-host{outline:2px solid var(--affordance-accent-prominent)}
.uds-sl-thumb:focus-visible{outline:2px solid var(--text-standard)}
.uds-sl-thumb[data-drop]{box-shadow:0 -3px 0 var(--affordance-accent-prominent)}
.uds-sl-stage{min-width:0;min-height:0;overflow:auto;display:flex;align-items:center;justify-content:center;padding:var(--space-4);background:var(--affordance-subtle)}
.uds-sl-stage .uds-sl-host{box-shadow:var(--shadow-md, 0 4px 20px rgba(0,0,0,.15));border-radius:8px}
.uds-sl-side{overflow:auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4);border-inline-start:1px solid var(--border-standard)}
.uds-sl-side textarea,.uds-sl-side input[type=url]{width:100%;box-sizing:border-box;font:inherit;font-size:var(--text-body-sm);color:var(--text-standard);background:var(--surface-input, transparent);border:1px solid var(--border-standard);border-radius:var(--radius-control, 8px);padding:8px 10px;resize:vertical}
.uds-sl-side textarea.code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px}
.uds-sl-row{display:flex;gap:var(--space-1);flex-wrap:wrap;align-items:center}
.uds-sl-bar{display:flex;gap:var(--space-2);align-items:center;flex-wrap:wrap;padding:var(--space-3) var(--space-4);border-block-end:1px solid var(--border-standard)}
.uds-sl-name{flex:1 1 200px;min-width:120px;max-width:420px}
.uds-sl-show{position:fixed;inset:0;z-index:2147483600;background:#000;display:flex;align-items:center;justify-content:center;outline:none}
.uds-sl-show .uds-sl-host{box-shadow:none}
.uds-sl-showbar{position:absolute;left:0;right:0;bottom:0;display:flex;gap:8px;align-items:center;justify-content:center;padding:12px;color:#ddd;font-size:14px;opacity:0;transition:opacity .2s;background:linear-gradient(transparent,rgba(0,0,0,.7))}
.uds-sl-show:hover .uds-sl-showbar,.uds-sl-show:focus-within .uds-sl-showbar{opacity:1}
.uds-sl-showbar button{all:unset;cursor:pointer;background:rgba(255,255,255,.14);color:#fff;border-radius:8px;padding:6px 12px}
.uds-sl-showbar button:focus-visible{outline:2px solid #fff}
.uds-sl-notes{position:absolute;left:16px;right:16px;bottom:60px;max-height:30vh;overflow:auto;background:rgba(0,0,0,.82);color:#eee;padding:12px 16px;border-radius:10px;white-space:pre-wrap;font-size:16px}
@media (max-width: 900px){.uds-sl-editor{grid-template-columns:120px minmax(0,1fr)}.uds-sl-side{grid-column:1/-1;border-inline-start:0;border-block-start:1px solid var(--border-standard)}}
`;
// Zusätzliche Regeln im Schatten-DOM einer bearbeitbaren Folie.
export const SLIDES_CSS = CSS + V2_CSS;
const HINT_CSS = `[data-field]:empty::before{content:attr(data-ph);opacity:.35}`;
const EDIT_CSS = `
[data-field]{cursor:text}
[data-field]:hover{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 50%,transparent)}
[data-field][contenteditable]{box-shadow:0 0 0 6px var(--accent);background:color-mix(in srgb,var(--accent) 7%,transparent);white-space:pre-wrap;cursor:text}
[data-field]:empty::before{content:attr(data-ph);opacity:.35;pointer-events:none}
`;

export function apply(ctx) {
  const React = ctx.react;
  const kit = buzzKit(ctx);
  const { h, ui, Btn, TextInput, FieldBox } = kit;
  const session = () => ctx.relay.snapshot()?.session;
  const store = createStore(session);
  const errText = (e) => String(e?.message ?? e);
  ensureStyle("uds-slides-css", SLIDES_CSS);

  // Agents lesen und signieren mit dem eigenen Schlüssel (client.query/client.publish), wie im Kalender.
  const agentSession = (client) => {
    if (!client?.publish || !client?.query) return (ctx.agents.relay?.(client?.key)?.snapshot() ?? ctx.relay.snapshot())?.session;
    const owner = ctx.relay.snapshot()?.session;
    const post = (channel, text, root) => client.publish({ kind: 9, created_at: Math.floor(Date.now() / 1000), content: text,
      tags: [["h", channel], ...(root ? [["e", root, "", "reply"]] : [])] });
    return {
      viewer: client.pubkey, channels: owner?.channels, profiles: owner?.profiles,
      snapshotRead: (filters) => client.query(filters),
      configArtifactWriter: { sign: async (t) => t, publish: (t) => client.publish(t) },
      messages: { send: (c, text) => post(c, text), reply: (c, root, text) => post(c, text, root) },
    };
  };
  const agentStore = (client) => createStore(() => agentSession(client));

  // ---------- Eine Folie im Schatten-DOM (CSS isoliert, auch für freie HTML-Folien) ----------
  function SlideView({ deck, slide, width, maxHeight, editable, hints, onEdit, onFocusField }) {
    const host = React.useRef(null);
    const editing = React.useRef(null);
    const [, setTick] = React.useState(0);
    const scale = Math.min(width / W, maxHeight ? maxHeight / H : Infinity);
    const css = React.useMemo(() => slideCss(themeOf(deck)) + (editable ? EDIT_CSS : hints ? HINT_CSS : ""), [deck?.theme, editable, hints]);
    const html = slideHtml(deck, slide);
    React.useLayoutEffect(() => {
      const el = host.current;
      if (!el) return;
      const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
      if (editing.current && editing.current.isConnected && editing.current.getRootNode() === root) return; // nicht unter dem Cursor neu zeichnen
      root.innerHTML = `<style>${css}</style><div style="transform:scale(${scale});transform-origin:0 0;width:${W}px;height:${H}px">${html}</div>`;
      if (editable || hints) for (const f of root.querySelectorAll("[data-field]")) f.dataset.ph = PH[f.dataset.field] ?? "";
      if (editable) for (const f of root.querySelectorAll("[data-field]")) { f.tabIndex = 0; f.setAttribute("role", "textbox"); f.setAttribute("aria-label", PH[f.dataset.field] ?? f.dataset.field); }
    });
    React.useEffect(() => {
      const el = host.current;
      if (!editable || !el) return undefined;
      const root = el.shadowRoot;
      const caretEnd = (f) => {
        try { const r = document.createRange(); r.selectNodeContents(f); r.collapse(false); const sel = root.getSelection?.() ?? window.getSelection(); sel?.removeAllRanges(); sel?.addRange(r); } catch { /* Schreibmarke optional */ }
      };
      // pointer: Klick setzt die Schreibmarke selbst (Standardverhalten, auch in WebKit im Schatten-DOM).
      const start = (f, pointer) => {
        if (!f || f.isContentEditable) return;
        const name = f.dataset.field;
        editing.current = f;
        f.textContent = slide[name] ?? "";
        try { f.contentEditable = "plaintext-only"; } catch { f.contentEditable = "true"; }
        if (f.contentEditable !== "plaintext-only") f.contentEditable = "true";
        if (!pointer) { f.focus(); caretEnd(f); }
        onFocusField?.(name);
      };
      const finish = (f, keep) => {
        if (!f?.isContentEditable) return;
        const name = f.dataset.field;
        const text = f.innerText.replace(/ /g, " ").replace(/\n+$/, "");
        f.removeAttribute("contenteditable");
        editing.current = null;
        if (keep && text !== (slide[name] ?? "")) onEdit?.(name, text);
        setTick((n) => n + 1);
      };
      const onDown = (e) => { const f = e.composedPath().find((n) => n?.dataset?.field); if (f && !f.isContentEditable) start(f, true); };
      // Falls der Klick keinen Fokus gesetzt hat (z. B. auf den Rand): nachholen.
      // Klick auf entfernte Knoten (Chromium) setzt keine Schreibmarke: dann ans Ende.
      const onUp = () => {
        const f = editing.current;
        if (!f || !f.isContentEditable) return;
        if (root.activeElement !== f) f.focus();
        // Nur wo die Auswahl im Schatten-DOM lesbar ist (Chromium); WebKit setzt die Marke selbst.
        const sel = root.getSelection?.();
        if (sel && (!sel.anchorNode || !f.contains(sel.anchorNode))) caretEnd(f);
      };
      const onKey = (e) => {
        const f = editing.current;
        if (!f) { if (e.key === "Enter") { const t = e.composedPath().find((n) => n?.dataset?.field); if (t) { e.preventDefault(); start(t, false); } } return; }
        e.stopPropagation();
        if (e.key === "Escape") { e.preventDefault(); finish(f, false); }
        else if (e.key === "Enter" && (!MULTI.has(f.dataset.field) || e.metaKey || e.ctrlKey)) { e.preventDefault(); f.blur(); }
        else if (e.key === "Tab" && LIST_FIELDS.has(f.dataset.field)) {
          // Tab/Shift+Tab rückt die aktuelle Zeile ein/aus.
          e.preventDefault();
          document.execCommand("insertText", false, e.shiftKey ? "" : "  ");
        }
      };
      const onBlur = (e) => { const f = e.composedPath().find((n) => n?.dataset?.field); if (f && f === editing.current) finish(f, true); };
      root.addEventListener("pointerdown", onDown);
      root.addEventListener("pointerup", onUp);
      root.addEventListener("keydown", onKey);
      root.addEventListener("focusout", onBlur);
      return () => { root.removeEventListener("pointerdown", onDown); root.removeEventListener("pointerup", onUp); root.removeEventListener("keydown", onKey); root.removeEventListener("focusout", onBlur); };
    }, [editable, slide, onEdit]);
    return h("div", { ref: host, className: "uds-sl-host", style: { width: W * scale, height: H * scale } });
  }

  // Größe eines Elements messen; ref ist eine Callback-Ref (Element kann später erscheinen).
  function useSize() {
    const [size, setSize] = React.useState({ w: 0, h: 0 });
    const ro = React.useRef(null);
    const ref = React.useCallback((el) => {
      ro.current?.disconnect();
      ro.current = null;
      if (!el) return;
      ro.current = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
      ro.current.observe(el);
    }, []);
    React.useEffect(() => () => ro.current?.disconnect(), []);
    return [ref, size];
  }

  // ---------- Präsentation ----------
  function Show({ deck, start = 0, onClose }) {
    const [i, setI] = React.useState(start);
    const [notes, setNotes] = React.useState(false);
    const box = React.useRef(null);
    const [measure, size] = useSize();
    const setBox = React.useCallback((el) => { box.current = el; measure(el); }, [measure]);
    const n = deck.slides.length;
    const go = (k) => setI((cur) => Math.max(0, Math.min(n - 1, typeof k === "function" ? k(cur) : k)));
    React.useEffect(() => {
      const el = box.current;
      el?.focus();
      void el?.requestFullscreen?.().catch(() => {});
      const onFs = () => { if (!document.fullscreenElement) onClose(); };
      document.addEventListener("fullscreenchange", onFs);
      return () => { document.removeEventListener("fullscreenchange", onFs); if (document.fullscreenElement) void document.exitFullscreen().catch(() => {}); };
    }, []);
    const onKey = (e) => {
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); go((c) => c + 1); }
      else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); go((c) => c - 1); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(n - 1);
      else if (e.key === "n" || e.key === "N") setNotes((v) => !v);
      else if (e.key === "Escape") { e.preventDefault(); onClose(); }
    };
    const s = deck.slides[i];
    return h("div", { ref: setBox, className: "uds-sl-show", tabIndex: -1, role: "dialog", "aria-label": "Präsentation", onKeyDown: onKey,
      onClick: (e) => { if (e.target === box.current || e.target.classList?.contains("uds-sl-host")) go((c) => c + 1); } },
      s && size.w ? h(SlideView, { deck, slide: s, width: size.w, maxHeight: size.h }) : null,
      notes && s?.notes ? h("div", { className: "uds-sl-notes" }, s.notes) : null,
      h("div", { className: "uds-sl-showbar" },
        h("button", { type: "button", onClick: () => go((c) => c - 1), "aria-label": "Vorige Folie" }, "‹"),
        h("span", { role: "status" }, `${i + 1} / ${n}`),
        h("button", { type: "button", onClick: () => go((c) => c + 1), "aria-label": "Nächste Folie" }, "›"),
        h("button", { type: "button", onClick: () => setNotes((v) => !v), "aria-pressed": notes }, "Notizen (N)"),
        h("button", { type: "button", onClick: onClose }, "Beenden (Esc)")));
  }

  // ---------- Dateien ----------
  const safeName = (t) => (String(t || "Folien").replace(/[^\w\- äöüÄÖÜß]/g, "_").trim() || "Folien");
  function download(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }
  async function exportPptx(title, deck) {
    const { deckToPptx } = await import("./pptx.js");
    const { blob, issues } = await deckToPptx(title, deck);
    download(blob, safeName(title) + ".pptx");
    return issues;
  }
  // Eigenes Fenster: Buzz gibt Plugins kein Fenster-API; wir versuchen window.open, sonst HTML-Datei.
  function openWindow(title, deck, start = 0) {
    const blob = new Blob([deckHtml(title, deck)], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    let win = null;
    try { win = window.open(url + "#" + (start + 1), "_blank", "popup,width=1280,height=760"); } catch { win = null; }
    if (win) { setTimeout(() => URL.revokeObjectURL(url), 60_000); return "window"; }
    URL.revokeObjectURL(url);
    download(blob, safeName(title) + ".html");
    return "file";
  }

  // ---------- Editor ----------
  function useDeck(channel, id) {
    const [doc, setDoc] = React.useState(null); // {meta…, deck}
    const [status, setStatus] = React.useState("Lädt …");
    const [error, setError] = React.useState("");
    const pending = React.useRef(null); // {deck, title}
    const base = React.useRef(null);
    const timer = React.useRef(0);
    const saving = React.useRef(false);
    const load = React.useCallback(async (quiet) => {
      try {
        const d = await store.get(channel, id);
        if (!d) { setError("Dieser Foliensatz wurde gelöscht oder ist nicht sichtbar."); setStatus(""); return; }
        if (pending.current || saving.current) return;
        if (!quiet || d.revision !== base.current?.revision) { base.current = d; setDoc(d); }
        setStatus("Gespeichert");
      } catch (e) { if (!quiet) setError(errText(e)); }
    }, [channel, id]);
    React.useEffect(() => {
      void load(false);
      const t = setInterval(() => { if (!document.hidden) void load(true); }, 8000);
      return () => clearInterval(t);
    }, [load]);
    const flush = React.useCallback(async () => {
      clearTimeout(timer.current);
      if (!pending.current || saving.current || !base.current) return;
      const job = pending.current;
      pending.current = null;
      saving.current = true; setStatus("Speichert …");
      try {
        const out = await store.save(base.current, job.deck, undefined, job.title);
        base.current = out;
        if (out.merged) setDoc(out);
        setStatus(out.merged ? "Gespeichert (mit Änderungen anderer zusammengeführt)" : "Gespeichert");
        setError("");
      } catch (e) { pending.current = pending.current ?? job; setError("Nicht gespeichert: " + errText(e)); setStatus("Nicht gespeichert"); }
      finally { saving.current = false; if (pending.current) timer.current = setTimeout(() => void flush(), 1200); }
    }, []);
    React.useEffect(() => () => { void flush(); }, [flush]);
    const change = React.useCallback((fn) => {
      setDoc((cur) => {
        if (!cur) return cur;
        const next = fn(cur);
        pending.current = { deck: next.deck, title: next.title };
        setStatus("Ungespeichert");
        clearTimeout(timer.current);
        timer.current = setTimeout(() => void flush(), 1200);
        return next;
      });
    }, [flush]);
    return { doc, status, error, setError, change, flush, reload: () => load(false) };
  }

  function LayoutMenu({ label, onPick, variant = "subtle" }) {
    const items = Object.entries(LAYOUTS).map(([k, v]) => ({ label: v, onSelect: () => onPick(k) }));
    if (ui?.Menu) return h(ui.Menu, { label, align: "start", items, variant, size: "sm" });
    return h("select", { "aria-label": label, value: "", onChange: (e) => e.target.value && onPick(e.target.value) },
      h("option", { value: "" }, label), ...items.map((it, i) => h("option", { key: i, value: Object.keys(LAYOUTS)[i] }, it.label)));
  }
  function ThemeMenu({ value, onPick }) {
    const items = Object.entries(THEMES).map(([k, t]) => ({ label: t.name + (k === value ? "  ✓" : ""), onSelect: () => onPick(k) }));
    if (ui?.Menu) return h(ui.Menu, { label: "Design: " + (THEMES[value]?.name ?? "UDS"), align: "start", items, variant: "ghost", size: "sm" });
    return h("select", { "aria-label": "Design", value, onChange: (e) => onPick(e.target.value) }, ...Object.entries(THEMES).map(([k, t]) => h("option", { key: k, value: k }, t.name)));
  }

  const blank = (layout) => cleanSlide({ layout, ...(layout === "html" ? { html: '<div style="padding:64px 88px;font-size:48px">Freie Folie</div>' } : {}) });

  function Editor({ channel, id, onBack, icon }) {
    const { doc, status, error, setError, change, flush, reload } = useDeck(channel, id);
    const [sel, setSel] = React.useState(0);
    const [show, setShow] = React.useState(null);
    const [note, setNote] = React.useState("");
    const [busy, setBusy] = React.useState("");
    const [drag, setDrag] = React.useState(null);
    const [over, setOver] = React.useState(null);
    const frame = React.useRef(null);
    const fs = kit.useFullscreen(frame, frame);
    const [stage, size] = useSize();
    const deck = doc?.deck;
    const n = deck?.slides.length ?? 0;
    const cur = deck?.slides[Math.min(sel, Math.max(0, n - 1))];
    React.useEffect(() => { if (n && sel >= n) setSel(n - 1); }, [n]);
    const setSlides = (fn) => change((d) => ({ ...d, deck: cleanDeck({ ...d.deck, slides: fn(d.deck.slides) }) }));
    const patch = (p) => setSlides((ss) => ss.map((s, i) => (i === sel ? cleanSlide({ ...s, ...p }) : s)));
    const onEdit = React.useCallback((field, text) => setSlides((ss) => ss.map((s) => (s.id === cur?.id ? cleanSlide({ ...s, [field]: text }) : s))), [cur?.id]);
    const add = (layout) => { setSlides((ss) => [...ss.slice(0, sel + 1), blank(layout), ...ss.slice(sel + 1)]); setSel(sel + 1); };
    const dup = () => { setSlides((ss) => [...ss.slice(0, sel + 1), { ...ss[sel], id: newSlideId() }, ...ss.slice(sel + 1)]); setSel(sel + 1); };
    const del = () => { if (n <= 1) return; setSlides((ss) => ss.filter((_, i) => i !== sel)); setSel(Math.max(0, sel - 1)); };
    const move = (from, to) => {
      if (to < 0 || to >= n || from === to) return;
      setSlides((ss) => { const a = [...ss]; const [x] = a.splice(from, 1); a.splice(to, 0, x); return a; });
      setSel(to);
    };
    const run = async (label, fn) => { setBusy(label); setNote(""); try { await fn(); } catch (e) { setError(errText(e)); } finally { setBusy(""); } };
    const onRailKey = (e) => {
      if (e.target.closest?.("textarea,input")) return;
      if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(n - 1, s + 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
      else if ((e.key === "Delete" || e.key === "Backspace") && n > 1) { e.preventDefault(); del(); }
    };
    if (!doc) {
      return h(kit.Panel, { label: "Foliensatz" },
        h(kit.Header, { title: "Foliensatz", icon: icon ?? ICON, onBack, backLabel: "Alle Foliensätze" }),
        h(kit.Body, null, error ? h("p", { role: "alert", className: "uds-error" }, error) : h("p", { role: "status", className: "text-body-sm text-subtle" }, status)));
    }
    const actions = h(React.Fragment, null,
      h(kit.IconBtn, { icon: "refresh", label: "Neu laden", onClick: () => { void flush().then(reload); } }),
      fs.button);
    const stageW = Math.max(200, size.w - 32), stageH = Math.max(120, size.h - 32);
    return h(kit.Panel, { ref: frame, label: doc.title, full: fs.full },
      h(kit.Header, { title: doc.title, icon: icon ?? ICON, onBack: onBack ? () => { void flush(); onBack(); } : undefined, backLabel: "Alle Foliensätze", status, actions }),
      h("div", { className: "uds-sl-bar" },
        h("div", { className: "uds-sl-name" }, h(TextInput, { value: doc.title, "aria-label": "Titel des Foliensatzes", maxLength: 200, size: "sm",
          onValueChange: (v) => change((d) => ({ ...d, title: v })) })),
        h(LayoutMenu, { label: "+ Folie", onPick: add }),
        h(ThemeMenu, { value: deck.theme, onPick: (k) => change((d) => ({ ...d, deck: { ...d.deck, theme: k } })) }),
        h("span", { style: { flex: 1 } }),
        h(Btn, { size: "sm", variant: "ghost", loading: busy === "pptx", title: "Als PowerPoint-Datei (.pptx) speichern; Texte bleiben bearbeitbar",
          onClick: () => run("pptx", async () => { await flush(); const issues = await exportPptx(doc.title, deck); setNote(issues.length ? "PowerPoint gespeichert. Hinweise: " + issues.join("; ") : "PowerPoint-Datei gespeichert."); }) }, "PowerPoint"),
        h(Btn, { size: "sm", variant: "ghost", title: "Präsentation in eigenem Fenster öffnen (oder als HTML-Datei für den Browser speichern)",
          onClick: () => { const how = openWindow(doc.title, deck, sel); setNote(how === "window" ? "In eigenem Fenster geöffnet." : "Buzz erlaubt Plugins kein eigenes Fenster. Die Präsentation liegt als HTML-Datei in deinen Downloads; im Browser öffnen (F = Vollbild, N = Notizen, Drucken = PDF)."); } }, "Eigenes Fenster"),
        h(Btn, { size: "sm", variant: "prominent", onClick: () => { void flush(); setShow({ start: sel }); } }, h("span", { style: { display: "inline-flex", gap: 6, alignItems: "center" } },
          h("svg", { width: 14, height: 14, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" }, h("path", { d: PLAY[0] })), "Präsentieren"))),
      note || error ? h("p", { role: error ? "alert" : "status", className: error ? "uds-error text-body-sm" : "text-body-sm text-subtle", style: { margin: 0, padding: "var(--space-2) var(--space-4)" } }, error || note) : null,
      h("div", { className: "uds-sl-editor" },
        h("div", { className: "uds-sl-rail", role: "listbox", "aria-label": "Folien", tabIndex: 0, onKeyDown: onRailKey },
          ...deck.slides.map((s, i) => h("button", {
            key: s.id, type: "button", className: "uds-sl-thumb", role: "option", "aria-selected": i === sel, "aria-current": i === sel,
            "aria-label": `Folie ${i + 1}: ${s.title || s.quote || s.stat || LAYOUTS[s.layout]}`,
            onClick: () => setSel(i), draggable: true, "data-drop": over === i && drag !== null && drag !== i ? "" : undefined,
            onDragStart: (e) => { setDrag(i); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(i)); },
            onDragOver: (e) => { e.preventDefault(); setOver(i); },
            onDragLeave: () => setOver((o) => (o === i ? null : o)),
            onDrop: (e) => { e.preventDefault(); if (drag !== null) move(drag, drag < i ? i - 1 : i); setDrag(null); setOver(null); },
            onDragEnd: () => { setDrag(null); setOver(null); },
          }, h("span", null, i + 1), h(SlideView, { deck, slide: s, width: 140, hints: true }))),
          h(LayoutMenu, { label: "+ Folie", onPick: add, variant: "ghost" })),
        h("div", { ref: stage, className: "uds-sl-stage" },
          cur && size.w ? h(SlideView, { key: cur.id, deck, slide: cur, width: stageW, maxHeight: stageH, editable: true, onEdit }) : null),
        cur ? h("aside", { className: "uds-sl-side", "aria-label": "Folie bearbeiten" },
          h(FieldBox, { label: `Folie ${sel + 1} von ${n}` }, h("div", { style: { display: "flex" } }, h(LayoutMenu, { label: "Layout: " + LAYOUTS[cur.layout], onPick: (k) => patch({ layout: k, ...(k === "html" && !cur.html ? { html: blank("html").html } : {}) }) }))),
          h("p", { className: "text-caption text-subtle", style: { margin: 0 } }, cur.layout === "html" ? "Freie Folie: HTML und CSS unten bearbeiten. Skripte werden entfernt." : "Klick auf einen Text der Folie, um ihn zu ändern. Punkte: eine Zeile pro Punkt, Tab rückt ein. **fett**, *kursiv*."),
          cur.layout === "image" ? h(FieldBox, { label: "Bild-Link (https://…)" }, h("input", { type: "url", value: cur.image ?? "", placeholder: "https://…", onChange: (e) => patch({ image: e.target.value }) })) : null,
          cur.layout === "html" ? h(FieldBox, { label: "HTML (1280 × 720)" }, h("textarea", { className: "code", rows: 14, value: cur.html ?? "", spellCheck: false, onChange: (e) => patch({ html: e.target.value }) })) : null,
          h(FieldBox, { label: "Sprechernotizen" }, h("textarea", { rows: 6, value: cur.notes ?? "", placeholder: "Nur für dich beim Präsentieren (Taste N)", onChange: (e) => patch({ notes: e.target.value }) })),
          h("div", { className: "uds-sl-row" },
            h(Btn, { size: "sm", variant: "ghost", onClick: () => move(sel, sel - 1), disabled: sel === 0 }, "↑ Nach oben"),
            h(Btn, { size: "sm", variant: "ghost", onClick: () => move(sel, sel + 1), disabled: sel >= n - 1 }, "↓ Nach unten")),
          h("div", { className: "uds-sl-row" },
            h(Btn, { size: "sm", variant: "subtle", onClick: dup }, "Duplizieren"),
            h(Btn, { size: "sm", variant: "ghost", onClick: del, disabled: n <= 1 }, "Folie löschen"))) : null),
      show ? h(Show, { deck, start: show.start, onClose: () => setShow(null) }) : null);
  }

  // Vorschau, die ihre Breite selbst misst (Kacheln).
  function Thumb({ deck }) {
    const [ref, size] = useSize();
    return h("span", { ref, style: { display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center" } },
      size.w ? h(SlideView, { deck, slide: deck.slides[0], width: size.w, maxHeight: size.h }) : null);
  }

  // ---------- Seite im App-Dock ----------
  const Overview = kit.ArtifactPage({
    title: "Folien", plural: "Foliensätze", icon: ICON, placeholder: "Neuer Foliensatz",
    intro: "Foliensätze gehören zu einem Kanal: Alle Mitglieder (auch Agents) sehen und bearbeiten sie. Präsentieren, eigenes Fenster und Export als PowerPoint.",
    list: (ids) => store.list(ids),
    create: (channel, title) => store.create(channel, title, starterDeck(title)),
    Open: Editor,
    thumb: (d) => (d.preview?.slides?.[0] ? h(Thumb, { deck: d.preview }) : null),
  });
  const routeOf = (p) => (p && typeof p === "object" && p.view === "deck" && UUID.test(p.channel ?? "") && UUID.test(p.id ?? "") ? p : null);
  // Foliensätze v2 (Presenton-Vorlagen, privat, teilbar); die älteren Kanal-Foliensätze bleiben erreichbar.
  const v2 = setupV2(ctx, kit, session);
  function Page({ navigation }) {
    const params = navigation?.target?.route?.params;
    const route = routeOf(params), route2 = routeOfV2(params);
    const [open, setOpen] = React.useState(route);
    const [open2, setOpen2] = React.useState(route2);
    const [legacy, setLegacy] = React.useState(false);
    React.useEffect(() => { if (route) setOpen(route); }, [route?.id]);
    React.useEffect(() => { if (route2) setOpen2(route2); }, [route2?.id]);
    if (open2) return h(v2.Editor, { key: open2.id, channel: open2.channel, id: open2.id, onBack: () => setOpen2(null) });
    if (open) return h(Editor, { key: open.id, channel: open.channel, id: open.id, icon: ICON, onBack: () => setOpen(null) });
    if (legacy) return h("div", { style: { display: "contents" } }, h("div", { style: { padding: "8px 16px" } }, h(Btn, { size: "sm", onClick: () => setLegacy(false) }, "‹ Neue Foliensätze")), h(Overview));
    return h(v2.Overview, { icon: ICON, onOpen: (d) => setOpen2({ channel: d.channel, id: d.id }), legacy: () => setLegacy(true) });
  }
  ctx.pages.register({ id: "main", title: "Folien", primary: true, layout: "workspace", placement: "dock", icon: ICON, component: Page,
    route: { version: 1, validate: (params) => Boolean(routeOf(params) || routeOfV2(params)) } });

  // ---------- Neben dem Chat ----------
  function ChannelDecks({ channel }) {
    const [list, setList] = React.useState(null);
    const [open, setOpen] = React.useState(null);
    const [error, setError] = React.useState("");
    const load = React.useCallback(() => store.list([channel]).then(setList).catch((e) => setError(errText(e))), [channel]);
    React.useEffect(() => { void load(); }, [load]);
    if (open) return h(Editor, { channel, id: open, onBack: () => { setOpen(null); void load(); } });
    const create = async () => { try { const d = await store.create(channel, "Neuer Foliensatz"); setOpen(d.id); } catch (e) { setError(errText(e)); } };
    return h(kit.Plain, { label: "Folien" },
      h(kit.Body, { wide: true },
        h("div", { className: "uds-sl-row" }, h(Btn, { size: "sm", variant: "prominent", onClick: create }, "Neuer Foliensatz"), h(kit.IconBtn, { icon: "refresh", label: "Aktualisieren", onClick: load })),
        error ? h("p", { role: "alert", className: "uds-error" }, error) : null,
        list === null ? h("p", { role: "status", className: "text-body-sm text-subtle" }, "Lädt …")
          : list.length ? h("ul", { className: "uds-grid", "aria-label": "Foliensätze" }, ...list.map((d) => h(kit.Tile, { key: d.id, title: d.title, icon: ICON, thumb: d.preview ? h(Thumb, { deck: d.preview }) : null, meta: `${d.count} Folien · ${kit.when(d.updatedAt)}`, onOpen: () => setOpen(d.id) })))
            : h(kit.EmptyState, { icon: ICON, title: "Noch keine Foliensätze", description: "Lege einen an oder bitte einen Agent darum." })));
  }
  // Foliensatz v2 neben dem Chat (wie Docs-Links): Ziel uds-slides:p:<speicher>:<id>.
  function PresentationPanel({ target }) {
    const [title, setTitle] = React.useState("Foliensatz");
    ctx.panels.useTabTitle?.(title);
    const m = typeof target === "string" ? PRESENTATION_TARGET.exec(target) : null;
    if (!m) return h("p", { role: "status", style: { padding: 16 } }, "Unbekannter Foliensatz.");
    return h(v2.Editor, { key: m[2], channel: m[1], id: m[2], compact: true, onTitle: setTitle });
  }
  ctx.panels.register({
    id: "presentation", title: "Foliensatz", inline: false, keepOpen: true,
    matches: (target) => typeof target === "string" && PRESENTATION_TARGET.test(target),
    component: PresentationPanel,
  });
  ctx.panels.register({
    id: "slides", title: "Folien", inline: false, keepOpen: true,
    matches: (target) => typeof target === "string" && TARGET.test(target),
    channelMenu: {
      label: "Folien",
      eligible: (c, s) => !c.cached && !c.readOnly && c.channelType !== "dm" && (!c.viewerMembership || c.viewerMembership.joined) && (!c.members || c.members.includes(s?.viewer)),
    },
    component: ({ target, channelContext }) => {
      ctx.panels.useTabTitle?.("Folien");
      const m = typeof target === "string" ? TARGET.exec(target) : null;
      const channel = m?.[1] || channelContext?.channelId;
      if (!channel) return h("p", { role: "status", style: { padding: 16 } }, "Kein Kanal.");
      return m?.[2] ? h(Editor, { channel, id: m[2] }) : h(ChannelDecks, { channel });
    },
  });

  // ---------- Karte im Chat ----------
  function ChatCard({ channel, id, open, text }) {
    const [d, setD] = React.useState(undefined);
    React.useEffect(() => { const ac = new AbortController(); store.get(channel, id, ac.signal).then(setD).catch(() => setD(null)); return () => ac.abort(); }, [channel, id]);
    const Markdown = ctx.conversation?.ui?.Markdown;
    const prose = text ? (Markdown ? h(Markdown, { content: text, session: session() }) : h("p", { style: { margin: 0, whiteSpace: "pre-wrap" } }, text)) : null;
    if (d === undefined) return h("div", { style: { display: "grid", gap: 6 } }, prose, h("span", { className: "text-body-sm text-subtle", role: "status" }, "Foliensatz lädt …"));
    if (d === null) return h("div", { style: { display: "grid", gap: 6 } }, prose, h("span", { className: "text-body-sm text-subtle" }, "Dieser Foliensatz wurde gelöscht oder ist nicht sichtbar."));
    const first = d.deck.slides[0];
    const go = () => open?.(targetOf(channel, id)) || open?.(deckLink(d));
    return h("div", { style: { display: "grid", gap: 8 } }, prose,
      h("button", { type: "button", onClick: go, "aria-label": `Foliensatz ${d.title} öffnen`, style: { ...kit.card, display: "grid", gridTemplateColumns: "auto 1fr", gap: 12, alignItems: "center", maxWidth: 520 } },
        first ? h(SlideView, { deck: d.deck, slide: first, width: 192 }) : null,
        h("span", { style: { display: "grid", gap: 4 } }, h("strong", { className: "text-body" }, d.title),
          h("span", { className: "text-caption text-subtle" }, `${d.deck.slides.length} Folien · #${d.shortId}`),
          h("span", { className: "text-caption", style: { color: "var(--text-link, var(--affordance-accent-prominent))" } }, "Öffnen →"))));
  }
  if (ctx.conversation?.registerMessage) {
    ctx.conversation.registerMessage({
      id: "presentation-card", title: "Foliensatz-Karten (Vorlagen)",
      matches: (message) => typeof message?.content === "string" && PRESENTATION_LINK.test(message.content),
      component: ({ message, open }) => {
        const m = PRESENTATION_LINK.exec(message.content);
        return h(v2.Card, { channel: m[1], id: m[2], open, text: message.content.replace(PRESENTATION_LINK_MD, "").replace(PRESENTATION_LINK, "").trim() });
      },
    });
  }
  if (ctx.conversation?.registerMessage) {
    ctx.conversation.registerMessage({
      id: "deck-card", title: "Foliensatz-Karten",
      matches: (message) => typeof message?.content === "string" && LINK.test(message.content),
      component: ({ message, open }) => {
        const m = LINK.exec(message.content);
        return h(ChatCard, { channel: m[1], id: m[2], open, text: message.content.replace(LINK_MD, "").replace(LINK, "").trim() });
      },
    });
  }

  // ---------- Agent-Werkzeuge ----------
  const reply = (v) => JSON.stringify(v, null, 1);
  const chan = (args, context) => {
    const c = typeof args?.channel === "string" && args.channel.trim() && args.channel.trim() !== "here" ? args.channel.trim() : context?.channel;
    if (!UUID.test(c ?? "")) throw new Error("Kanal fehlt: channel (UUID) angeben oder aus einer Kanal-Unterhaltung aufrufen.");
    return c;
  };
  async function agentChannels(client) {
    const own = agentSession(client), owner = session();
    const me = own?.viewer;
    for (const s of [own, owner]) {
      const q = s?.channels;
      if (!q?.list) continue;
      q.ensureList?.();
      let l = q.list();
      for (let i = 0; i < 30 && l.status !== "ready" && l.status !== "error"; i++) { await new Promise((r) => setTimeout(r, 100)); l = q.list(); }
      const rows = (l.channels ?? []).filter((c) => !c.archived && !c.huddle && c.channelType !== "system" && c.channelType !== "dm" && (!c.members || !me || c.members.includes(me)));
      if (rows.length) return [...new Map(rows.map((c) => [c.id, { id: c.id, name: c.name }])).values()];
    }
    return [];
  }
  async function resolve(client, context, args) {
    const st = agentStore(client);
    const ref = String(args?.id ?? "").trim();
    if (!ref) throw new Error("id fehlt");
    const explicit = typeof args?.channel === "string" && args.channel.trim() && args.channel.trim() !== "here";
    const scopes = [];
    if (explicit || context?.channel) scopes.push(() => st.list([chan(args, context)], client?.signal));
    if (!explicit) scopes.push(async () => st.list((await agentChannels(client)).map((c) => c.id), client?.signal));
    for (const scope of scopes) {
      const r = findDeck(await scope().catch(() => []), ref);
      if (r.error) throw new Error(r.error);
      if (r.deck) return st.get(r.deck.channel, r.deck.id, client?.signal);
    }
    throw new Error(`Foliensatz ${ref} nicht gefunden oder kein Zugriff.`);
  }
  const summary = (d) => ({ id: d.id, short_id: "#" + d.shortId, title: d.title, channel: d.channel, slides: d.deck?.slides.length ?? d.count, link: deckLink(d) });
  async function postCard(s, d, text, root) {
    if (!s?.messages) return "Nachrichten senden ist auf dieser Verbindung nicht möglich.";
    const body = `${text ? text.trim() + "\n\n" : ""}[🖼 ${d.title.replace(/[\\[\]]/g, "\\$&")} (${d.deck.slides.length} Folien)](${deckLink(d)})`;
    await (root ? s.messages.reply(d.channel, root, body, [], [], undefined, [], undefined, undefined) : s.messages.send(d.channel, body, [], [], undefined, [], undefined, undefined));
    return true;
  }
  const slideSchema = {
    type: "object",
    properties: {
      layout: { type: "string", enum: Object.keys(LAYOUTS) },
      title: { type: "string" }, subtitle: { type: "string" },
      body: { type: "string", description: "Punkte, eine Zeile pro Punkt; zwei Leerzeichen davor = Unterpunkt. Bei stat: kurzer Erklärtext." },
      left: { type: "string" }, right: { type: "string" },
      image: { type: "string", description: "https-Bild-URL (layout image)" }, caption: { type: "string" },
      quote: { type: "string" }, author: { type: "string" }, stat: { type: "string" }, label: { type: "string" },
      html: { type: "string", description: "layout html: freies HTML/CSS für 1280×720 px, keine Skripte" },
      notes: { type: "string", description: "Sprechernotizen" },
    },
    additionalProperties: false,
  };
  ctx.agents.addInstructions({
    id: "usage",
    text: "Folien (uds.slides): Foliensätze gehören zu einem Kanal; alle Mitglieder sehen und bearbeiten sie. Werkzeuge slides_*: auflisten, lesen, anlegen (postet eine Karte in den Chat), ändern (ganze Folienliste oder einzelne Operationen), löschen, neben dem Chat öffnen. " +
      "Layouts: title (title, subtitle), section (Kapiteltrenner, dunkel), bullets (title, body), two (title, left, right), image (title, body, image, caption), quote (quote, author), stat (stat, label, body), html (freies HTML 1280×720). " +
      "Gute Folien: höchstens 5 Punkte à eine Zeile, eine Aussage pro Folie, Details in notes. Designs: uds (Standard), dunkel, hell. Export als PowerPoint und Präsentieren machen die Menschen in der Oberfläche.",
  });
  ctx.agents.addTool({
    name: "slides_list",
    description: "Foliensätze auflisten. Ohne channel: alle Kanäle, in denen du Mitglied bist; channel \"here\" = diese Unterhaltung.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      const arg = typeof args?.channel === "string" ? args.channel.trim() : "";
      const one = arg === "here" ? context?.channel : arg;
      const chans = one ? [{ id: one }] : await agentChannels(client);
      const names = new Map(chans.map((c) => [c.id, c.name]));
      const list = await agentStore(client).list(chans.map((c) => c.id), client?.signal);
      return reply(list.map((d) => ({ ...summary(d), ...(names.get(d.channel) ? { channel_name: names.get(d.channel) } : {}) })));
    },
  });
  ctx.agents.addTool({
    name: "slides_get",
    description: "Foliensatz lesen: Titel, Design und alle Folien (mit Index). id: volle ID oder Kurz-ID (#a1b2c3).",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    async call(client, context, args) {
      const d = await resolve(client, context, args);
      return reply({ ...summary(d), theme: d.deck.theme, slides: d.deck.slides.map((s, i) => ({ index: i, ...s })) });
    },
  });
  ctx.agents.addTool({
    name: "slides_create",
    description: "Foliensatz im Kanal anlegen (Standard: diese Unterhaltung). post (Standard true) postet eine Karte zum Öffnen in den Chat bzw. Thread; text ist optionaler Begleittext.",
    inputSchema: { type: "object", properties: {
      title: { type: "string" }, channel: { type: "string" }, theme: { type: "string", enum: Object.keys(THEMES) },
      slides: { type: "array", items: slideSchema, description: "Folien in Reihenfolge" }, post: { type: "boolean" }, text: { type: "string" },
    }, required: ["title", "slides"], additionalProperties: false },
    async call(client, context, args) {
      const title = String(args?.title ?? "").trim();
      if (!title) throw new Error("title fehlt");
      if (!Array.isArray(args.slides) || !args.slides.length) throw new Error("slides: mindestens eine Folie angeben");
      const channel = chan(args, context);
      const d = await agentStore(client).create(channel, title, { theme: args.theme ?? "uds", slides: args.slides }, client?.signal);
      let posted = null;
      if (args.post !== false) posted = await postCard(agentSession(client), d, args.text, channel === context?.channel ? context?.root : undefined).catch((e) => "Karte nicht gepostet: " + errText(e));
      return reply({ ...summary(d), posted });
    },
  });
  ctx.agents.addTool({
    name: "slides_update",
    description: "Foliensatz ändern. Entweder slides (ersetzt alle Folien) oder ops nacheinander: {op:\"set\",index,slide} ändert Felder einer Folie (nur angegebene), {op:\"insert\",index,slide} fügt vor index ein (index = Anzahl: ans Ende), {op:\"delete\",index}, {op:\"move\",from,to}. Dazu optional title und theme. Gleichzeitige Änderungen anderer an anderen Folien bleiben erhalten.",
    inputSchema: { type: "object", properties: {
      id: { type: "string" }, channel: { type: "string" }, title: { type: "string" }, theme: { type: "string", enum: Object.keys(THEMES) },
      slides: { type: "array", items: slideSchema },
      ops: { type: "array", items: { type: "object", properties: { op: { type: "string", enum: ["set", "insert", "delete", "move"] }, index: { type: "integer" }, from: { type: "integer" }, to: { type: "integer" }, slide: slideSchema }, required: ["op"], additionalProperties: false } },
    }, required: ["id"], additionalProperties: false },
    async call(client, context, args) {
      const d = await resolve(client, context, args);
      let slides = Array.isArray(args.slides) ? args.slides.map(cleanSlide) : [...d.deck.slides];
      for (const o of args.ops ?? []) {
        const at = (k, max) => { const v = Number(o[k]); if (!Number.isInteger(v) || v < 0 || v > max) throw new Error(`${o.op}: ${k} ${o[k]} außerhalb 0…${max}`); return v; };
        if (o.op === "set") { const i = at("index", slides.length - 1); slides[i] = cleanSlide({ ...slides[i], ...(o.slide ?? {}), id: slides[i].id }); }
        else if (o.op === "insert") slides.splice(at("index", slides.length), 0, cleanSlide(o.slide ?? {}));
        else if (o.op === "delete") slides.splice(at("index", slides.length - 1), 1);
        else if (o.op === "move") { const f = at("from", slides.length - 1), t = at("to", slides.length - 1); const [x] = slides.splice(f, 1); slides.splice(t, 0, x); }
      }
      if (!slides.length) throw new Error("Ein Foliensatz braucht mindestens eine Folie.");
      const out = await agentStore(client).save(d, { theme: args.theme ?? d.deck.theme, slides }, client?.signal, typeof args.title === "string" && args.title.trim() ? args.title.trim() : undefined);
      return reply({ ...summary(out), merged: out.merged });
    },
  });
  ctx.agents.addTool({
    name: "slides_delete",
    description: "Foliensatz löschen (NIP-AR-Löschung). id: volle ID oder Kurz-ID.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    async call(client, context, args) {
      const d = await resolve(client, context, args);
      await agentStore(client).remove(d, client?.signal);
      return reply({ deleted: true, id: d.id, title: d.title });
    },
  });
  ctx.agents.addTool({
    name: "slides_open",
    description: "Öffne die Folien eines Kanals (optional einen Foliensatz) neben dieser Unterhaltung, wenn der Besitzer sie gerade ansieht.",
    inputSchema: { type: "object", properties: { channel: { type: "string" }, id: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      if (!context?.channel) throw new Error("Keine Unterhaltung, neben der die Folien aufgehen können");
      const d = typeof args?.id === "string" && args.id.trim() ? await resolve(client, context, args) : null;
      const channel = d?.channel ?? chan(args, context);
      const opened = ctx.panels.requestOpen({ target: targetOf(channel, d?.id), channelId: context.channel, ...(context.root ? { rootId: context.root } : {}) });
      return opened ? "Neben der Unterhaltung geöffnet." : "Nicht geöffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App.";
    },
  });
}

// Foliensätze v2: Presentons Editor (vendor/presenton) + Speicherung und Zusammenarbeit nach dem
// Muster des offiziellen Buzz-Docs-Plugins (deck-store.js): privater Speicher pro Foliensatz,
// Teilen über den Mitglieder-Dialog des Hosts mit „Allgemeiner Zugriff“, Live-Aktualisierung,
// Zeile „zuletzt gespeichert von …“, Verlauf, Papierkorb.
// Die Folien selbst rendert Presentons Konva-Oberfläche in eigenen React-Wurzeln (mountSlide);
// alles Drumherum nutzt das React und die Bedienelemente der Buzz-App.
import { agentsIn, aiMessage, relayoutMessage } from "./ai-request.js";
import { relayout } from "./relayout.js";
import { readContent } from "./content.js";
import { moveSlides, nudgeSlides, duplicateSlides, deleteSlides, selectAfterClick, createHistory } from "./rail.js";
import { createDeckStore, slideFromLayout, cleanDeck, newSlideId, ACCESS } from "./deck-store.js";
import { mountSlide, bridge, SLIDE_W, SLIDE_H, hasExternalImages } from "./presenton/editor";
import { captureSlide } from "./presenton/capture";
import { listTemplates, loadTemplate } from "./presenton/assets";
import { insertElement, makeElement, themeOf } from "./insert.js";
import { prepareImage } from "./image-prep.js";
import { discussionOf, slideLabel, unreadCount } from "./discussion.js";

export const TEMPLATE_BASE = "https://raw.githubusercontent.com/janrenz/buzz-folien-vorlagen/main";
const PLUGIN = "uds.slides";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export const presentationLink = (d) => `buzz://plugin?id=${PLUGIN}&page=main&route.view=p&route.channel=${d.channel}&route.id=${d.id}`;
export const PRESENTATION_LINK = /buzz:\/\/plugin\/?\?id=uds\.slides&page=main&route\.view=p&route\.channel=([0-9a-f-]{36})&route\.id=([0-9a-f-]{36})/;
export const PRESENTATION_LINK_MD = /\[([^\]]*)\]\((buzz:\/\/plugin\/?\?id=uds\.slides&page=main&route\.view=p&route\.channel=[0-9a-f-]{36}&route\.id=[0-9a-f-]{36})\)/g;
export const PRESENTATION_TARGET = /^uds-slides:p:([0-9a-f-]{36}):([0-9a-f-]{36})$/;
export const presentationTarget = (d) => `uds-slides:p:${d.channel}:${d.id}`;
export const routeOfV2 = (p) => (p && typeof p === "object" && p.view === "p" && UUID.test(p.channel ?? "") && UUID.test(p.id ?? "") ? p : null);
const SAVE_DELAY = 1200;
const ROLE_TEXT = { owner: "Besitzer:in", admin: "Darf teilen", edit: "Bearbeiten", read: "Nur lesen" };
const tagOf = (e, n) => e?.tags?.find((t) => t[0] === n)?.[1];
const noSub = () => () => {};
const EMPTY = new Map();

// Tabler-Icons (Strich 2), wie die Buzz-Icons.
const ICONS = {
  sparkles: ["M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z"],
  share: ["M3 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", "M15 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", "M8.7 10.7l6.6 -3.4", "M8.7 13.3l6.6 3.4"],
  dots: ["M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", "M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"],
  filter: ["M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227z"],
  play: ["M7 4v16l13 -8z"],
  undo: ["M9 14l-4 -4l4 -4", "M5 10h11a4 4 0 1 1 0 8h-1"],
  redo: ["M15 14l4 -4l-4 -4", "M19 10h-11a4 4 0 1 0 0 8h1"],
  text: ["M6 4l12 0", "M12 4l0 16"],
  image: ["M15 8h.01", "M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z", "M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5", "M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"],
  rect: ["M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z"],
  ellipse: ["M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"],
  arrow: ["M5 12l14 0", "M13 18l6 -6", "M13 6l6 6"],
  grid: ["M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z", "M14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z", "M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z", "M14 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"],
  slide: ["M3 6a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z", "M8 21h8", "M12 18v3"],
};

export function setupV2(ctx, kit, getSession) {
  const React = ctx.react;
  const { h, ui, Btn, TextInput, FieldBox } = kit;
  const store = createDeckStore(getSession);
  const errText = (e) => String(e?.message ?? e);
  const Icon = ({ name, size = 16 }) => h("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
    ...(ICONS[name] ?? []).map((d, i) => h("path", { key: i, d })));
  const hostUi = () => ctx.conversation?.ui;

  bridge.assetBase = TEMPLATE_BASE;
  if (ctx.host?.requestBytes) {
    bridge.fetchBytes = async (url) => {
      const r = await ctx.host.requestBytes({ url, maxBytes: 16 * 1024 * 1024, timeoutMs: 30000 });
      if (r.status !== 200) throw new Error(`Vorlagen-Datei nicht gefunden (${r.status})`);
      return r.body;
    };
  }
  // Hochgeladene Bilder liegen auf dem Relay und brauchen eine Anmeldung: wie Docs über session.media anzeigen.
  // Kanal mitgeben wie Docs: Buzz räumt zwischengespeicherte Bilder, wenn der Zugriff auf den Foliensatz endet.
  bridge.media = (url, channel) => getSession()?.media?.(url, undefined, channel ?? undefined);

  // ---------- Bilder fremder Websites (wie Docs: erst nach Erlaubnis laden) ----------
  // Ein fremdes Bild verrät der Website, wer den Foliensatz wann öffnet. „Anzeigen“ gilt für diesen Foliensatz in
  // dieser Sitzung, „Immer anzeigen“ wird auf diesem Gerät gespeichert.
  const EXT_KEY = "uds-slides-load-external-images.v1";
  const extShown = new Set();
  const extListeners = new Set();
  const readAlways = () => { try { return localStorage.getItem(EXT_KEY) === "on"; } catch { return false; } };
  let extAlways = readAlways();
  const extNotify = () => { for (const f of extListeners) f(); };
  addEventListener("storage", (e) => { if (e.key === EXT_KEY || e.key === null) { extAlways = readAlways(); extNotify(); } });
  const external = {
    allowed: (channel) => extAlways || (!!channel && extShown.has(channel)),
    show(channel) { if (channel) { extShown.add(channel); extNotify(); } },
    always() { try { localStorage.setItem(EXT_KEY, "on"); } catch { return false; } extAlways = true; extNotify(); return true; },
  };
  function useExternal(channel) {
    const [, tick] = React.useReducer((x) => x + 1, 0);
    React.useEffect(() => { extListeners.add(tick); return () => { extListeners.delete(tick); }; }, []);
    return external.allowed(channel);
  }


  // ---------- Zusammenarbeit: Live-Ereignisse, Verbindung, Personen ----------
  /** Folgt den Speicher-Kanälen (Revisionen, Metadaten, Mitglieder) wie Docs (session.artifacts.follow). */
  function useFollow(channels, onEvents, onRevoked) {
    const cb = React.useRef({ onEvents, onRevoked });
    cb.current = { onEvents, onRevoked };
    const key = channels.filter(Boolean).sort().join(":");
    React.useEffect(() => {
      const follow = getSession()?.artifacts?.follow;
      if (!key || !follow) return undefined;
      return follow(key.split(":"), (events) => cb.current.onEvents?.(events), (lost) => cb.current.onRevoked?.(lost));
    }, [key]);
  }
  /** true, wenn die Live-Verbindung gerade unterbrochen ist (dann zeigen wir „Neu laden“). */
  function useLiveInterrupted() {
    const live = getSession()?.live;
    return React.useSyncExternalStore(live?.subscribe ?? noSub, () => {
      const st = live?.snapshot?.()?.status;
      return st === "retrying" || st === "error" || st === "unavailable";
    });
  }
  function useProfiles(keys) {
    const p = getSession()?.profiles;
    const snap = React.useSyncExternalStore(p?.subscribe ?? noSub, () => p?.snapshot?.() ?? EMPTY);
    const want = [...new Set(keys.filter(Boolean))].sort().join(",");
    React.useEffect(() => { if (want) { try { void p?.ensure?.(want.split(","))?.catch?.(() => {}); } catch { /* Namen optional */ } } }, [want]);
    return snap;
  }
  function person(profiles, pk) {
    const s = getSession();
    const prof = profiles.get?.(pk);
    const name = pk === s?.viewer ? "Du" : prof?.displayName || prof?.name || (pk ? pk.slice(0, 8) + "…" : "Unbekannt");
    const raw = typeof prof?.picture === "string" ? prof.picture : undefined;
    let picture;
    try { picture = raw?.startsWith("data:") ? raw : raw ? s?.media?.(raw, "small") ?? (raw.startsWith("https:") ? raw : undefined) : undefined; } catch { picture = undefined; }
    return { name, picture, isAgent: !!prof?.isAgent || !!prof?.bot };
  }
  function Author({ pk, avatarOnly = false }) {
    const profiles = useProfiles([pk]);
    const p = person(profiles, pk);
    return h("span", { className: "uds-sl-byline" },
      ui?.Avatar ? h(ui.Avatar, { src: p.picture, alt: "", fallback: p.name, size: "compact", shape: p.isAgent ? "squircle" : "circle" })
        : h("span", { className: "uds-sl-avatar", "aria-hidden": "true" }, p.name.slice(0, 1).toUpperCase()),
      h("span", { className: avatarOnly ? "uds-sr-only" : undefined }, p.name));
  }
  function Time({ sec }) {
    if (!sec) return null;
    if (ui?.RelativeTime) return h(ui.RelativeTime, { time: sec });
    const d = new Date(sec * 1000);
    const min = Math.round((Date.now() - d.getTime()) / 60000);
    const text = min < 1 ? "gerade eben" : min < 60 ? `vor ${min} Min.` : min < 24 * 60 ? `vor ${Math.round(min / 60)} Std.` : kit.when(sec);
    return h("time", { dateTime: d.toISOString(), title: d.toLocaleString("de-DE", { dateStyle: "full", timeStyle: "short" }) }, text);
  }

  // Dialog des Hosts (Portal, Fokus, Escape); ohne Host ein schwebendes Feld.
  function Modal({ title, description, onClose, actions, children, preventClose }) {
    if (ui?.Dialog) return h(ui.Dialog, { open: true, onOpenChange: (o) => { if (!o) onClose(); }, title, description, actions, preventClose }, children);
    return h("div", { role: "dialog", "aria-label": title, className: "uds-sl-picker" },
      h("div", { className: "uds-sl-row", style: { justifyContent: "space-between" } }, h("strong", null, title), h(kit.IconBtn, { icon: "x", label: "Schließen", onClick: onClose })),
      description ? h("p", { className: "text-body-sm text-subtle", style: { margin: 0 } }, description) : null,
      children,
      actions ? h("div", { className: "uds-sl-row", style: { justifyContent: "flex-end" } }, actions) : null);
  }
  // Aktionsmenü (Host-Menu); ohne Host einfache Knöpfe.
  function Actions({ label, icon = "dots", items }) {
    const shown = items.filter(Boolean);
    if (ui?.Menu) return h(ui.Menu, { "aria-label": label, icon: h(Icon, { name: icon }), align: "end", items: shown.map((i) => (i.kind && !ui.menuItemKinds ? { label: i.label, onSelect: () => i.onCheckedChange?.(!i.checked) } : i)).filter((i) => i.kind !== "separator" || ui.menuItemKinds) });
    return h("span", { className: "uds-sl-row" }, ...shown.filter((i) => i.kind !== "separator").map((i) =>
      h(Btn, { key: i.label, size: "sm", variant: i.tone === "destructive" ? "destructive" : "subtle", pressed: i.checked, disabled: i.disabled, onClick: i.kind === "checkbox" ? () => i.onCheckedChange(!i.checked) : i.onSelect }, i.label)));
  }

  // ---------- Eine Presenton-Folie in eigener React-Wurzel ----------
  function PSlide({ template, slide, scale, edit = false, onChange, channel }) {
    const ext = useExternal(channel);
    const ref = React.useRef(null);
    const handle = React.useRef(null);
    const emitted = React.useRef(null);
    const change = React.useRef(onChange);
    change.current = onChange;
    const [tpl, setTpl] = React.useState(null);
    React.useEffect(() => { let on = true; loadTemplate(template).then((t) => on && setTpl(t)).catch(() => on && setTpl({ fonts: {} })); return () => { on = false; }; }, [template]);
    const props = () => ({
      layout: slide.ui, template, channel, external: ext, edit, scale, slideId: slide.id, index: 0, fonts: tpl?.fonts,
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
    }, [slide.ui, scale, ext]);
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
  // Layout-Auswahl. Mit current (Folie): „Layout wechseln“ – die Kacheln zeigen den Inhalt der Folie im jeweiligen Layout.
  const AI_RELAYOUT_KEY = "uds-slides-relayout-ai.v1";
  function LayoutPicker({ template, onPick, onClose, current, agent }) {
    const [tpl, setTpl] = React.useState(null);
    const [withAi, setWithAi] = React.useState(() => { try { return localStorage.getItem(AI_RELAYOUT_KEY) === "1"; } catch { return false; } });
    const toggleAi = (v) => { setWithAi(v); try { localStorage.setItem(AI_RELAYOUT_KEY, v ? "1" : "0"); } catch { /* egal */ } };
    const [error, setError] = React.useState("");
    React.useEffect(() => { loadTemplate(template).then(setTpl).catch((e) => setError(errText(e))); }, [template]);
    const from = current && tpl ? tpl.layouts.find((l) => l.id === current.layout) : null;
    const preview = (l) => { if (!current) return l; try { return relayout(current, from, l).slide.ui; } catch { return l; } };
    return h(Modal, current ? { title: "Layout wechseln", description: "Der Inhalt der Folie wird übernommen, soweit er ins neue Layout passt.", onClose }
      : { title: "Folie hinzufügen", description: "Wähle ein Layout der Vorlage.", onClose },
      error ? h("p", { role: "alert", className: "uds-error" }, error) : null,
      current ? h("label", { className: "uds-sl-ai-toggle text-body-sm" + (agent ? "" : " text-subtle") },
        h("input", { type: "checkbox", checked: !!agent && withAi, disabled: !agent, onChange: (e) => toggleAi(e.target.checked) }),
        h("span", { className: "uds-sl-ai-mark", "aria-hidden": "true" }, h(Icon, { name: "sparkles" })),
        agent ? `Mit KI umstellen: ${agent.name} verteilt die Inhalte danach sinnvoll und kürzt, wo nötig.`
          : "Mit KI umstellen geht, wenn ein Agent im Chat-Kanal ist.") : null,
      !tpl ? h("p", { role: "status", className: "text-body-sm text-subtle" }, "Vorlage lädt …") :
        h("div", { className: "uds-sl-grid" }, ...tpl.layouts.map((l) => h("button", { key: l.id, type: "button", className: "uds-sl-pick", title: l.id,
          "aria-current": current && current.layout === l.id ? "true" : undefined, onClick: () => onPick(l, from, !!agent && withAi) },
          h(PSlide, { template, slide: { id: (current ? "re-" : "pick-") + l.id, ui: preview(l) }, scale: 200 / SLIDE_W }),
          h("span", null, l.id.replace(/_/g, " "), current && current.layout === l.id ? " (aktuell)" : "")))));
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
      first ? h(PSlide, { template: t.id, slide: { id: "tpl-" + t.id, ui: first }, scale: 200 / SLIDE_W }) : h("span", { style: { width: 200, height: 113, display: "block" } }),
      h("span", null, t.name));
  }

  // ---------- Präsentieren ----------
  // Vollbild für das Publikum oder Referentenansicht (aktuelle + nächste Folie, Notizen, Uhr, Laufzeit),
  // Laserpointer (L) und – wo Buzz zweite Fenster erlaubt – ein Publikumsfenster für den Beamer.
  // Das Publikumsfenster zeigt vorab gerenderte Bilder der Folien (gleiche Schriften wie im Editor) und den Laserpunkt.
  function useBox() {
    const [el, setEl] = React.useState(null);
    const [box, setBox] = React.useState({ w: 0, h: 0 });
    React.useLayoutEffect(() => {
      if (!el) return undefined;
      const ro = new ResizeObserver(([e]) => setBox({ w: Math.floor(e.contentRect.width), h: Math.floor(e.contentRect.height) }));
      ro.observe(el);
      return () => ro.disconnect();
    }, [el]);
    return [setEl, box];
  }
  const clock = (ms) => { const t = Math.max(0, Math.floor(ms / 1000)), hh = Math.floor(t / 3600), mm = Math.floor(t / 60) % 60, ss = t % 60;
    return (hh ? `${hh}:${String(mm).padStart(2, "0")}` : String(mm)) + ":" + String(ss).padStart(2, "0"); };
  function ShowSlide({ d, slide, box, laser, pt, onPoint, label }) {
    if (!slide || !box.w || !box.h) return null;
    const scale = Math.min(box.w / SLIDE_W, box.h / SLIDE_H);
    const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); onPoint?.({ x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)) }); };
    return h("div", { className: "uds-sl-showslide", "aria-label": label, style: { width: SLIDE_W * scale, height: SLIDE_H * scale, cursor: laser && onPoint ? "none" : undefined },
      onPointerMove: laser && onPoint ? move : undefined, onPointerLeave: laser && onPoint ? () => onPoint(null) : undefined },
      h(PSlide, { key: slide.id, template: d.deck.template, channel: d.channel, slide, scale }),
      laser && pt ? h("span", { className: "uds-sl-laser", "aria-hidden": "true", style: { left: `${pt.x * 100}%`, top: `${pt.y * 100}%` } }) : null);
  }
  function Show({ d, start = 0, onClose }) {
    const slides = d.deck.slides, n = slides.length;
    const [i, setI] = React.useState(Math.min(start, n - 1));
    const [mode, setMode] = React.useState("audience");
    const [notes, setNotes] = React.useState(false);
    const [laser, setLaser] = React.useState(false);
    const [pt, setPt] = React.useState(null);
    const [now, setNow] = React.useState(Date.now());
    const [t0, setT0] = React.useState(Date.now());
    const [fontSize, setFontSize] = React.useState(20);
    const [popup, setPopup] = React.useState(null);
    const [msg, setMsg] = React.useState("");
    const [shotTick, setShotTick] = React.useState(0);
    const shots = React.useRef(new Map());
    const ref = React.useRef(null);
    const [fullRef, fullBox] = useBox();
    const [mainRef, mainBox] = useBox();
    const [nextRef, nextBox] = useBox();
    const go = (k) => { setI((c) => Math.max(0, Math.min(n - 1, typeof k === "function" ? k(c) : k))); };
    React.useEffect(() => {
      ref.current?.focus();
      ref.current?.requestFullscreen?.().catch(() => {});
      const t = setInterval(() => setNow(Date.now()), 1000);
      return () => { clearInterval(t); if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); };
    }, []);
    const key = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) { go((x) => x + 1); e.preventDefault(); }
      else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) { go((x) => x - 1); e.preventDefault(); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(n - 1);
      else if (e.key === "Escape") { if (laser) setLaser(false); else onClose(); e.preventDefault(); }
      else if (e.key === "n" || e.key === "N") setNotes((x) => !x);
      else if (e.key === "p" || e.key === "P") setMode((m) => (m === "presenter" ? "audience" : "presenter"));
      else if (e.key === "l" || e.key === "L") { setLaser((x) => !x); setPt(null); }
      else if (e.key === "+" || e.key === "=") setFontSize((x) => Math.min(40, x + 2));
      else if (e.key === "-") setFontSize((x) => Math.max(12, x - 2));
    };
    const keyRef = React.useRef(key);
    keyRef.current = key;
    const slide = slides[i], next = slides[i + 1];

    // Publikumsfenster: Folienbilder vorab rendern, dann nur noch Bild + Laserpunkt austauschen.
    React.useEffect(() => {
      if (!popup) return undefined;
      let on = true;
      (async () => {
        const tpl = await loadTemplate(d.deck.template).catch(() => ({ fonts: {} }));
        bridge.template = d.deck.template;
        const order = [...slides.slice(i), ...slides.slice(0, i)];
        for (const s of order) {
          if (!on) return;
          const sig = s.id + ":" + JSON.stringify(s.ui).length;
          if (shots.current.get(s.id)?.sig === sig) continue;
          try {
            const cap = await captureSlide({ layout: s.ui, template: d.deck.template, fonts: tpl?.fonts, channel: d.channel, slideId: `show-${s.id}`, index: 0 }, { pixelRatio: 2, type: "image/jpeg" });
            shots.current.set(s.id, { sig, src: cap.image });
            if (on) setShotTick((x) => x + 1);
          } catch { /* Folie bleibt beim Platzhalter */ }
        }
      })();
      return () => { on = false; };
    }, [popup, d]);
    React.useEffect(() => {
      if (!popup) return;
      const shot = slide && shots.current.get(slide.id);
      popup.img.src = shot?.src ?? "";
      // display statt hidden: die Inline-Styles würden das hidden-Attribut überstimmen.
      popup.img.style.display = shot ? "block" : "none";
      popup.wait.style.display = shot ? "none" : "grid";
      popup.win.document.title = `${d.title} – Folie ${i + 1} von ${n}`;
    }, [popup, i, shotTick]);
    React.useEffect(() => {
      if (!popup) return;
      popup.dot.hidden = !(laser && pt);
      if (laser && pt) { popup.dot.style.left = `${pt.x * 100}%`; popup.dot.style.top = `${pt.y * 100}%`; }
    }, [popup, laser, pt]);
    React.useEffect(() => () => { try { popup?.win.close(); } catch { /* schon zu */ } }, [popup]);
    const openAudience = () => {
      if (popup && !popup.win.closed) { popup.win.focus(); return; }
      let win = null;
      try { win = window.open("", "uds-slides-publikum", "popup,width=1280,height=760"); } catch { win = null; }
      if (!win) { setMsg("Buzz erlaubt hier kein zweites Fenster. Nutze die Vollbild-Ansicht auf dem Beamer oder teile nur das Präsentationsfenster."); return; }
      const doc = win.document;
      doc.body.innerHTML = "";
      doc.body.style.cssText = "margin:0;background:#000;height:100vh;display:grid;place-items:center;overflow:hidden;font:16px system-ui,sans-serif;color:#aaa";
      const wrap = doc.createElement("div");
      wrap.style.cssText = "position:relative;width:min(100vw,177.78vh);aspect-ratio:16/9";
      const img = doc.createElement("img");
      img.alt = "Aktuelle Folie";
      img.style.cssText = "width:100%;height:100%;display:block";
      const wait = doc.createElement("p");
      wait.textContent = "Folie wird vorbereitet …";
      wait.style.cssText = "position:absolute;inset:0;display:grid;place-items:center;margin:0";
      const dot = doc.createElement("span");
      dot.hidden = true;
      dot.style.cssText = "position:absolute;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#ff2a2a;box-shadow:0 0 12px 4px rgba(255,40,40,.65);pointer-events:none";
      wrap.append(img, wait, dot);
      doc.body.append(wrap);
      doc.addEventListener("keydown", (e) => keyRef.current(e));
      doc.addEventListener("dblclick", () => { doc.documentElement.requestFullscreen?.().catch(() => {}); });
      win.addEventListener("pagehide", () => setPopup(null));
      setMsg("Publikumsfenster offen: auf den Beamer ziehen, Doppelklick für Vollbild.");
      setPopup({ win, img, wait, dot });
      setMode("presenter");
    };
    const bar = (extra) => h("div", { className: "uds-sl-showbar" },
      h("button", { type: "button", onClick: () => go(i - 1), "aria-label": "Zurück" }, "‹"),
      h("span", { role: "status" }, `${i + 1} / ${n}`),
      h("button", { type: "button", onClick: () => go(i + 1), "aria-label": "Weiter" }, "›"),
      ...extra,
      h("button", { type: "button", "aria-pressed": laser, onClick: () => { setLaser(!laser); setPt(null); ref.current?.focus(); } }, "Laserpointer (L)"),
      h("button", { type: "button", "aria-pressed": mode === "presenter", onClick: () => { setMode(mode === "presenter" ? "audience" : "presenter"); ref.current?.focus(); } }, mode === "presenter" ? "Vollbild (P)" : "Referentenansicht (P)"),
      h("button", { type: "button", onClick: openAudience }, popup ? "Publikumsfenster" : "Publikumsfenster öffnen"),
      h("button", { type: "button", onClick: onClose }, "Beenden (Esc)"));
    if (mode === "presenter") {
      return h("div", { ref, tabIndex: -1, className: "uds-sl-show uds-sl-presenter", role: "dialog", "aria-label": "Präsentation", "data-mode": "presenter", onKeyDown: key },
        h("header", { className: "uds-sl-ptop" },
          h("span", { className: "uds-sl-pclock", "aria-label": "Uhrzeit" }, new Date(now).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })),
          h("span", { className: "uds-sl-ptimer", "aria-label": "Laufzeit" }, clock(now - t0)),
          h("button", { type: "button", onClick: () => { setT0(Date.now()); setNow(Date.now()); } }, "Zeit neu starten"),
          h("span", { className: "uds-sl-pcount" }, `Folie ${i + 1} von ${n}`)),
        h("div", { className: "uds-sl-pmain", ref: mainRef },
          h(ShowSlide, { d, slide, box: mainBox, laser, pt, onPoint: setPt, label: "Aktuelle Folie" })),
        h("aside", { className: "uds-sl-pside" },
          h("p", { className: "uds-sl-plabel" }, next ? "Nächste Folie" : "Letzte Folie"),
          h("div", { className: "uds-sl-pnext", ref: nextRef }, next ? h(ShowSlide, { d, slide: next, box: nextBox, label: "Nächste Folie" }) : h("p", { className: "uds-sl-pend" }, "Ende der Präsentation")),
          h("div", { className: "uds-sl-plabel uds-sl-prow" }, "Notizen",
            h("span", null, h("button", { type: "button", "aria-label": "Notizen kleiner", onClick: () => setFontSize((x) => Math.max(12, x - 2)) }, "A−"),
              h("button", { type: "button", "aria-label": "Notizen größer", onClick: () => setFontSize((x) => Math.min(40, x + 2)) }, "A+"))),
          h("div", { className: "uds-sl-pnotes", style: { fontSize }, "aria-label": "Sprechernotizen" }, slide?.notes || h("span", { className: "uds-sl-pempty" }, "Keine Notizen zu dieser Folie."))),
        msg ? h("p", { className: "uds-sl-pmsg", role: "status" }, msg) : null,
        bar([]));
    }
    return h("div", { ref, tabIndex: -1, className: "uds-sl-show", role: "dialog", "aria-label": "Präsentation", "data-mode": "audience", onKeyDown: key },
      h("div", { ref: fullRef, className: "uds-sl-pfull" }, h(ShowSlide, { d, slide, box: fullBox, laser, pt, onPoint: setPt, label: "Folie" })),
      notes && slide?.notes ? h("div", { className: "uds-sl-notes" }, slide.notes) : null,
      msg ? h("p", { className: "uds-sl-pmsg", role: "status" }, msg) : null,
      bar([h("button", { key: "n", type: "button", "aria-pressed": notes, onClick: () => setNotes(!notes) }, "Notizen (N)")]));
  }

  // ---------- Teilen ----------
  // Wie Docs: der Mitglieder-Dialog des Hosts, Rollen über unseren Speicher (guest = nur lesen,
  // member = bearbeiten, admin = darf teilen) und „Allgemeiner Zugriff“ (privat oder Community: nur ansehen).
  function guardedAccess(s, d) {
    const det = s.channelDetails;
    const guard = async (channel, signal) => {
      if (channel !== d.channel) throw new Error("Dieser Speicher gehört nicht zu diesem Foliensatz.");
      await store.sharing(d, signal);
    };
    return {
      available: det.available, subscribe: det.subscribe, snapshot: det.snapshot,
      async load(channel, signal) { await guard(channel, signal); return det.load(channel, signal); },
      async save(base, draft, signal, active) {
        if (draft.visibility !== "private" && !(draft.visibility === "public" && draft.joinRole === "guest"))
          throw new Error("Wähle „Privat“ oder „Community: nur ansehen“.");
        await guard(base.channelId, signal);
        return det.save(base, draft, signal, active);
      },
      async check(channel, signal) { await guard(channel, signal); return det.check(channel, signal); },
    };
  }
  function HostShare({ d, trigger, onClose }) {
    const s = getSession();
    const { MembersDialog, GeneralAccess } = hostUi();
    const adm = s.memberAdministration;
    const roles = React.useSyncExternalStore(adm?.subscribe ?? noSub, () => adm?.snapshot?.(d.channel));
    const access = React.useMemo(() => (s.channelDetails ? guardedAccess(s, d) : null), [s, d.channel, d.id]);
    const attempt = React.useSyncExternalStore(access?.subscribe ?? noSub, () => access?.snapshot?.(d.channel));
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    React.useEffect(() => { void adm?.refresh?.(d.channel)?.catch?.(() => {}); }, [d.channel]);
    const change = async (c, signal) => {
      if (c.role === "owner") throw new Error("Der Besitz eines Foliensatzes kann nicht übertragen werden.");
      setBusy(true); setError("");
      try {
        const acc = c.role === "remove" ? "remove" : c.role === "guest" ? "read" : c.role === "admin" ? "admin" : "edit";
        await store.share(d, c.pubkey, acc, signal, { expectedRole: c.expectedRole });
        await adm?.refresh?.(d.channel);
      } catch (e) { setError(errText(e)); throw e; } finally { setBusy(false); }
    };
    return h(MembersDialog, {
      session: s, channelId: d.channel, trigger, close: onClose,
      title: "Foliensatz teilen", nonMemberLabel: "Nicht in diesem Foliensatz",
      description: "Der Zugriff umfasst den aktuellen Foliensatz und alle gespeicherten Fassungen.",
      shareLink: presentationLink(d),
      memberActions: { canAdd: roles?.status === "ready" && !!roles.authority?.canManage, pending: busy || attempt?.status === "saving", change },
      accessSettings: h("div", { className: "uds-sl-stack" },
        error ? h("p", { role: "alert", className: "uds-error" }, error) : null,
        GeneralAccess && access ? h(GeneralAccess, {
          capability: access, recovery: s.recovery, channelId: d.channel,
          ...(s.channels?.get?.(d.channel) ? { channel: s.channels.get(d.channel) } : {}),
          policy: {
            subject: "Foliensatz", allowPublic: false,
            visibilityDescription: (v) => (v === "public"
              ? "Alle in dieser Community können den Foliensatz und alle gespeicherten Fassungen ansehen."
              : "Nur Mitglieder des Foliensatzes sehen ihn und alle gespeicherten Fassungen."),
          },
        }) : null),
    });
  }
  // Ersatz ohne Host-Dialog (Testseite, ältere Buzz-Versionen).
  function ShareDialog({ d, onClose }) {
    const [state, setState] = React.useState(null);
    const [who, setWho] = React.useState("");
    const [access, setAccess] = React.useState("edit");
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    const profiles = useProfiles(state ? Object.keys(state.roles) : []);
    const nameOf = (pk) => person(profiles, pk).name;
    const load = () => store.sharing(d).then(setState).catch((e) => setError(errText(e)));
    React.useEffect(() => { void load(); }, [d.channel]);
    const run = async (pk, acc) => {
      setBusy(true); setError("");
      try { setState(await store.share(d, pk, acc)); setWho(""); } catch (e) { setError(errText(e)); } finally { setBusy(false); }
    };
    const key = () => {
      const v = who.trim();
      if (/^[0-9a-f]{64}$/.test(v)) return v;
      const hit = [...(profiles.entries?.() ?? [])].find(([, p]) => [p?.displayName, p?.name].some((x) => x && x.toLowerCase() === v.toLowerCase()));
      return hit?.[0];
    };
    const people = state ? Object.entries(state.roles) : [];
    return h(Modal, { title: "Foliensatz teilen", description: "Neue Foliensätze sind privat. Nur Personen in dieser Liste sehen ihn; ein Link allein gibt keinen Zugriff.", onClose },
      error ? h("p", { role: "alert", className: "uds-error" }, error) : null,
      !state ? h("p", { role: "status" }, "Lädt …") : h("ul", { className: "uds-sl-people" }, ...people.map(([pk, role]) => {
        const acc = role === "owner" ? "owner" : role === "admin" ? "admin" : role === "guest" ? "read" : "edit";
        return h("li", { key: pk }, h(Author, { pk }),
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
  function HistoryDialog({ d, canEdit, onRestore, onClose }) {
    const [list, setList] = React.useState(null);
    const [error, setError] = React.useState("");
    React.useEffect(() => { store.history(d).then(setList).catch((e) => setError(errText(e))); }, [d.revision]);
    const back = async (r) => { try { const full = await store.revision(d, r.revision); if (full) onRestore(full.deck, full.title); } catch (e) { setError(errText(e)); } };
    return h(Modal, { title: "Verlauf", description: "Wiederherstellen legt eine neue Fassung an; der Verlauf bleibt erhalten.", onClose },
      error ? h("p", { role: "alert", className: "uds-error" }, error) : null,
      !list ? h("p", { role: "status" }, "Lädt …") : h("ul", { className: "uds-sl-people" }, ...list.map((r, k) => h("li", { key: r.revision },
        h("span", { className: "uds-sl-byline" }, h(Author, { pk: r.editor, avatarOnly: true }), h(Time, { sec: r.updatedAt }), h("span", { className: "text-subtle" }, "· ", r.deleted ? "in den Papierkorb gelegt" : r.count + " Folien")),
        k === 0 || r.deleted || !canEdit ? h("span", { className: "text-body-sm text-subtle" }, k === 0 ? "aktuell" : "") : h(Btn, { size: "sm", onClick: () => back(r) }, "Wiederherstellen")))));
  }

  // ---------- Einfügen-Leiste über der Folie ----------
  // Presentons Editor bearbeitet nur Vorhandenes; neue Elemente hängen wir als eigene Komponente an (insert.js).
  // Bilder gehen in die Ablage (session.attachments, wie Chat-Anhänge), in der Folie steht nur die Adresse.
  const INSERT = [["text", "Text"], ["image", "Bild"], ["rect", "Rechteck"], ["ellipse", "Kreis"], ["arrow", "Pfeil"]];
  function InsertBar({ template, channel, onInsert }) {
    const [tpl, setTpl] = React.useState(null);
    const [busy, setBusy] = React.useState("");
    const [pct, setPct] = React.useState(-1);
    const [err, setErr] = React.useState("");
    const file = React.useRef(null);
    React.useEffect(() => { let on = true; loadTemplate(template).then((t) => on && setTpl(t)).catch(() => on && setTpl({})); return () => { on = false; }; }, [template]);
    const theme = themeOf(tpl);
    const canUpload = !!getSession()?.attachments?.upload;
    const pick = async (f) => {
      if (!f) return;
      if (!/^image\/(png|jpe?g|gif|webp|svg\+xml)$/.test(f.type)) { setErr("Bitte ein Bild (PNG, JPG, GIF, WebP oder SVG) wählen."); return; }
      setBusy("Bild wird vorbereitet …"); setPct(-1); setErr("");
      try {
        const up = getSession()?.attachments;
        if (!up?.upload) throw new Error("Hochladen ist in dieser Verbindung nicht möglich.");
        // Der Relay nimmt keine Bilder mit Metadaten (EXIF, ICC …); der Chat bereinigt vorher, wir auch.
        const img = await prepareImage(f);
        setBusy("Bild wird hochgeladen"); setPct(0);
        const res = await up.upload(img.file, channel, new AbortController().signal,
          (sent, total) => { if (total > 0) setPct(Math.min(100, Math.round((sent / total) * 100))); });
        onInsert(makeElement("image", theme, { url: res.url, width: img.width, height: img.height }));
      } catch (e) { setErr("Bild konnte nicht hochgeladen werden. " + errText(e)); }
      finally { setBusy(""); setPct(-1); if (file.current) file.current.value = ""; }
    };
    const status = busy
      ? h("span", { role: "status", "aria-live": "polite", className: "uds-sl-upload text-body-sm" },
          h("span", { className: "uds-sl-spinner", "aria-hidden": "true" }),
          pct >= 0 ? `${busy}: ${pct} %` : busy,
          pct >= 0 ? h("span", { className: "uds-sl-progress", "aria-hidden": "true" }, h("span", { style: { width: pct + "%" } })) : null)
      : null;
    return h("div", { className: "uds-sl-insert", role: "toolbar", "aria-label": "Einfügen", "aria-busy": busy ? "true" : undefined },
      ...INSERT.map(([kind, label]) => h(Btn, { key: kind, size: "sm", variant: "subtle", title: label + " einfügen",
        disabled: !!busy || (kind === "image" && !canUpload),
        onClick: () => { if (kind === "image") file.current?.click(); else onInsert(makeElement(kind, theme)); } },
        h("span", { className: "uds-sl-insert-btn" }, h(Icon, { name: kind }), label))),
      h("input", { ref: file, type: "file", accept: "image/png,image/jpeg,image/gif,image/webp,image/svg+xml", hidden: true, onChange: (e) => void pick(e.target.files?.[0]) }),
      status ?? (err ? h("span", { role: "alert", className: "uds-error text-body-sm" }, err) : h("span", { className: "text-caption text-subtle uds-sl-insert-hint" }, "Element anklicken zum Bearbeiten · Entf löscht")));
  }

  // ---------- Mit KI (Agent im Chat-Kanal) ----------
  const listOf = (s) => { const q = s?.channels; q?.ensureList?.(); return q?.list?.()?.channels ?? []; };
  function membersOf(s, ch) { return s?.channels?.get?.(ch)?.members ?? listOf(s).find((c) => c.id === ch)?.members ?? []; }
  // Auftrag an einen Agenten schicken; der Agent bekommt vorher Bearbeiten-Zugriff, wenn nötig. → true, wenn neu geteilt.
  async function sendToAgent({ d, agent, channel, canShare, text }) {
    const s = getSession();
    if (!s?.messages?.send) throw new Error("Nachrichten senden ist auf dieser Verbindung nicht möglich.");
    const sh = await store.sharing(d);
    const role = sh.roles[agent.pubkey];
    const shared = !role || role === "guest";
    if (shared) {
      if (!canShare) throw new Error(`${agent.name} hat keinen Bearbeiten-Zugriff, und du darfst diesen Foliensatz nicht teilen. Bitte die Besitzer:in, ihn mit ${agent.name} zu teilen.`);
      await store.share(d, agent.pubkey, "edit");
    }
    await s.messages.send(channel, text, [agent.pubkey]);
    return shared;
  }
  // Erster Agent im Chat-Kanal (für „Mit KI umstellen“ beim Layoutwechsel).
  function useChannelAgent(channel) {
    const s = getSession();
    const memberKeys = channel ? membersOf(s, channel) : [];
    const profiles = useProfiles(memberKeys);
    return agentsIn(memberKeys, profiles, s?.viewer)[0] ?? null;
  }
  function AiBar({ d, slideNo, chatChannel, canShare }) {
    const s = getSession();
    const [chans, setChans] = React.useState(null);
    const [channel, setChannel] = React.useState(chatChannel ?? "");
    const [agent, setAgent] = React.useState("");
    const [scope, setScope] = React.useState("deck");
    const [prompt, setPrompt] = React.useState("");
    const [busy, setBusy] = React.useState(false);
    const [msg, setMsg] = React.useState(null);
    // Ohne Chat-Kanal (Seite im Dock): Kanäle mit Agenten zur Auswahl.
    React.useEffect(() => { if (!chatChannel) kit.channels().then((cs) => setChans(cs.filter((c) => !c.dm))).catch(() => setChans([])); }, [chatChannel]);
    const memberKeys = channel ? membersOf(s, channel) : [];
    const profiles = useProfiles(memberKeys);
    const agents = agentsIn(memberKeys, profiles, s?.viewer);
    React.useEffect(() => { if (!agents.some((a) => a.pubkey === agent)) setAgent(agents[0]?.pubkey ?? ""); }, [agents.map((a) => a.pubkey).join(",")]);
    const chosen = agents.find((a) => a.pubkey === agent);
    const send = async (e) => {
      e?.preventDefault?.();
      if (!prompt.trim() || !chosen || !channel) return;
      setBusy(true); setMsg(null);
      try {
        const text = aiMessage({ agent: chosen, title: d.title, link: presentationLink(d), scope, slideNo, slideCount: d.deck.slides.length, prompt });
        const shared = await sendToAgent({ d, agent: chosen, channel, canShare, text });
        setPrompt("");
        setMsg({ ok: true, text: `Auftrag an ${chosen.name} im Chat geschickt${shared ? " (darf den Foliensatz jetzt bearbeiten)" : ""}. Änderungen erscheinen hier live.` });
      } catch (err) { setMsg({ ok: false, text: errText(err) }); } finally { setBusy(false); }
    };
    const noAgent = channel && !agents.length;
    return h("form", { className: "uds-sl-ai", onSubmit: send, "aria-label": "Mit KI ändern" },
      h("span", { className: "uds-sl-ai-mark", "aria-hidden": "true" }, h(Icon, { name: "sparkles" })),
      h("input", { className: "uds-sl-ai-input", "aria-label": "Auftrag an die KI", placeholder: scope === "slide" ? `Folie ${slideNo} ändern, z. B. „kürzer, als Tabelle“` : "Was soll die KI tun? z. B. „Mach 6 Folien zum Thema …“", value: prompt, disabled: busy, onChange: (e) => setPrompt(e.target.value) }),
      h("select", { "aria-label": "Umfang", value: scope, onChange: (e) => setScope(e.target.value) },
        h("option", { value: "deck" }, "Ganzer Satz"), h("option", { value: "slide", disabled: !slideNo }, `Folie ${slideNo || ""}`)),
      !chatChannel ? h("select", { "aria-label": "Kanal", value: channel, onChange: (e) => setChannel(e.target.value) },
        h("option", { value: "" }, chans === null ? "Kanäle laden …" : "Kanal wählen"),
        ...(chans ?? []).map((c) => h("option", { key: c.id, value: c.id }, "#" + c.name))) : null,
      agents.length > 1 ? h("select", { "aria-label": "Agent", value: agent, onChange: (e) => setAgent(e.target.value) }, ...agents.map((a) => h("option", { key: a.pubkey, value: a.pubkey }, a.name))) : null,
      h(Btn, { type: "submit", size: "sm", variant: "prominent", loading: busy, disabled: !prompt.trim() || !chosen }, chosen ? `An ${chosen.name}` : "Senden"),
      noAgent ? h("p", { className: "uds-sl-ai-msg text-caption text-subtle", role: "status" }, "In diesem Kanal ist kein Agent. Hole einen Agenten in den Kanal, dann kann er den Foliensatz ändern.") :
        !channel ? h("p", { className: "uds-sl-ai-msg text-caption text-subtle" }, "Wähle den Kanal, in dem dein Agent arbeitet. Der Auftrag erscheint dort als Nachricht.") :
        msg ? h("p", { className: "uds-sl-ai-msg text-caption " + (msg.ok ? "text-subtle" : "uds-error"), role: msg.ok ? "status" : "alert" }, msg.text) : null);
  }

  // Hinweis wie Docs („This doc includes images from other sites“): fremde Bilder erst auf Wunsch laden.
  function ExternalNotice({ d }) {
    const allowed = useExternal(d.channel);
    const [err, setErr] = React.useState("");
    const has = React.useMemo(() => hasExternalImages(d.deck.slides), [d.deck.slides]);
    if (!has || allowed) return null;
    return h("div", { className: "uds-sl-notice text-body-sm", role: "status" },
      "Dieser Foliensatz enthält Bilder von anderen Websites. Sie werden erst geladen, wenn du es erlaubst.",
      h(Btn, { size: "sm", onClick: () => external.show(d.channel) }, "Bilder anzeigen"),
      h(Btn, { size: "sm", variant: "ghost", onClick: () => { if (!external.always()) setErr("Einstellung konnte auf diesem Gerät nicht gespeichert werden."); } }, "Immer anzeigen"),
      err ? h("span", { role: "alert", className: "uds-error" }, err) : null);
  }

  // Ungespeicherte Fassungen bleiben in dieser Sitzung erhalten, auch wenn man den Foliensatz verlässt, während
  // das Speichern scheitert (wie Docs: „Browsing within Docs retains unsaved drafts for the connected session“).
  const drafts = new Map();

  // ---------- Editor ----------
  // compact: neben dem Chat (ohne Zurück); onTitle meldet den Titel für den Tab.
  // ---------- Besprechung ----------
  const SEEN_KEY = "uds-slides-discussion-seen.v1";
  const readSeen = (k) => { try { return Number(JSON.parse(localStorage.getItem(SEEN_KEY) || "{}")[k]) || 0; } catch { return 0; } };
  const writeSeen = (k, at) => { try { const all = JSON.parse(localStorage.getItem(SEEN_KEY) || "{}"); all[k] = at; localStorage.setItem(SEEN_KEY, JSON.stringify(all)); } catch { /* egal */ } };
  /** Nachrichten im Speicher-Kanal: erstes Lesen, live über subscribeLive (wenn der Host den Kanal führt), sonst alle 15 s. */
  function useDiscussion(d) {
    const [messages, setMessages] = React.useState(null);
    const [error, setError] = React.useState("");
    const key = d ? `${d.channel}:${d.id}` : "";
    const load = React.useCallback(async (signal) => {
      if (!d) return;
      try { setMessages(discussionOf(await store.readDiscussion(d, signal), d.channel)); setError(""); }
      catch (e) { if (!signal?.aborted) setError(errText(e)); }
    }, [key]);
    React.useEffect(() => {
      if (!d) return undefined;
      const ac = new AbortController();
      void load(ac.signal);
      const poll = setInterval(() => { if (document.visibilityState !== "hidden") void load(ac.signal); }, 15_000);
      let off = () => {};
      try {
        const sub = getSession()?.subscribeLive;
        if (sub) off = sub((batch) => {
          const list = Array.isArray(batch) ? batch : batch?.events ?? (batch?.event ? [batch.event] : []);
          if (list.some((x) => { const e = x?.event ?? x; return (e?.kind === 9 || e?.kind === 5) && tagOf(e, "h") === d.channel; })) void load(ac.signal);
        }) ?? off;
      } catch { /* nur Abfragen */ }
      return () => { ac.abort(); clearInterval(poll); off(); };
    }, [key]);
    return { messages, error, reload: () => load() };
  }
  const CONTEXT_TAIL = /\n\nBetrifft [^\n]*\]\(buzz:\/\/plugin[^)]*\)\.?$/;
  function Discussion({ d, slides, slideId, slideNo, canWrite, members, discussion, onJump, active }) {
    const s = getSession();
    const [text, setText] = React.useState("");
    const [onSlide, setOnSlide] = React.useState(false);
    const [agent, setAgent] = React.useState("");
    const [busy, setBusy] = React.useState(false);
    const [err, setErr] = React.useState("");
    const listRef = React.useRef(null);
    const { messages, error, reload } = discussion;
    const keys = [...new Set([...(messages ?? []).map((m) => m.pubkey), ...members])];
    const profiles = useProfiles(keys);
    const agents = agentsIn(members, profiles, s?.viewer);
    const last = messages?.at(-1)?.at ?? 0;
    React.useEffect(() => { if (active && last) writeSeen(`${d.channel}:${d.id}`, last); }, [active, last]);
    React.useEffect(() => { const el = listRef.current; if (el) el.scrollTop = el.scrollHeight; }, [messages?.length, active]);
    const send = async (e) => {
      e?.preventDefault?.();
      if (!text.trim() || busy) return;
      setBusy(true); setErr("");
      try {
        const chosen = agents.find((a) => a.pubkey === agent);
        const ref = onSlide && slideId ? `Folie ${slideNo} von ${slides.length}` : `den Foliensatz (${slides.length} Folien)`;
        await store.sendDiscussion(d, { text, slide: onSlide ? slideId : undefined, agents: chosen ? [chosen] : [],
          context: `Betrifft ${ref} in [🖼 ${String(d.title).replace(/[\\[\]]/g, "\\$&")}](${presentationLink(d)}).` });
        setText(""); setAgent("");
        await reload();
      } catch (x) { setErr(errText(x)); } finally { setBusy(false); }
    };
    return h("section", { className: "uds-sl-talk", "aria-label": "Besprechung" },
      h("div", { ref: listRef, className: "uds-sl-talk-list", role: "log", "aria-live": "polite" },
        messages === null ? h("p", { className: "text-caption text-subtle", role: "status" }, error || "Besprechung lädt …")
          : !messages.length ? h("p", { className: "text-caption text-subtle" }, "Noch keine Nachrichten. Fragen, Ideen und Absprachen zu diesem Foliensatz gehören hierher; nur Personen mit Zugriff sehen sie.")
          : messages.map((m) => h("article", { key: m.id, className: "uds-sl-msg", "data-mine": m.pubkey === s?.viewer ? "" : undefined },
            h("header", { className: "text-caption text-secondary" }, h(Author, { pk: m.pubkey }), " · ", h(Time, { sec: m.at }),
              m.slide ? h("button", { type: "button", className: "uds-sl-chip", onClick: () => onJump(m.slide), title: "Zur Folie springen" }, slideLabel(slides, m.slide)) : null),
            h("p", { className: "text-body-sm uds-sl-msg-text" }, m.text.replace(CONTEXT_TAIL, ""))))),
      error && messages ? h("p", { className: "uds-error text-caption", role: "alert" }, error) : null,
      canWrite ? h("form", { className: "uds-sl-talk-form", onSubmit: send },
        h("textarea", { rows: 3, value: text, placeholder: "Nachricht an alle mit Zugriff …", "aria-label": "Nachricht", disabled: busy,
          onChange: (e) => setText(e.target.value),
          onKeyDown: (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); void send(); } } }),
        h("div", { className: "uds-sl-row" },
          h("label", { className: "uds-sl-check text-caption" }, h("input", { type: "checkbox", checked: onSlide, disabled: !slideId, onChange: (e) => setOnSlide(e.target.checked) }), ` Zu Folie ${slideNo || ""}`),
          agents.length ? h("select", { "aria-label": "Agent erwähnen", value: agent, onChange: (e) => setAgent(e.target.value) },
            h("option", { value: "" }, "Ohne Agent"), ...agents.map((a) => h("option", { key: a.pubkey, value: a.pubkey }, "@" + a.name))) : null,
          h(Btn, { type: "submit", size: "sm", variant: "prominent", loading: busy, disabled: !text.trim() }, "Senden")),
        err ? h("p", { className: "uds-error text-caption", role: "alert" }, err) : null)
        : h("p", { className: "text-caption text-subtle" }, "Du kannst diesen Foliensatz nur lesen."));
  }

  function Editor({ channel, id, onBack, compact = false, onTitle, chatChannel }) {
    const [d, setD] = React.useState(null);
    const [error, setError] = React.useState("");
    const [notice, setNotice] = React.useState("");
    const [cur, setCur] = React.useState(0);
    const [status, setStatus] = React.useState("");
    const [dialog, setDialog] = React.useState(null);
    const [exp, setExp] = React.useState("");
    const chatAgent = useChannelAgent(chatChannel);
    const exporting = React.useRef(false);
    // Rückgängig/Wiederholen für den ganzen Satz; Auswahl in der Folienleiste (ids), Anker für ⇧-Klick.
    const hist = React.useRef(null);
    if (!hist.current) hist.current = createHistory();
    const [, histTick] = React.useReducer((x) => x + 1, 0);
    const [sel, setSel] = React.useState([]);
    const anchor = React.useRef("");
    const [drop, setDrop] = React.useState(null);
    const dragIds = React.useRef(null);
    const railRef = React.useRef(null);
    // Rasteransicht: alle Folien als Kacheln zum Umsortieren, pro Kachel ein „…“-Menü.
    const [grid, setGrid] = React.useState(false);
    const doExport = async (kind) => {
      if (exporting.current) return;
      exporting.current = true;
      try { await flush(); } catch { /* Fehler zeigt flush selbst */ }
      const n = d.deck.slides?.length ?? 0;
      setExp(`Export wird vorbereitet … (0 von ${n})`);
      try {
        const m = await import("./export-v2.js");
        const step = (k, all) => setExp(`Exportiere Folie ${k} von ${all} …`);
        const blob = kind === "pdf" ? await m.deckToPdf(d.title, d.deck, step) : await m.deckToPptxV2(d.title, d.deck, step);
        const name = m.safeName(d.title) + (kind === "pdf" ? ".pdf" : ".pptx");
        m.download(blob, name);
        setExp(m.savedNote(kind, name) + (kind === "pdf" ? "" : " Texte sind bearbeitbar, Bilder und Formen liegen als Folienbild darunter."));
        setTimeout(() => setExp((v) => (/gespeichert/.test(v) ? "" : v)), 12000);
      } catch (e) { setExp(""); setError("Export fehlgeschlagen: " + errText(e)); }
      finally { exporting.current = false; }
    };
    const [show, setShow] = React.useState(false);
    const [me, setMe] = React.useState(undefined);
    const [shareOk, setShareOk] = React.useState(false);
    const [revoked, setRevoked] = React.useState(false);
    const pending = React.useRef(null);
    const timer = React.useRef(0);
    const saving = React.useRef(Promise.resolve());
    const inflight = React.useRef(0);
    const mine = React.useRef(new Set());
    const latest = React.useRef(null);
    latest.current = d;
    const shareTrigger = React.useRef(null);
    const [stageRef, stageW] = useWidth();
    const interrupted = useLiveInterrupted();
    const canEdit = !revoked && !!me && me !== "read" && !d?.deleted;

    const [members, setMembers] = React.useState([]);
    const loadSharing = React.useCallback((signal) => store.sharing({ channel, id }, signal).then((s) => { setMe(s.me ?? "read"); setShareOk(!!s.canShare); setMembers(Object.keys(s.roles ?? {})); }).catch(() => setMe((m) => m ?? "read")), [channel, id]);
    const refresh = React.useCallback(async () => {
      try {
        const fresh = await store.get(channel, id);
        if (!fresh) { setError("Foliensatz nicht gefunden oder nicht mehr für dich freigegeben."); return; }
        // Eigene ungespeicherte Änderungen nicht überschreiben; das Speichern führt dann pro Folie zusammen.
        if (pending.current || inflight.current || fresh.revision === latest.current?.revision) return;
        const by = fresh.editor !== getSession()?.viewer ? fresh.editor : null;
        hist.current.clear(); histTick();
        setD(fresh);
        if (by) setNotice(by);
      } catch (e) { setError(errText(e)); }
    }, [channel, id]);
    React.useEffect(() => {
      const ac = new AbortController();
      store.get(channel, id, ac.signal).then((x) => {
        if (!x) { setError("Foliensatz nicht gefunden oder nicht für dich freigegeben."); return; }
        const draft = drafts.get(`${channel}:${id}`);
        if (!draft) { setD(x); return; }
        // Nicht gespeicherte Fassung zurückholen; beim Speichern wird pro Folie mit neueren Änderungen zusammengeführt.
        pending.current = draft;
        setD({ ...x, deck: draft.deck, title: draft.title });
        setStatus("Ungespeicherte Änderungen");
        setNotice("");
        timer.current = setTimeout(() => void flush(), SAVE_DELAY);
      }).catch((e) => setError(errText(e)));
      void loadSharing(ac.signal);
      return () => ac.abort();
    }, [channel, id]);
    React.useEffect(() => { if (d) onTitle?.(d.title); }, [d?.title]);
    const discussion = useDiscussion(d);
    const [sideTab, setSideTab] = React.useState("slide");
    // Live wie Docs: neue Revisionen anderer übernehmen, Rollenänderungen sofort anwenden.
    useFollow([channel], (events) => {
      if (events.some((e) => e.kind === 45010 && tagOf(e, "d") === id && !mine.current.has(e.id) && e.id !== latest.current?.revision)) void refresh();
      if (events.some((e) => e.kind === 39002 || e.kind === 39000)) void loadSharing();
    }, () => { setRevoked(true); setError("Dein Zugriff auf diesen Foliensatz wurde entfernt."); });

    const flush = React.useCallback(() => {
      clearTimeout(timer.current);
      const job = pending.current;
      if (!job) return saving.current;
      pending.current = null;
      inflight.current++;
      setStatus("Speichert …");
      saving.current = saving.current.then(async () => {
        try {
          const out = await store.save(job.base, job.deck, undefined, job.title);
          if (drafts.get(`${channel}:${id}`) === job) drafts.delete(`${channel}:${id}`);
          mine.current.add(out.revision);
          setD((prev) => ({ ...out, deck: prev && !pending.current && !out.merged ? prev.deck : out.deck, title: pending.current ? prev.title : out.title }));
          setStatus(out.merged ? "Mit Änderungen anderer zusammengeführt" : "");
        } catch (e) { setStatus("Speichern pausiert"); setError("Speichern fehlgeschlagen; deine Fassung bleibt erhalten. " + errText(e)); pending.current = pending.current ?? job; drafts.set(`${channel}:${id}`, pending.current); }
        finally { inflight.current--; }
      });
      return saving.current;
    }, [channel, id]);
    React.useEffect(() => () => { void flush(); }, [flush]);
    const change = (fn, title, kind = "edit") => {
      setD((prev) => {
        const deck = cleanDeck(fn(structuredClone(prev.deck)));
        if (kind && JSON.stringify(deck) !== JSON.stringify(prev.deck)) { hist.current.record(prev.deck, kind); queueMicrotask(histTick); }
        pending.current = { base: pending.current?.base ?? prev, deck, title: title ?? pending.current?.title ?? prev.title };
        clearTimeout(timer.current);
        timer.current = setTimeout(() => void flush(), SAVE_DELAY);
        setStatus("Ungespeicherte Änderungen");
        return { ...prev, deck, ...(title !== undefined ? { title } : {}) };
      });
    };
    const travel = (dir) => {
      const now = latest.current?.deck;
      const back = now && (dir < 0 ? hist.current.undo(now) : hist.current.redo(now));
      if (!back) return false;
      change(() => structuredClone(back), undefined, null);
      histTick();
      return true;
    };
    // Tasten: in der Folienleiste vor Presentons eigenen Kürzeln (Capture auf window), sonst ⌘Z/⇧⌘Z für den Satz,
    // wenn weder ein Eingabefeld noch die aktive Folie (Presentons eigenes Rückgängig) die Taste genommen hat.
    const keyRefs = React.useRef({});
    keyRefs.current.travel = travel;
    const pageRef = React.useRef(null);
    React.useEffect(() => {
      const editable = (t) => t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      const onCapture = (e) => { if (railRef.current?.contains(e.target) && !e.target.closest?.("[data-tile-menu]")) keyRefs.current.rail?.(e); };
      const onBubble = (e) => {
        if (e.defaultPrevented || e.isComposing || editable(e.target) || !(e.metaKey || e.ctrlKey) || e.altKey) return;
        if (e.target !== document.body && !pageRef.current?.contains(e.target)) return;
        const k = e.key.toLowerCase();
        if (k !== "z" && k !== "y") return;
        if (keyRefs.current.travel(k === "y" || e.shiftKey ? 1 : -1)) e.preventDefault();
      };
      window.addEventListener("keydown", onCapture, true);
      window.addEventListener("keydown", onBubble);
      return () => { window.removeEventListener("keydown", onCapture, true); window.removeEventListener("keydown", onBubble); };
    }, []);
    const header = (title) => compact ? null : h(kit.Header, { title, onBack, backLabel: "Alle Foliensätze" });
    if (error && !d) return h(kit.Plain, { label: "Folien" }, header("Folien"), h(kit.Body, null, h("p", { role: "alert", className: "uds-error" }, error)));
    if (!d) return h(kit.Plain, { label: "Folien" }, header("Folien"), h(kit.Body, null, h("p", { role: "status", className: "text-body-sm text-subtle" }, "Foliensatz lädt …")));
    const slides = d.deck.slides;
    const at = Math.min(cur, Math.max(0, slides.length - 1));
    const slide = slides[at];
    const viewer = getSession()?.viewer;
    const unread = discussion.messages && sideTab !== "talk" ? unreadCount(discussion.messages, viewer, readSeen(`${d.channel}:${d.id}`)) : 0;
    const scale = stageW ? Math.min((stageW - 48) / SLIDE_W, 1) : 0;
    const picked = (() => { const ok = sel.filter((x) => slides.some((s) => s.id === x)); return ok.length && slide && ok.includes(slide.id) ? ok : slide ? [slide.id] : []; })();
    const goTo = (id) => { const k = d.deck.slides.findIndex((s) => s.id === id); if (k >= 0) setCur(k); };
    const nudge = (dir, ids = picked) => {
      const next = nudgeSlides(slides, ids, dir);
      change((deck) => { deck.slides = nudgeSlides(deck.slides, ids, dir); return deck; }, undefined, "rail");
      setCur(Math.max(0, next.findIndex((s) => s.id === (ids.includes(slide?.id) ? slide.id : ids[0]))));
      if (!ids.includes(slide?.id)) { setSel(ids); anchor.current = ids[0]; }
    };
    const duplicate = (ids = picked) => {
      const r = duplicateSlides(slides, ids, newSlideId);
      // Dieselben neuen ids im gespeicherten Satz verwenden wie in der Vorschau-Rechnung.
      change((deck) => { const it = r.ids[Symbol.iterator](); deck.slides = duplicateSlides(deck.slides, ids, () => it.next().value ?? newSlideId()).slides; return deck; }, undefined, "rail");
      if (r.ids.length) { setSel(r.ids); anchor.current = r.ids[0]; setCur(r.slides.findIndex((s) => s.id === r.ids[0])); }
    };
    const remove = (ids = picked) => {
      const r = deleteSlides(slides, ids);
      change((deck) => { deck.slides = deleteSlides(deck.slides, ids).slides; return deck; }, undefined, "rail");
      setCur(r.at); setSel([]); anchor.current = "";
    };
    const dropTo = (to) => {
      const ids = dragIds.current ?? picked;
      dragIds.current = null; setDrop(null);
      const next = moveSlides(slides, ids, to);
      if (next.every((s, i) => s.id === slides[i].id)) return;
      change((deck) => { deck.slides = moveSlides(deck.slides, ids, to); return deck; }, undefined, "rail");
      setSel(ids); setCur(next.findIndex((s) => s.id === (ids.includes(slide?.id) ? slide.id : ids[0])));
    };
    const clickThumb = (e, s, k) => {
      e.currentTarget.focus?.(); // Safari/WebKit fokussiert Knöpfe beim Klick nicht; Tastenkürzel brauchen den Fokus in der Leiste.
      const mode = e.shiftKey ? "range" : e.metaKey || e.ctrlKey ? "toggle" : "plain";
      const r = selectAfterClick(slides, picked, anchor.current || slide?.id, s.id, mode);
      anchor.current = r.anchor; setSel(r.selected);
      if (mode === "toggle" && !r.selected.includes(s.id)) goTo(r.selected[r.selected.length - 1]); else setCur(k);
    };
    const railKey = (e) => {
      const mod = e.metaKey || e.ctrlKey, key = e.key.toLowerCase();
      let done = true;
      if (mod && key === "z") { if (!e.shiftKey) travel(-1); else travel(1); }
      else if (mod && key === "y") travel(1);
      else if (grid && e.key === "Enter" && !mod && slides.length) open(at);
      else if (grid && e.key === "Escape") setGrid(false);
      else if (!canEdit && !/^Arrow/.test(e.key)) done = false;
      else if (!canEdit && e.altKey) done = false;
      else if (mod && key === "d") duplicate();
      else if (mod && key === "a") { setSel(slides.map((s) => s.id)); anchor.current = slides[0]?.id ?? ""; }
      else if ((e.key === "Delete" || e.key === "Backspace") && !mod) remove();
      else if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowLeft")) nudge(-1);
      else if (e.altKey && (e.key === "ArrowDown" || e.key === "ArrowRight")) nudge(1);
      else if (!e.altKey && !mod && (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        // Im Raster springen ↑/↓ eine Zeile (Spaltenzahl aus dem CSS-Raster), sonst eine Folie.
        const step = grid && (e.key === "ArrowUp" || e.key === "ArrowDown") ? Math.max(1, getComputedStyle(railRef.current).gridTemplateColumns.split(" ").filter(Boolean).length) : 1;
        const k = Math.max(0, Math.min(slides.length - 1, at + (e.key === "ArrowUp" || e.key === "ArrowLeft" ? -step : step)));
        if (e.shiftKey) { const r = selectAfterClick(slides, picked, anchor.current || slide?.id, slides[k].id, "range"); setSel(r.selected); } else { setSel([slides[k].id]); anchor.current = slides[k].id; }
        setCur(k);
        queueMicrotask(() => railRef.current?.querySelectorAll(".uds-sl-thumb")[k]?.focus());
      } else done = false;
      if (done) { e.preventDefault(); e.stopPropagation(); }
    };
    keyRefs.current.rail = railKey;
    const dropAt = (e, k) => {
      const r = e.currentTarget.getBoundingClientRect();
      const row = grid || (railRef.current && getComputedStyle(railRef.current).flexDirection === "row");
      const after = row ? e.clientX > r.left + r.width / 2 : e.clientY > r.top + r.height / 2;
      return after ? k + 1 : k;
    };
    const open = (k) => { setCur(k); setSel([slides[k].id]); anchor.current = slides[k].id; setGrid(false); };
    const tileMenu = (s, k) => {
      const ids = picked.includes(s.id) ? picked : [s.id];
      const n = ids.length, first = slides.findIndex((x) => ids.includes(x.id)), last = slides.findLastIndex((x) => ids.includes(x.id));
      return h("span", { "data-tile-menu": "" }, h(Actions, { label: `Aktionen für Folie ${k + 1}`, items: [
        { label: "Öffnen", onSelect: () => open(k) },
        canEdit ? { label: n > 1 ? `${n} Folien duplizieren` : "Duplizieren", onSelect: () => duplicate(ids) } : null,
        canEdit && first > 0 ? { label: "Nach vorne", onSelect: () => nudge(-1, ids) } : null,
        canEdit && last < slides.length - 1 ? { label: "Nach hinten", onSelect: () => nudge(1, ids) } : null,
        canEdit ? { kind: "separator", label: "—" } : null,
        canEdit ? { label: n > 1 ? `${n} Folien löschen` : "Löschen", tone: "destructive", onSelect: () => remove(ids) } : null,
      ] }));
    };
    // Gemeinsame Eigenschaften der Vorschaubilder in Leiste und Raster (Auswahl, Ziehen, Ablegen).
    const thumbProps = (s, k) => ({ type: "button", className: "uds-sl-thumb", "aria-current": k === at, "aria-pressed": picked.length > 1 ? picked.includes(s.id) : undefined,
      "data-selected": picked.includes(s.id) ? "" : undefined, "aria-label": `Folie ${k + 1}`, onClick: (e) => clickThumb(e, s, k), draggable: canEdit,
      onDragStart: canEdit ? (e) => { dragIds.current = picked.includes(s.id) ? picked : [s.id]; if (!picked.includes(s.id)) { setSel([s.id]); setCur(k); } e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", `Folie ${k + 1}`); } catch { /* egal */ } } : undefined,
      onDragEnd: () => { dragIds.current = null; setDrop(null); } });
    const dropProps = (k) => canEdit ? {
      "data-drop": drop && drop.k === k ? drop.side : undefined,
      onDragOver: (e) => { if (!dragIds.current) return; e.preventDefault(); e.dataTransfer.dropEffect = "move"; const to = dropAt(e, k); const side = to > k ? "after" : "before"; if (!drop || drop.k !== k || drop.side !== side) setDrop({ k, side }); },
      onDragLeave: (e) => { if (e.currentTarget.contains(e.relatedTarget)) return; setDrop((x) => (x && x.k === k ? null : x)); },
      onDrop: (e) => { if (!dragIds.current) return; e.preventDefault(); dropTo(dropAt(e, k)); } } : {};
    const byline = d.deleted ? "Im Papierkorb" : !canEdit ? (me === undefined ? "" : "Nur lesen") : status;

    return h("div", { ref: pageRef, className: "uds-page uds-sl-v2", "aria-label": d.title },
      h("div", { className: "uds-sl-bar" },
        onBack && !compact ? h(kit.IconBtn, { icon: "back", label: "Alle Foliensätze", onClick: async () => { await flush(); onBack(); } }) : null,
        h("div", { className: "uds-sl-head" },
          h("input", { className: "uds-sl-name text-heading", "aria-label": "Titel", value: d.title, readOnly: !canEdit, onChange: (e) => change((x) => x, e.target.value) }),
          h("p", { className: "uds-sl-byline text-caption text-secondary" },
            h(Author, { pk: d.editor }), " · ",
            h("span", { role: "status" }, byline && byline !== "Gespeichert" ? byline : h(React.Fragment, null, "Gespeichert ", h(Time, { sec: d.updatedAt }))))),
        h("div", { className: "uds-sl-actions" },
          interrupted ? h(kit.IconBtn, { icon: "refresh", label: "Foliensatz neu laden", onClick: () => { void refresh(); void loadSharing(); } }) : null,
          canEdit ? h(kit.IconBtn, { icon: h(Icon, { name: "undo" }), label: "Rückgängig (Befehl+Z)", disabled: !hist.current.canUndo, onClick: () => travel(-1) }) : null,
          canEdit ? h(kit.IconBtn, { icon: h(Icon, { name: "redo" }), label: "Wiederholen (Umschalt+Befehl+Z)", disabled: !hist.current.canRedo, onClick: () => travel(1) }) : null,
          slides.length ? h(kit.IconBtn, { icon: h(Icon, { name: grid ? "slide" : "grid" }), label: grid ? "Zurück zur Folie" : "Rasteransicht", onClick: () => setGrid((g) => !g) }) : null,
          h("span", { ref: shareTrigger, style: { display: "contents" } }, h(kit.IconBtn, { icon: h(Icon, { name: "share" }), label: "Foliensatz teilen", disabled: revoked, onClick: () => setDialog("share") })),
          h(Btn, { size: "sm", variant: "prominent", disabled: !slides.length, onClick: async () => { await flush(); setShow(true); } }, "Präsentieren"),
          h(Actions, { label: "Aktionen für den Foliensatz", items: [
            { label: "Verlauf", onSelect: () => setDialog("history") },
            { label: "Link kopieren", onSelect: () => { void navigator.clipboard?.writeText(presentationLink(d)).catch(() => {}); } },
            slides.length ? { label: "Als PowerPoint herunterladen", onSelect: () => { void doExport("pptx"); } } : null,
            slides.length ? { label: "Als PDF herunterladen", onSelect: () => { void doExport("pdf"); } } : null,
            canEdit ? { label: "In den Papierkorb", tone: "destructive", onSelect: () => setDialog("delete") } : null,
          ] }))),
      exp ? h("p", { className: "uds-sl-notice text-body-sm", role: "status", "data-export": "" }, exp) : null,
      notice ? h("p", { className: "uds-sl-notice text-body-sm", role: "status" }, h(Author, { pk: notice }), " hat den Foliensatz geändert. Du siehst jetzt die neueste Fassung.", h(Btn, { size: "sm", variant: "ghost", onClick: () => setNotice("") }, "OK")) : null,
      error ? h("p", { role: "alert", className: "uds-error uds-sl-notice" }, error, " ", pending.current ? h(Btn, { size: "sm", onClick: () => { setError(""); void flush(); } }, "Erneut speichern") : h(Btn, { size: "sm", onClick: () => setError("") }, "OK")) : null,
      h(ExternalNotice, { d }),
      d.deleted ? h("div", { className: "uds-sl-notice", role: "status" }, "Dieser Foliensatz liegt im Papierkorb. ",
        me && me !== "read" ? h(Btn, { size: "sm", variant: "prominent", onClick: async () => { try { const r = await store.restore(d); mine.current.add(r.revision); setD(r); } catch (e) { setError(errText(e)); } } }, "Wiederherstellen") : null) : null,
      grid ? h("div", { className: "uds-sl-sortwrap" },
        h("p", { className: "text-caption text-subtle", id: "uds-sl-sort-help" }, canEdit
          ? `${slides.length} Folien · Ziehen zum Umsortieren · Doppelklick oder Eingabetaste öffnet · Umschalt/Befehl für Mehrfachauswahl`
          : `${slides.length} Folien · Doppelklick öffnet`),
        h("nav", { ref: railRef, className: "uds-sl-sorter", "aria-label": "Folien", "aria-describedby": "uds-sl-sort-help" },
          ...slides.map((s, k) => h("div", { key: s.id, className: "uds-sl-gtile", ...dropProps(k) },
            h("button", { ...thumbProps(s, k), onDoubleClick: () => open(k) }, h(PSlide, { template: d.deck.template, channel: d.channel, slide: s, scale: 224 / SLIDE_W })),
            h("div", { className: "uds-sl-gfoot" }, h("span", { className: "text-caption text-secondary" }, k + 1), tileMenu(s, k)))),
          canEdit ? h("button", { type: "button", className: "uds-sl-gadd text-body-sm", onClick: () => setDialog("add") }, "+ Folie") : null),
        canEdit && picked.length > 1 ? h("p", { className: "text-caption text-subtle", role: "status" }, `${picked.length} Folien ausgewählt`) : null)
      : h("div", { className: "uds-sl-editor" },
        h("nav", { ref: railRef, className: "uds-sl-rail", "aria-label": "Folien", "aria-describedby": canEdit ? "uds-sl-rail-help" : undefined },
          ...slides.map((s, k) => h("button", { key: s.id, ...thumbProps(s, k), ...dropProps(k) },
            h("span", null, k + 1), h(PSlide, { template: d.deck.template, channel: d.channel, slide: s, scale: 140 / SLIDE_W }))),
          canEdit ? h(Btn, { size: "sm", onClick: () => setDialog("add") }, "+ Folie") : null,
          canEdit && picked.length > 1 ? h("p", { className: "text-caption text-subtle", role: "status" }, `${picked.length} Folien ausgewählt`) : null,
          canEdit ? h("p", { id: "uds-sl-rail-help", className: "uds-sr-only" }, "Ziehen zum Umsortieren. Umschalt- oder Befehlstaste für Mehrfachauswahl. Befehl+D dupliziert, Entf löscht, Wahl+Pfeil verschiebt, Befehl+Z macht rückgängig.") : null),
        h("div", { className: "uds-sl-center" },
        canEdit ? h(AiBar, { d, slideNo: slide ? at + 1 : 0, chatChannel, canShare: shareOk }) : null,
        canEdit && slide ? h(InsertBar, { template: d.deck.template, channel: d.channel,
          onInsert: (el) => change((deck) => { const s = deck.slides.find((x) => x.id === slide.id); if (s) s.ui = insertElement(s.ui, el); return deck; }) }) : null,
        h("div", { ref: stageRef, className: "uds-sl-stage" },
          slide && scale ? h(PSlide, { key: slide.id, template: d.deck.template, channel: d.channel, slide, scale, edit: canEdit,
            onChange: (ui2) => change((deck) => { const s = deck.slides.find((x) => x.id === slide.id); if (s) s.ui = ui2; return deck; }) })
            : !slides.length ? h(kit.EmptyState, { title: "Noch keine Folien", description: canEdit ? "Füge links eine Folie hinzu." : "" }) : null)),
        h("aside", { className: "uds-sl-side", "aria-label": sideTab === "talk" ? "Besprechung" : "Folie" },
          h("div", { className: "uds-sl-tabs", role: "tablist", "aria-label": "Seitenleiste" },
            h("button", { type: "button", role: "tab", id: "uds-sl-tab-slide", "aria-selected": sideTab === "slide", onClick: () => setSideTab("slide") }, "Folie"),
            h("button", { type: "button", role: "tab", id: "uds-sl-tab-talk", "aria-selected": sideTab === "talk", onClick: () => setSideTab("talk") }, "Besprechung",
              unread ? h("span", { className: "uds-sl-badge", "aria-label": `${unread} neu` }, unread > 9 ? "9+" : String(unread)) : null)),
          sideTab === "talk" ? h(Discussion, { d, slides, slideId: slide?.id, slideNo: slide ? at + 1 : 0, canWrite: !!me && me !== "read" && !revoked, members, discussion, active: true,
            onJump: (sid) => { const k = slides.findIndex((x) => x.id === sid); if (k >= 0) { setCur(k); setSel([sid]); } } }) : null,
          sideTab === "slide" && slide ? h(FieldBox, { label: "Sprechernotizen" }, h("textarea", { rows: 6, value: slide.notes ?? "", readOnly: !canEdit,
            onChange: (e) => { const v = e.target.value; change((deck) => { const s = deck.slides.find((x) => x.id === slide.id); if (s) s.notes = v; return deck; }); } })) : null,
          sideTab === "slide" && slide && canEdit ? h("div", { className: "uds-sl-row" },
            h(Btn, { size: "sm", disabled: slides.findIndex((s) => picked.includes(s.id)) === 0, title: "Wahl+Pfeil nach oben", onClick: () => nudge(-1) }, "Nach oben"),
            h(Btn, { size: "sm", disabled: slides.findLastIndex((s) => picked.includes(s.id)) === slides.length - 1, title: "Wahl+Pfeil nach unten", onClick: () => nudge(1) }, "Nach unten"),
            h(Btn, { size: "sm", title: "Befehl+D", onClick: duplicate }, "Duplizieren"),
            picked.length === 1 ? h(Btn, { size: "sm", onClick: () => setDialog("relayout") }, "Layout wechseln") : null,
            h(Btn, { size: "sm", variant: "destructive", title: "Entf", onClick: remove }, picked.length > 1 ? `${picked.length} Folien löschen` : "Folie löschen")) : null,
          sideTab === "slide" ? h("p", { className: "text-caption text-subtle" }, `Vorlage: ${d.deck.template} · ${slides.length} Folien · #${d.shortId}`) : null)),
      dialog === "relayout" && slide ? h(LayoutPicker, { template: d.deck.template, current: slide, agent: canEdit && chatChannel ? chatAgent : null, onClose: () => setDialog(null), onPick: (l, from, ai) => {
        setDialog(null);
        if (l.id === slide.layout) return;
        const r = relayout(slide, from, l, { notes: !ai });
        const no = slides.findIndex((x) => x.id === slide.id) + 1;
        change((deck) => { const k = deck.slides.findIndex((x) => x.id === slide.id); if (k >= 0) deck.slides[k] = r.slide; return deck; }, undefined, "rail");
        const short = r.dropped.map((t) => `„${t.length > 40 ? t.slice(0, 40) + "…" : t}“`).join(", ");
        if (ai && chatAgent) {
          setExp(`Layout gewechselt. ${chatAgent.name} verteilt die Inhalte jetzt neu …`);
          const text = relayoutMessage({ agent: chatAgent, title: d.title, link: presentationLink(d), slideNo: no, slideCount: slides.length, from: slide.layout, to: l.id, before: readContent(slide.ui), notes: slide.notes });
          void new Promise((ok) => setTimeout(ok, 0)).then(() => flush()).then(() => sendToAgent({ d, agent: chatAgent, channel: chatChannel, canShare: shareOk, text }))
            .then(() => setExp(`Layout gewechselt. Auftrag an ${chatAgent.name} im Chat – die Folie ändert sich gleich live.`))
            .catch((e) => {
              // Ohne KI nichts verlieren: Übriges in die Notizen.
              if (r.dropped.length) change((deck) => { const k = deck.slides.findIndex((x) => x.id === slide.id); if (k >= 0) deck.slides[k] = relayout(slide, from, l).slide; return deck; });
              setExp(`Layout gewechselt, KI-Auftrag fehlgeschlagen: ${errText(e)}${r.dropped.length ? " Nicht Untergebrachtes steht in den Notizen." : ""}`);
            });
          setTimeout(() => setExp((v) => (v.startsWith("Layout gewechselt") ? "" : v)), 15000);
          return;
        }
        setExp(r.dropped.length ? `Layout gewechselt. Nicht untergebracht (steht in den Notizen): ${short}. Rückgängig mit Befehl+Z.` : "Layout gewechselt.");
        setTimeout(() => setExp((v) => (v.startsWith("Layout gewechselt") ? "" : v)), r.dropped.length ? 15000 : 5000);
      } }) : null,
      dialog === "add" ? h(LayoutPicker, { template: d.deck.template, onClose: () => setDialog(null), onPick: (l) => { change((deck) => { deck.slides.splice(at + 1, 0, slideFromLayout(l)); return deck; }, undefined, "rail"); setCur(slides.length ? at + 1 : 0); setDialog(null); } }) : null,
      dialog === "share" ? (hostUi()?.MembersDialog && getSession()?.memberAdministration
        ? h(HostShare, { d, trigger: shareTrigger, onClose: () => setDialog(null) })
        : h(ShareDialog, { d, onClose: () => setDialog(null) })) : null,
      dialog === "history" ? h(HistoryDialog, { d, canEdit, onClose: () => setDialog(null), onRestore: (deck, title) => { change(() => deck, title); setDialog(null); } }) : null,
      dialog === "delete" ? h(TrashDialog, { onClose: () => setDialog(null), onConfirm: async () => { await flush(); const r = await store.trash(d); void r; setDialog(null); if (onBack && !compact) onBack(); else void refresh(); } }) : null,
      show ? h(Show, { d, start: at, onClose: () => setShow(false) }) : null);
  }
  function TrashDialog({ onClose, onConfirm }) {
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    return h(Modal, { title: "Foliensatz in den Papierkorb legen?", description: "Du kannst ihn später wiederherstellen.", onClose, preventClose: busy,
      actions: h(React.Fragment, null,
        h(Btn, { variant: "ghost", disabled: busy, onClick: onClose }, "Abbrechen"),
        h(Btn, { variant: "destructive", loading: busy, onClick: async () => { setBusy(true); setError(""); try { await onConfirm(); } catch (e) { setError(errText(e)); setBusy(false); } } }, "In den Papierkorb")) },
      error ? h("p", { role: "alert", className: "uds-error" }, error) : null);
  }

  // ---------- Übersicht (wie die Docs-Sammlung) ----------
  function DeckTile({ d, onOpen, menu }) {
    return h("li", { className: "uds-sl-deck", "data-deck": d.id },
      h("button", { type: "button", className: "uds-tile uds-sl-tile", "aria-label": d.title, onClick: onOpen },
        h("span", { className: "uds-sl-tile-thumb", "aria-hidden": "true" },
          d.preview?.slides?.[0] ? h(PSlide, { template: d.preview.template, channel: d.channel, slide: d.preview.slides[0], scale: 240 / SLIDE_W }) : null),
        h("span", { className: "uds-tile-title line-clamp-2 text-card-title", dir: "auto", title: d.title }, d.title),
        h("span", { className: "uds-sl-meta text-caption text-subtle" },
          h(Author, { pk: d.editor, avatarOnly: true }), h(Time, { sec: d.updatedAt }), h("span", null, `· ${d.count} Folien`))),
      menu ? h("div", { className: "uds-sl-deckmenu" }, menu) : null);
  }
  // „…“ pro Foliensatz in der Übersicht. Lädt den Inhalt erst, wenn eine Aktion ihn braucht.
  function RenameDialog({ d, onClose, onDone }) {
    const [title, setTitle] = React.useState(d.title);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    const save = async () => {
      const t = title.trim();
      if (!t || t === d.title) return onClose();
      setBusy(true); setError("");
      try {
        const cur = await store.get(d.channel, d.id);
        if (!cur || cur.deleted) throw new Error("Der Foliensatz liegt inzwischen im Papierkorb.");
        await store.save(cur, cur.deck, undefined, t);
        onDone();
      } catch (e) { setError(errText(e)); setBusy(false); }
    };
    return h(Modal, { title: "Foliensatz umbenennen", onClose, preventClose: busy,
      actions: h(React.Fragment, null,
        h(Btn, { variant: "ghost", disabled: busy, onClick: onClose }, "Abbrechen"),
        h(Btn, { variant: "prominent", loading: busy, disabled: !title.trim(), onClick: save }, "Umbenennen")) },
      h("form", { onSubmit: (e) => { e.preventDefault(); void save(); } },
        h(FieldBox, { label: "Titel" }, h(TextInput, { value: title, onValueChange: setTitle, maxLength: 200, autoFocus: true, "aria-label": "Titel" }))),
      error ? h("p", { role: "alert", className: "uds-error" }, error) : null);
  }
  function Overview({ onOpen, legacy, icon }) {
    const [list, setList] = React.useState(null);
    const [channels, setChannels] = React.useState([]);
    const [trash, setTrash] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [error, setError] = React.useState("");
    const [creating, setCreating] = React.useState(false);
    const [busy, setBusy] = React.useState(false);
    const [loading, setLoading] = React.useState(true);
    const later = React.useRef(0);
    const interrupted = useLiveInterrupted();
    const load = React.useCallback(async () => {
      setLoading(true); setError("");
      try {
        const [items, chans] = await Promise.all([store.list({ trash }), store.storageChannels().catch(() => [])]);
        setList(items); setChannels(chans);
      } catch (e) { setError(errText(e)); setList((l) => l ?? []); } finally { setLoading(false); }
    }, [trash]);
    React.useEffect(() => { void load(); }, [load]);
    // Live: Änderungen in den Speicher-Kanälen laden die Liste kurz danach neu (gebündelt).
    useFollow(channels, () => { clearTimeout(later.current); later.current = setTimeout(() => void load(), 400); }, () => void load());
    React.useEffect(() => () => clearTimeout(later.current), []);
    const create = async (template) => {
      setBusy(true); setError("");
      try {
        const t = await loadTemplate(template);
        const d = await store.create({ title: "Neuer Foliensatz", deck: { template, slides: [slideFromLayout(t.layouts[0])] } });
        setCreating(false);
        onOpen(d);
      } catch (e) { setError(errText(e)); } finally { setBusy(false); }
    };
    const [dialog, setDialog] = React.useState(null);
    const [status, setStatus] = React.useState("");
    const [showing, setShowing] = React.useState(null);
    const flash = (text) => { setStatus(text); setTimeout(() => setStatus((v) => (v === text ? "" : v)), 6000); };
    const full = async (d) => {
      const cur = await store.get(d.channel, d.id);
      if (!cur) throw new Error("Foliensatz nicht gefunden.");
      return cur;
    };
    const run = (fn) => async () => { setError(""); try { await fn(); } catch (e) { setStatus(""); setError(errText(e)); } };
    const duplicateDeck = (d) => run(async () => {
      setStatus(`„${d.title}“ wird dupliziert …`);
      const cur = await full(d);
      await store.create({ title: `Kopie von ${cur.title}`.slice(0, 200), deck: cur.deck });
      flash(`Kopie von „${d.title}“ angelegt.`);
      await load();
    });
    const exportDeck = (d, kind) => run(async () => {
      const cur = await full(d);
      setStatus(`Export wird vorbereitet … (0 von ${cur.deck.slides.length})`);
      const m = await import("./export-v2.js");
      const blob = kind === "pdf"
        ? await m.deckToPdf(cur.title, cur.deck, (k, all) => setStatus(`Exportiere Folie ${k} von ${all} …`))
        : await m.deckToPptxV2(cur.title, cur.deck, (k, all) => setStatus(`Exportiere Folie ${k} von ${all} …`));
      const name = m.safeName(cur.title) + (kind === "pdf" ? ".pdf" : ".pptx");
      m.download(blob, name);
      flash(m.savedNote(kind, name));
    });
    const restoreDeck = (d) => run(async () => { await store.restore(d); flash(`„${d.title}“ wiederhergestellt.`); await load(); });
    const deckMenu = (d) => h(Actions, { label: `Aktionen für ${d.title}`, items: trash ? [
      { label: "Wiederherstellen", onSelect: restoreDeck(d) },
    ] : [
      { label: "Öffnen", onSelect: () => onOpen(d) },
      d.count ? { label: "Präsentieren", onSelect: run(async () => { const cur = await full(d); if (cur.deck.slides.length) setShowing(cur); }) } : null,
      { kind: "separator" },
      { label: "Umbenennen", onSelect: () => setDialog({ kind: "rename", d }) },
      { label: "Duplizieren", onSelect: duplicateDeck(d) },
      { label: "Teilen", onSelect: () => setDialog({ kind: "share", d }) },
      { label: "Link kopieren", onSelect: () => { void navigator.clipboard?.writeText(presentationLink(d)).then(() => flash("Link kopiert."), () => {}); } },
      d.count ? { kind: "separator" } : null,
      d.count ? { label: "Als PowerPoint herunterladen", onSelect: exportDeck(d, "pptx") } : null,
      d.count ? { label: "Als PDF herunterladen", onSelect: exportDeck(d, "pdf") } : null,
      { kind: "separator" },
      { label: "In den Papierkorb", tone: "destructive", onSelect: () => setDialog({ kind: "delete", d }) },
    ] });
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const visible = (list ?? []).filter((d) => words.every((w) => d.title.toLowerCase().includes(w)));
    const filter = h(Actions, { label: "Foliensätze filtern", icon: "filter", items: [
      { kind: "checkbox", label: "Papierkorb anzeigen", checked: trash, onCheckedChange: (v) => { setTrash(v); setQuery(""); } },
      legacy ? { kind: "separator" } : null,
      legacy ? { label: "Ältere Foliensätze (pro Kanal)", onSelect: legacy } : null,
    ] });
    return h(kit.Panel, { label: "Folien" },
      h(kit.Header, { title: trash ? "Folien · Papierkorb" : "Folien", icon,
        actions: interrupted || error ? h(kit.IconBtn, { icon: "refresh", label: "Foliensätze neu laden", busy: loading, onClick: load }) : null }),
      h(kit.Body, null,
        h(kit.Search, { value: query, onValueChange: setQuery, label: trash ? "Papierkorb durchsuchen" : "Foliensätze durchsuchen", placeholder: trash ? "Im Papierkorb suchen" : "Suchen", trailing: filter }),
        error ? h("div", { className: "uds-sl-row" }, h("p", { role: "alert", className: "uds-error" }, error), h(Btn, { size: "sm", variant: "subtle", onClick: load }, "Erneut versuchen")) : null,
        status ? h("p", { role: "status", className: "text-body-sm text-subtle", "data-overview-status": "" }, status) : null,
        list && trash && !list.length ? h(kit.EmptyState, { title: "Papierkorb ist leer" }) :
          h("ul", { className: "uds-grid uds-sl-collection", "aria-label": trash ? "Papierkorb" : "Foliensätze", "aria-busy": loading || undefined },
            !trash && !query ? h("li", null, h("button", { type: "button", className: "uds-tile uds-new uds-sl-new", "aria-label": "Neuer Foliensatz", title: "Neuer Foliensatz", onClick: () => setCreating(true) }, h(kit.Svg, { name: "plus", size: 20 }))) : null,
            ...visible.map((d) => h(DeckTile, { key: d.id, d, menu: deckMenu(d),
              onOpen: trash ? async () => { try { await store.restore(d); void load(); } catch (e) { setError(errText(e)); } } : () => onOpen(d) }))),
        list && !trash && !list.length && !error ? h("p", { className: "text-body-sm text-subtle" }, "Neue Foliensätze sind privat. Über „Teilen“ holst du andere dazu – zum Ansehen, Bearbeiten oder Mitteilen.") : null,
        trash && visible.length ? h("p", { className: "text-body-sm text-subtle" }, "Klick auf einen Foliensatz stellt ihn wieder her.") : null,
        list && query && !visible.length ? h("p", { role: "status", className: "text-body-sm text-subtle" }, trash ? "Keine passenden Foliensätze im Papierkorb." : "Keine passenden Foliensätze.") : null),
      creating ? h(Modal, { title: "Neuer Foliensatz", description: "Wähle eine Vorlage. Neue Foliensätze sind privat, bis du sie teilst.", onClose: () => setCreating(false), preventClose: busy },
        h(TemplatePicker, { busy, onPick: create }),
        busy ? h("p", { role: "status", className: "text-body-sm text-subtle" }, "Legt an …") : null) : null,
      dialog?.kind === "rename" ? h(RenameDialog, { d: dialog.d, onClose: () => setDialog(null), onDone: () => { setDialog(null); void load(); } }) : null,
      dialog?.kind === "share" ? (hostUi()?.MembersDialog && getSession()?.memberAdministration
        ? h(HostShare, { d: dialog.d, trigger: { current: document.querySelector(`[data-deck="${dialog.d.id}"] .uds-sl-deckmenu button`) }, onClose: () => setDialog(null) })
        : h(ShareDialog, { d: dialog.d, onClose: () => setDialog(null) })) : null,
      dialog?.kind === "delete" ? h(TrashDialog, { onClose: () => setDialog(null), onConfirm: async () => { await store.trash(dialog.d); setDialog(null); await load(); } }) : null,
      showing ? h(Show, { d: showing, onClose: () => setShowing(null) }) : null);
  }

  // ---------- Karte im Chat ----------
  function Card({ channel, id, open, text }) {
    const [d, setD] = React.useState(undefined);
    const load = React.useCallback(() => { store.get(channel, id).then(setD).catch(() => setD(null)); }, [channel, id]);
    React.useEffect(() => { load(); }, [load]);
    useFollow(d ? [channel] : [], (events) => { if (events.some((e) => e.kind === 45010 && tagOf(e, "d") === id)) load(); });
    const Markdown = hostUi()?.Markdown;
    const prose = text ? (Markdown ? h(Markdown, { content: text, session: getSession() }) : h("p", { style: { margin: 0, whiteSpace: "pre-wrap" } }, text)) : null;
    if (d === undefined) return h("div", { className: "uds-sl-stack" }, prose, h("span", { className: "text-body-sm text-subtle", role: "status" }, "Foliensatz lädt …"));
    if (!d || d.deleted) return h("div", { className: "uds-sl-stack" }, prose, h("span", { className: "text-body-sm text-subtle" }, d?.deleted ? "Dieser Foliensatz liegt im Papierkorb." : "Dieser Foliensatz ist privat oder wurde nicht mit dir geteilt."));
    const first = d.deck.slides[0];
    const go = () => open?.(presentationTarget(d)) || open?.(presentationLink(d));
    return h("div", { className: "uds-sl-stack" }, prose,
      h("button", { type: "button", onClick: go, "aria-label": `Foliensatz ${d.title} öffnen`, className: "uds-sl-card" },
        first ? h(PSlide, { template: d.deck.template, channel: d.channel, slide: first, scale: 192 / SLIDE_W }) : null,
        h("span", { className: "uds-sl-stack", style: { gap: 4 } }, h("strong", { className: "text-body" }, d.title),
          h("span", { className: "uds-sl-meta text-caption text-subtle" }, h(Author, { pk: d.editor, avatarOnly: true }), h(Time, { sec: d.updatedAt }), `· ${d.deck.slides.length} Folien`),
          h("span", { className: "text-caption", style: { color: "var(--text-link, var(--affordance-accent-prominent))" } }, "Öffnen →"))));
  }

  return { store, Editor, Overview, Card, PSlide };
}

export const V2_CSS = `
.uds-sl-ai{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-2);padding:var(--space-2) var(--space-3);margin:var(--space-2) var(--space-3) 0;border:1px solid var(--border-standard);border-radius:var(--radius-row,10px);background:var(--surface-inset-subtle,transparent)}
.uds-sl-ai-mark{display:inline-flex;color:var(--affordance-accent-prominent)}
.uds-sl-ai-toggle{display:flex;align-items:center;gap:var(--space-2);margin:0 0 var(--space-3);cursor:pointer}
.uds-sl-ai-toggle input{margin:0}
.uds-sl-ai-input{all:unset;box-sizing:border-box;flex:1 1 240px;min-width:160px;font:inherit;font-size:var(--text-body-sm,14px);color:var(--text-standard);padding:6px 4px}
.uds-sl-ai-input::placeholder{color:var(--text-subtle,var(--text-metadata))}
.uds-sl-ai select{font:inherit;font-size:var(--text-caption,12px);color:var(--text-standard);background:transparent;border:1px solid var(--border-standard);border-radius:var(--radius-control,6px);padding:4px 6px;max-width:180px}
.uds-sl-ai-msg{flex-basis:100%;margin:0}
.uds-sl-picker{position:fixed;inset:auto 24px 24px auto;z-index:1000;width:min(720px,calc(100vw - 48px));max-height:min(80vh,720px);overflow:auto;display:flex;flex-direction:column;gap:var(--space-3);padding:var(--space-4);background:var(--surface-raised,var(--background,#fff));border:1px solid var(--border-standard);border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.25)}
.uds-sl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--space-3)}
.uds-sl-pick{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:6px;justify-items:start;font-size:12px;color:var(--text-metadata)}
.uds-sl-pick .uds-sl-host{border-radius:6px;outline:1px solid var(--border-standard)}
.uds-sl-pick:hover .uds-sl-host,.uds-sl-pick:focus-visible .uds-sl-host{outline:2px solid var(--affordance-accent-prominent)}
.uds-sl-people{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.uds-sl-people li{display:flex;justify-content:space-between;align-items:center;gap:8px}
.uds-sl-stack{display:flex;flex-direction:column;gap:var(--space-2)}
.uds-sl-byline,.uds-sl-meta{display:inline-flex;align-items:center;flex-wrap:wrap;gap:var(--space-1);margin:0}
.uds-sl-avatar{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--affordance-subtle);font-size:11px}
.uds-sl-pick[aria-current=true] .uds-sl-host{outline:2px solid var(--affordance-accent-prominent)}
.uds-sl-v2 .uds-sl-thumb[data-selected] .uds-sl-host{outline:2px solid color-mix(in srgb,var(--affordance-accent-prominent) 55%,transparent)}
.uds-sl-v2 .uds-sl-thumb[aria-current=true] .uds-sl-host{outline:2px solid var(--affordance-accent-prominent)}
.uds-sl-v2 .uds-sl-thumb[data-selected]{background:var(--surface-hover,color-mix(in srgb,var(--text-standard) 6%,transparent))}
.uds-sl-v2 .uds-sl-thumb[data-drop=before]{box-shadow:0 -3px 0 var(--affordance-accent-prominent)}
.uds-sl-v2 .uds-sl-thumb[data-drop=after]{box-shadow:0 3px 0 var(--affordance-accent-prominent)}
.uds-sl-v2 .uds-sl-thumb[draggable=true]{-webkit-user-drag:element}
.uds-sl-v2 .uds-sl-thumb .uds-sl-host{pointer-events:none}
.uds-sl-sortwrap{flex:1;min-height:0;overflow:auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-3)}
.uds-sl-sortwrap>p{margin:0}
.uds-sl-sorter{display:grid;grid-template-columns:repeat(auto-fill,236px);gap:var(--space-4) var(--space-3);align-content:start}
.uds-sl-gtile{display:flex;flex-direction:column;gap:2px;border-radius:var(--radius-row,8px)}
.uds-sl-v2 .uds-sl-sorter .uds-sl-thumb{display:block;padding:6px;border-radius:var(--radius-row,8px)}
.uds-sl-v2 .uds-sl-sorter .uds-sl-thumb:hover .uds-sl-host{outline:2px solid color-mix(in srgb,var(--affordance-accent-prominent) 35%,transparent)}
.uds-sl-v2 .uds-sl-gtile[data-drop=before]{box-shadow:-4px 0 0 var(--affordance-accent-prominent)}
.uds-sl-v2 .uds-sl-gtile[data-drop=after]{box-shadow:4px 0 0 var(--affordance-accent-prominent)}
.uds-sl-gfoot{display:flex;align-items:center;justify-content:space-between;min-height:28px;padding-inline:8px 2px}
.uds-sl-gadd{all:unset;box-sizing:border-box;cursor:pointer;display:grid;place-items:center;width:236px;height:calc(224px * 9 / 16 + 12px);border:1px dashed var(--border-standard);border-radius:var(--radius-row,8px);color:var(--text-secondary,var(--text-metadata))}
.uds-sl-gadd:is(:hover,:focus-visible){background:var(--affordance-subtle-hover,var(--affordance-subtle));color:var(--text-standard)}
.uds-sl-showslide{position:relative;flex:none}
.uds-sl-showslide .uds-sl-host{pointer-events:none}
.uds-sl-laser{position:absolute;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#ff2a2a;box-shadow:0 0 12px 4px rgba(255,40,40,.65);pointer-events:none}
.uds-sl-pfull{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.uds-sl-presenter{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(260px,32%);grid-template-rows:auto minmax(0,1fr) auto;gap:16px;padding:16px 16px 64px;box-sizing:border-box;color:#eee;background:#111!important;align-items:stretch!important;justify-content:stretch!important}
.uds-sl-ptop{grid-column:1/-1;display:flex;align-items:center;gap:16px;font-variant-numeric:tabular-nums}
.uds-sl-pclock{font-size:28px;font-weight:600}
.uds-sl-ptimer{font-size:28px;color:#ffb36b}
.uds-sl-pcount{margin-inline-start:auto;font-size:16px;color:#bbb}
.uds-sl-ptop button,.uds-sl-prow button{all:unset;cursor:pointer;background:rgba(255,255,255,.14);color:#fff;border-radius:8px;padding:4px 10px;font-size:13px}
.uds-sl-ptop button:focus-visible,.uds-sl-prow button:focus-visible{outline:2px solid #fff}
.uds-sl-pmain{min-width:0;min-height:0;display:flex;align-items:center;justify-content:center}
.uds-sl-pside{min-height:0;display:flex;flex-direction:column;gap:8px}
.uds-sl-plabel{margin:0;font-size:13px;color:#aaa;text-transform:uppercase;letter-spacing:.04em}
.uds-sl-prow{display:flex;justify-content:space-between;align-items:center}
.uds-sl-prow span{display:flex;gap:6px}
.uds-sl-pnext{height:28%;min-height:120px;display:flex;align-items:center;justify-content:center;background:#000;border-radius:8px}
.uds-sl-pend{color:#888;margin:0}
.uds-sl-pnotes{flex:1;min-height:0;overflow:auto;white-space:pre-wrap;line-height:1.45;background:#1d1d1d;border-radius:8px;padding:12px 16px}
.uds-sl-pempty{color:#888}
.uds-sl-pmsg{position:absolute;top:12px;left:50%;transform:translateX(-50%);margin:0;background:rgba(0,0,0,.85);color:#fff;padding:6px 12px;border-radius:8px;font-size:14px}
.uds-sl-presenter .uds-sl-pmsg{top:auto;bottom:64px}
.uds-sl-presenter .uds-sl-showbar{opacity:1;background:none}
.uds-sl-showbar button[aria-pressed=true]{background:rgba(255,80,80,.45)}
.uds-sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.uds-sl-head{flex:1 1 240px;min-width:0;display:flex;flex-direction:column;gap:2px}
.uds-sl-name{all:unset;box-sizing:border-box;width:100%;border-radius:var(--radius-control,6px);padding:0 4px;margin-inline-start:-4px;text-overflow:ellipsis}
.uds-sl-name:not([readonly]):hover{background:var(--affordance-subtle)}
.uds-sl-name:focus-visible{outline:2px solid var(--affordance-accent-prominent)}
.uds-sl-actions{display:flex;align-items:center;gap:var(--space-2)}
.uds-sl-notice{display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-2);margin:var(--space-2) var(--space-4) 0;padding:var(--space-2) var(--space-3);border:1px solid var(--border-standard);border-radius:var(--radius-row,8px);background:var(--surface-inset-subtle,transparent)}
.uds-sl-collection{grid-template-columns:repeat(auto-fill,minmax(min(100%,13rem),1fr))}
.uds-sl-tile-thumb{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:var(--radius-row,8px);background:var(--affordance-subtle);margin-block-end:var(--space-1)}
.uds-sl-deck{position:relative}
.uds-sl-deckmenu{position:absolute;inset-block-start:var(--space-2,8px);inset-inline-end:var(--space-2,8px);border-radius:var(--radius-row,8px);background:var(--surface,var(--background));box-shadow:0 1px 3px rgba(0,0,0,.18);opacity:0;transition:opacity .12s}
.uds-sl-deck:is(:hover,:focus-within) .uds-sl-deckmenu,.uds-sl-deckmenu:has([aria-expanded=true],[data-state=open]){opacity:1}
@media (hover:none){.uds-sl-deckmenu{opacity:1}}
.uds-sl-tile-thumb .uds-sl-host{pointer-events:none;transform-origin:center;border-radius:4px}
.uds-sl-tile:is(:hover,:focus-visible) .uds-sl-tile-thumb{background:var(--affordance-subtle-hover)}
.uds-sl-new{aspect-ratio:16/9;display:grid;place-content:center;width:100%;border-radius:var(--radius-row,8px);background:var(--affordance-subtle)}
.uds-sl-card{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;max-width:520px;padding:var(--space-3);border:1px solid var(--border-standard);border-radius:var(--radius-card,10px);background:var(--surface-panel,transparent)}
.uds-sl-card:hover{background:var(--affordance-subtle)}
.uds-sl-card .uds-sl-host{border-radius:6px;outline:1px solid var(--border-standard);pointer-events:none}
.uds-sl-tabs{display:flex;gap:var(--space-1);border-block-end:1px solid var(--border-standard);margin:calc(var(--space-2) * -1) 0 0}
.uds-sl-tabs button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 10px;font-size:var(--text-body-sm,13px);color:var(--text-secondary);border-block-end:2px solid transparent;margin-block-end:-1px}
.uds-sl-tabs button[aria-selected=true]{color:var(--text-standard);border-block-end-color:var(--affordance-accent-prominent);font-weight:600}
.uds-sl-tabs button:focus-visible{outline:2px solid var(--affordance-accent-prominent);border-radius:4px}
.uds-sl-badge{min-width:18px;height:18px;padding:0 5px;box-sizing:border-box;border-radius:9px;display:inline-grid;place-items:center;font-size:11px;font-weight:600;color:var(--text-on-accent,#fff);background:var(--affordance-accent-prominent)}
.uds-sl-talk{display:flex;flex-direction:column;gap:var(--space-2);min-height:0;flex:1}
.uds-sl-talk-list{flex:1;min-height:120px;overflow:auto;display:flex;flex-direction:column;gap:var(--space-3)}
.uds-sl-msg{display:flex;flex-direction:column;gap:2px}
.uds-sl-msg header{display:flex;align-items:center;flex-wrap:wrap;gap:4px}
.uds-sl-msg-text{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
.uds-sl-msg[data-mine] .uds-sl-msg-text{color:var(--text-standard)}
.uds-sl-chip{all:unset;cursor:pointer;font-size:11px;padding:0 6px;border-radius:9px;background:var(--affordance-subtle);color:var(--text-secondary)}
.uds-sl-chip:hover,.uds-sl-chip:focus-visible{background:var(--affordance-subtle-hover);outline:none}
.uds-sl-talk-form{display:flex;flex-direction:column;gap:var(--space-2)}
.uds-sl-talk-form .uds-sl-row{align-items:center}
.uds-sl-check{display:inline-flex;align-items:center;gap:4px;margin-inline-end:auto}
.uds-sl-v2{container-type:inline-size}
@container (max-width: 720px){
  .uds-sl-editor{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto minmax(240px,1fr) auto}
  .uds-sl-rail{flex-direction:row!important;overflow-x:auto;border-inline-end:0!important;border-block-end:1px solid var(--border-standard)}
  .uds-sl-rail .uds-sl-thumb{flex:none}
  .uds-sl-side{grid-column:auto!important;border-inline-start:0!important;border-block-start:1px solid var(--border-standard)}
}
`;

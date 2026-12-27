// Gemeinsamer Rahmen für Plugins auf CollabHub: Anmelden (Nostr), Verbinden-Karte, Liste je Kanal,
// CollabHub-Editor im Schatten-DOM (live über die Brücke), Vollbild, Lösen, Panel neben dem Chat,
// und Helfer für Agent-Werkzeuge (der Agent arbeitet mit seinem eigenen Schlüssel).
import { buzzKit } from "./buzz-kit.js";
import { createCollabHub, ownerSigner, agentSigner, NeedsLink, STORED_IN } from "./collabhub.js";
import { bridgeConnect } from "./bridge-provider.js";
import HUB_CSS from "collabhub-web/app.css";
import { commentsHtml, mountComments } from "collabhub-web/comments.js";
import { people } from "collabhub-web/core.js";

// CollabHub-Stil im Schatten-DOM: Variablen von :root auf :host, Schriften von Buzz übernehmen.
// Buzz schaltet Dunkel selbst (nicht per Systemeinstellung): Dunkel-Blöcke werden zu :host(.dark).
function darkBlocks(css) {
  const head = /@media\s*\(prefers-color-scheme:\s*dark\)\s*\{/g;
  let out = "", last = 0, m;
  while ((m = head.exec(css))) {
    let depth = 1, i = head.lastIndex;
    for (; i < css.length && depth; i++) depth += css[i] === "{" ? 1 : css[i] === "}" ? -1 : 0;
    const inner = css.slice(head.lastIndex, i - 1);
    const rules = inner.replace(/([^{}]+)\{([^{}]*)\}/g, (_, sel, decl) =>
      sel.split(",").map((x) => x.trim()).filter(Boolean).map((x) => x.startsWith(":host") ? x.replace(":host", ":host(.dark)") : ":host(.dark) " + x).join(", ") + "{" + decl + "}");
    out += css.slice(last, m.index) + rules;
    last = head.lastIndex = i;
  }
  return out + css.slice(last);
}
const SHADOW_CSS = darkBlocks(HUB_CSS
  .replace(/@font-face\s*\{[^}]*\}/g, "")
  .replace(/:root\b/g, ":host")
  .replace(/--sans:[^;]*;/, "--sans: inherit;"))
  + `\n:host { display: flex; flex-direction: column; min-height: 0; flex: 1; background: var(--bg); color: var(--text); font-size: 14px; color-scheme: light; }
:host(.dark) { color-scheme: dark; }
.hub-tools { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 12px; border-bottom: 1px solid var(--border); }
:where(.hub-work) { position: relative; min-height: 0; display: flex; overflow: hidden; }
.hub-work { flex: 1; }
.hub-body { flex: 1; min-height: 0; display: flex; position: relative; }
.hub-body > .hub-work { flex: 1; }
/* Kommentare legen sich im schmalen Buzz-Panel über die Ansicht (nie position: fixed im Schatten-DOM) */
.hub-body > .side.hub-side { position: absolute; inset: 0 0 0 auto; width: min(100%, 320px); z-index: 6; box-shadow: -8px 0 24px rgba(0,0,0,.12); }
/* Arten bringen ihr eigenes Layout mit (z. B. .db-work als Zeile mit Seitenansicht); :where lässt es gewinnen */`;

// Buzz-Thema auf den Schatten-Wirt übertragen, auch beim Umschalten.
// Ab Buzz 1.0.20: html[data-color-mode="dark"]; ältere Versionen: Klasse "dark" am html.
export function buzzIsDark() {
  const r = document.documentElement, m = r.dataset.colorMode;
  return m ? m === "dark" : r.classList.contains("dark");
}
function followTheme(el) {
  const sync = () => el.classList.toggle("dark", buzzIsDark());
  sync();
  const mo = new MutationObserver(sync);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-color-mode"] });
  return () => mo.disconnect();
}

export { STORED_IN };

// o: { kind, title (Mehrzahl), noun, icon, intro, placeholder, mount(view), cfg? (Objekt oder ({ id, signer, hub }) => Objekt), view?, afterMount?, filter?(doc) }
// Mehrere Arten in einem Plugin: o.arten = { [kind]: { name, hinweis?, tag?, mount, cfg?, afterMount? } }; o.kind ist die Art für Neues.
export function hubPlugin(ctx, o) {
  const arten = o.arten ?? { [o.kind]: o };
  const nurArt = o.arten ? undefined : o.kind; // Liste: bei mehreren Arten alle holen und hier filtern
  const React = ctx.react;
  const kit = buzzKit(ctx);
  const { h, Btn, muted } = kit;
  const relaySnap = () => ctx.relay.snapshot();
  const ownerHub = createCollabHub({ host: ctx.host, getSession: relaySnap });
  const owner = () => ownerSigner(relaySnap()?.session);
  const agentHubs = new Map();
  const agentHub = (client) => {
    const k = client?.pubkey ?? "?";
    if (!agentHubs.has(k)) agentHubs.set(k, createCollabHub({ host: ctx.host, getSession: relaySnap }));
    return agentHubs.get(k);
  };
  // Buzz (WKWebView) ignoriert window.open; externe Adressen öffnet nur der Link-Opener der App,
  // und zwar bei echten <a href="https://…" target="_blank"> ohne preventDefault im Light-DOM.
  const LINK_BASE = { display: "inline-flex", alignItems: "center", gap: "4px", textDecoration: "none", cursor: "pointer", font: "inherit", lineHeight: 1.2, whiteSpace: "nowrap" };
  const LINK_LOOK = {
    prominent: { padding: "8px 14px", borderRadius: "999px", background: "var(--text-standard, #111)", color: "var(--surface-standard, #fff)", fontWeight: 500 },
    ghost: { padding: "4px 10px", borderRadius: "999px", color: "var(--text-standard, inherit)", fontWeight: 500 },
    text: { color: "inherit", textDecoration: "underline" },
  };
  function ExtLink({ href, look = "text", title, children }) {
    return h("a", { href, target: "_blank", rel: "noreferrer", title, style: { ...LINK_BASE, ...LINK_LOOK[look] } }, children);
  }
  function CopyLink({ url }) {
    const [done, setDone] = React.useState(false);
    return h(Btn, { variant: "ghost", onClick: async () => { try { await navigator.clipboard.writeText(url); setDone(true); setTimeout(() => setDone(false), 2000); } catch { /* ohne Zwischenablage */ } } }, done ? "Kopiert" : "Link kopieren");
  }

  // Hinweis, wo die Daten liegen (Jans Vorgabe: deutlich sichtbar), mit Link zu CollabHub
  function StoredIn({ url }) {
    return h("p", { className: "text-body-sm", style: { margin: 0, display: "flex", gap: "6px", alignItems: "center", color: "var(--text-subtle, #666)" } },
      h("span", { "aria-hidden": true }, "☁"), STORED_IN, url ? h(ExtLink, { href: url }, "In CollabHub öffnen ↗") : null);
  }

  // Erstes Anmelden: Schlüssel einmal im Browser verbinden
  // Projekt des Kanals: Link dorthin, sonst Kanal mit einem neuen Projekt verbinden (mehrere Artefakte zusammen,
  // Kanalmitglieder werden Projektmitglieder). Fehler bleiben leise, die Zeile ist ein Zusatz.
  function ProjectLine({ channel }) {
    const [st, setSt] = React.useState({ phase: "loading" });
    const [title, setTitle] = React.useState("");
    const load = React.useCallback(async () => {
      try { const r = await ownerHub.project(owner(), channel); setSt({ phase: "ok", project: r?.project ?? null }); }
      catch { setSt({ phase: "hidden" }); }
    }, [channel]);
    React.useEffect(() => { void load(); }, [load]);
    const line = { margin: 0, display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap", color: "var(--text-subtle, #666)" };
    if (st.phase === "loading" || st.phase === "hidden") return null;
    const p = st.project;
    if (p) return h("p", { className: "text-body-sm", style: line },
      h("span", { "aria-hidden": true }, "▤"), `Projekt „${p.title}“ · ${p.count} ${p.count === 1 ? "Asset" : "Assets"}`, h(ExtLink, { href: p.url }, "Projekt öffnen ↗"));
    if (st.phase === "form") return h("form", { className: "text-body-sm", style: line, onSubmit: async (e) => {
        e.preventDefault();
        setSt({ phase: "form", busy: true });
        try { const r = await ownerHub.linkProject(owner(), channel, { title: title.trim() || "Projekt aus Buzz" }); setSt({ phase: "ok", project: r }); void ownerHub.syncMembers(owner(), channel).catch(() => {}); }
        catch (err) { setSt({ phase: "form", error: err?.message ?? String(err) }); }
      } },
      h("label", { style: { display: "flex", gap: "6px", alignItems: "center" } }, "Projektname",
        h("input", { value: title, onChange: (e) => setTitle(e.target.value), required: true, maxLength: 200, placeholder: "z. B. Projektwoche Klima", style: { font: "inherit", padding: "2px 8px", borderRadius: "6px", border: "1px solid var(--border-standard, #ccc)", background: "transparent", color: "inherit" } })),
      h(Btn, { type: "submit", disabled: !!st.busy }, st.busy ? "Verbindet …" : "Verbinden"),
      h(Btn, { variant: "ghost", type: "button", onClick: () => setSt({ phase: "ok", project: null }) }, "Abbrechen"),
      st.error ? h("span", { role: "alert" }, st.error) : null);
    return h("p", { className: "text-body-sm", style: line },
      h("span", { "aria-hidden": true }, "▤"), "Kein Projekt.",
      h(Btn, { variant: "ghost", onClick: () => setSt({ phase: "form" }), title: "Alle Artefakte dieses Kanals in CollabHub als ein Projekt zusammenfassen; die Kanalmitglieder werden Projektmitglieder." }, "Kanal als Projekt verbinden"));
  }

  function ConnectCard({ link, onRetry }) {
    return h("div", { style: { padding: "var(--space-6, 24px)", display: "grid", gap: "var(--space-3, 12px)", maxWidth: "36rem" } },
      h("h2", { style: { margin: 0, fontSize: "1.25rem", fontWeight: 600 } }, "Mit CollabHub verbinden"),
      h("p", { style: { margin: 0 } }, `${o.title} liegen jetzt in CollabHub. Verbinde deinen Nostr-Schlüssel einmal mit deinem CollabHub-Konto: Der Link öffnet sich im Browser, dort bestätigst du mit einem Klick.`),
      h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", flexWrap: "wrap" } },
        h(ExtLink, { href: link, look: "prominent" }, "Im Browser verbinden ↗"),
        h(Btn, { variant: "ghost", onClick: onRetry }, "Ich habe verbunden"),
        h(CopyLink, { url: link })),
      h("p", { className: "text-body-sm", style: muted }, "Noch kein Konto? Frag eine Person mit Admin-Rechten in CollabHub nach einer Einladung."));
  }

  function useGate() {
    const [state, setState] = React.useState({ phase: "checking" });
    const check = React.useCallback(async () => {
      setState({ phase: "checking" });
      try { ownerHub.signOut(); await ownerHub.me(owner()); setState({ phase: "ok" }); }
      catch (e) { setState(e instanceof NeedsLink ? { phase: "link", link: e.link } : { phase: "error", error: e?.message ?? String(e) }); }
    }, []);
    React.useEffect(() => { void check(); }, [check]);
    return [state, check];
  }

  // Wer außer mir gerade da ist (flüchtig, aus der Awareness von CollabHub)
  function Faces({ list }) {
    if (!list.length) return null;
    const say = (p) => p.name + (p.kind === "agent" ? " (Agent)" : "");
    return h("span", { role: "img", "aria-label": "Gerade hier: " + list.map(say).join(", "), title: "Gerade hier: " + list.map(say).join(", "), style: { display: "inline-flex", alignItems: "center", paddingLeft: "6px", marginRight: "4px" }, "data-faces": list.length },
      list.slice(0, 4).map((p, i) => h("span", { key: i, "aria-hidden": true, style: { display: "inline-grid", placeItems: "center", width: "24px", height: "24px", marginLeft: "-6px", borderRadius: p.kind === "agent" ? "7px" : "50%", background: /^#[0-9a-f]{6}$/i.test(p.color) ? p.color : "#64748b", color: "#fff", fontSize: "10px", fontWeight: 600, border: "2px solid var(--surface-base)" } },
        p.kind === "agent" ? "✦" : String(p.name).split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase())),
      list.length > 4 ? h("span", { "aria-hidden": true, className: "text-body-sm", style: { marginLeft: "3px" } }, "+" + (list.length - 4)) : null);
  }

  // Der CollabHub-Editor in einem Schatten-DOM, live über die Brücke
  function HubView({ channel, id, onBack }) {
    const frame = React.useRef(null);
    const host = React.useRef(null);
    const [status, setStatus] = React.useState("Verbindet …");
    const [meta, setMeta] = React.useState(null);
    const [ccount, setCcount] = React.useState(0);
    const [cOpen, setCOpen] = React.useState(false);
    const [here, setHere] = React.useState([]);
    const toggleComments = React.useRef(null);
    // Neu verbinden: Der Server hat eine Änderung abgelehnt oder die eigene Rolle ist neu
    const [lauf, setLauf] = React.useState(0);
    const [hinweis, setHinweis] = React.useState("");
    React.useEffect(() => { if (!hinweis) return; const t = setTimeout(() => setHinweis(""), 12_000); return () => clearTimeout(t); }, [hinweis, lauf]);
    const fs = kit.useFullscreen(frame, host);
    React.useEffect(() => {
      let conn = null, alive = true, ende = null;
      const signer = owner();
      const unTheme = followTheme(host.current);
      (async () => {
        try {
          const me = await ownerHub.me(signer);
          const list = await ownerHub.list(signer, channel, nurArt);
          const m = list.docs.find((d) => d.id === id && (nurArt || arten[d.kind]));
          const art = m && arten[nurArt ?? m.kind];
          if (!alive) return;
          if (!m) { setStatus(`${o.noun} nicht gefunden oder noch kein Zugriff.`); return; }
          setMeta(m);
          void ownerHub.syncMembers(signer, channel).catch(() => {});
          const root = host.current.shadowRoot ?? host.current.attachShadow({ mode: "open" });
          root.innerHTML = `<style>${SHADOW_CSS}</style><div class="hub-tools" role="toolbar" aria-label="${o.noun}"></div><div class="hub-body"><div class="hub-work"></div><aside class="side hub-side" aria-label="Kommentare" hidden>${commentsHtml()}</aside></div>`;
          // id und Farbe aus CollabHub: dieselbe Person im Browser und in Buzz zählt als eine
          const self = { name: me.name, color: me.color || "#0e7a57", id: me.id || "buzz" };
          conn = bridgeConnect(ownerHub, signer, id, self, (st, why) => {
            if (!alive) return;
            setStatus(st === "synced" ? "Live" : st === "open" ? "Lädt …" : "Getrennt" + (why ? ": " + why : ""));
          });
          const showPeople = () => { if (alive) setHere(people(conn.awareness, conn.ydoc.clientID).filter((p) => !p.self && p.id !== self.id)); };
          conn.awareness.on("change", showPeople);
          const view = {
            conn, work: root.querySelector(".hub-work"), tools: root.querySelector(".hub-tools"),
            cfg: { docId: id, kind: m.kind ?? o.kind, title: m.title, base: ownerHub.base, embed: true, buzz: true, me: self, ...(m.cfg ?? {}),
              ...((typeof art.cfg === "function" ? art.cfg({ id, signer, hub: ownerHub, channel, neu(grund) { if (!alive) return; setHinweis(grund ? `${grund} Deine letzte Änderung wurde nicht übernommen.` : ""); setLauf((n) => n + 1); } }) : art.cfg) ?? {}) },
            // wie core.js in CollabHub: Rückruf mit allen, die gerade da sind
            onPresence(fn) { const run = () => fn(people(conn.awareness, conn.ydoc.clientID)); conn.awareness.on("change", run); run(); },
            // wie core.js in CollabHub: Ansicht nach dem Einhängen setzen (o.view, z. B. "board")
            initView() { if (o.view) view.onView?.(o.view); },
          };
          // Kommentare und „An Agent“ wie in CollabHub (collabhub-web/comments.js), als Leiste rechts
          const side = root.querySelector(".hub-side");
          let panel = null;
          const openPanel = (p) => {
            panel = panel === p ? null : p;
            side.hidden = !panel;
            for (const sec of side.querySelectorAll("[data-p]")) sec.hidden = sec.dataset.p !== panel;
            if (panel === "comments") { comments.render(); side.querySelector("#ctext")?.focus(); }
            setCOpen(panel === "comments");
          };
          view.openPanel = openPanel;
          const comments = mountComments(side, view, { isOpen: () => panel === "comments", open: (p) => { if (panel !== p) openPanel(p); }, onCount: (n) => { if (alive) setCcount(n); } });
          side.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel) { e.stopPropagation(); openPanel(panel); } });
          toggleComments.current = () => openPanel("comments");
          ende = () => view.ende?.();
          art.mount(view);
          art.afterMount?.({ view, conn, root, meta: m, channel });
        } catch (e) { if (!(e instanceof NeedsLink)) console.error(o.noun + ":", e); if (alive) setStatus(e instanceof NeedsLink ? "Nicht verbunden" : "Fehler: " + (e?.message ?? e)); }
      })();
      return () => { alive = false; unTheme(); try { ende?.(); } catch (e) { console.error(e); } conn?.provider.destroy(); };
    }, [channel, id, lauf]);
    const name = meta?.title || o.noun;
    // PDF entsteht auf dem Server; Präsentationen bringen den Export im Editor mit (o.pdf: false)
    const [pdfRuns, setPdfRuns] = React.useState(false);
    const savePdf = async () => {
      if (pdfRuns) return;
      setPdfRuns(true); setStatus("PDF wird erstellt …");
      try {
        const { name: file, blob } = await ownerHub.pdf(owner(), id);
        const url = URL.createObjectURL(blob), a = document.createElement("a");
        a.href = url; a.download = file; document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10_000);
        setStatus(`PDF gespeichert: ${file}`);
      } catch (e) { setStatus("PDF nicht erstellt: " + (e?.message ?? e)); }
      finally { setPdfRuns(false); }
    };
    return h(onBack ? kit.Panel : kit.Plain, { ref: frame, label: name, full: fs.full },
      h(kit.Header, { title: name, icon: onBack ? o.icon : undefined, onBack: onBack && !fs.full ? onBack : undefined, backLabel: `Zurück zu ${o.title}`, status,
        actions: h("span", { style: { display: "flex", gap: "4px", alignItems: "center" } },
          h(Faces, { list: here }),
          meta ? h(Btn, { variant: cOpen ? "subtle" : "ghost", onClick: () => toggleComments.current?.(), title: "Kommentare (auch als Auftrag an einen Agenten)", "aria-pressed": cOpen }, ccount ? `Kommentare (${ccount})` : "Kommentare") : null,
          meta && o.pdf !== false ? h(Btn, { variant: "ghost", onClick: savePdf, disabled: pdfRuns, title: "Als PDF herunterladen" }, "PDF") : null,
          meta ? h(ExtLink, { href: meta.url, look: "ghost", title: "In eigenem Fenster (CollabHub im Browser)" }, "Lösen ↗") : null,
          fs.button) }),
      h("div", { style: { padding: "0 var(--space-4, 16px) var(--space-2, 8px)", display: "grid", gap: "4px" } }, h(StoredIn, { url: meta?.url }), meta ? h(ProjectLine, { channel }) : null),
      hinweis ? h("p", { role: "alert", className: "text-body-sm", style: { margin: 0, padding: "var(--space-2, 8px) var(--space-4, 16px)" } }, hinweis) : null,
      h("div", { ref: host, style: { position: "relative", flex: 1, minHeight: fs.full ? 0 : "360px", display: "flex", flexDirection: "column" } }));
  }

  // Vorschau aus CollabHub (gleiches Bild wie dort), geladen über den Host, weil das Bild den Schlüssel braucht
  const thumbs = new Map();
  function HubThumb({ id, v }) {
    const key = id + ":" + v;
    const [src, setSrc] = React.useState(thumbs.get(key) ?? null);
    React.useEffect(() => {
      if (thumbs.has(key)) return;
      let alive = true;
      ownerHub.thumb(owner(), id).then((u) => { if (u) thumbs.set(key, u); if (alive) setSrc(u); }, () => {});
      return () => { alive = false; };
    }, [key]);
    return src ? h("img", { src, alt: "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) : null;
  }
  const List = kit.ArtifactPage({
    title: o.title,
    plural: o.title,
    icon: o.icon,
    intro: o.intro,
    noun: o.noun,
    placeholder: o.placeholder,
    thumb: (d) => h(HubThumb, { id: d.id, v: d.updatedAt }),
    async list(ids) {
      const want = new Set(ids);
      const r = await ownerHub.list(owner(), undefined, nurArt);
      return r.docs.filter((d) => want.has(d.channel) && (nurArt || arten[d.kind]) && (!o.filter || o.filter(d))).map((d) => ({ id: d.id, title: d.title, channel: d.channel, tag: arten[nurArt ?? d.kind].tag, updatedAt: Math.floor(Date.parse(d.updated) / 1000) }));
    },
    arten: o.arten ? Object.entries(arten).map(([k, a]) => ({ id: k, name: a.name, hinweis: a.hinweis })) : undefined,
    async create(channel, title, art) {
      const d = await ownerHub.create(owner(), channel, art ?? o.kind, title);
      void ownerHub.syncMembers(owner(), channel).catch(() => {});
      return { id: d.id, channel, title: d.title };
    },
    Open: HubView,
  });
  function Page(props) {
    const [gate, retry] = useGate();
    if (gate.phase === "link") return h(kit.Panel, { label: o.title }, h(kit.Header, { title: o.title, icon: o.icon }), h(ConnectCard, { link: gate.link, onRetry: retry }));
    if (gate.phase === "error") return h(kit.Panel, { label: o.title }, h(kit.Header, { title: o.title, icon: o.icon }),
      h("div", { style: { padding: "var(--space-6, 24px)" } }, h("p", null, "CollabHub ist gerade nicht erreichbar: " + gate.error), h(Btn, { onClick: retry }, "Erneut versuchen")));
    if (gate.phase === "checking") return h(kit.Panel, { label: o.title }, h(kit.Header, { title: o.title, icon: o.icon, status: "Verbindet mit CollabHub …" }));
    return h(List, props);
  }
  ctx.pages.register({ id: "main", title: o.title, primary: true, layout: "workspace", placement: "dock", icon: o.icon, component: Page });

  const TARGET = new RegExp(`^collabhub-(?:${Object.keys(arten).join("|")}):([0-9a-f-]{8,64})\\/([0-9a-f]+)$`);
  const targetOf = (channel, id) => `collabhub-${o.kind}:${channel}/${id}`;
  ctx.panels.register({
    id: o.panelId ?? o.kind, title: o.noun, inline: false, keepOpen: true,
    matches: (target) => typeof target === "string" && TARGET.test(target),
    component: ({ target }) => { const [, channel, id] = TARGET.exec(target); return h(HubView, { channel, id }); },
  });

  // ---------- Agent-Werkzeuge: der Agent arbeitet als er selbst (eigener Nostr-Schlüssel) ----------
  const need = (args, k) => { const v = args?.[k]; if (typeof v !== "string" || !v.trim()) throw new Error(`${k} fehlt`); return v.trim(); };
  const chan = (args, context) => {
    const c = (typeof args?.channel === "string" && args.channel.trim()) || context?.channel;
    if (!c) throw new Error("Kein Kanal: channel angeben oder in einer Unterhaltung aufrufen.");
    return c;
  };
  const asAgent = async (client, context, args, f) => {
    const channel = chan(args, context);
    const hub = agentHub(client);
    try { return await f(hub, agentSigner(client, channel), channel); }
    catch (e) {
      if (e instanceof NeedsLink) throw new Error(`Dein Nostr-Schlüssel ist noch nicht mit CollabHub verbunden. Bitte deine Person, diesen Link zu öffnen und dich als ihren Agenten zu bestätigen: ${e.link}`);
      throw e;
    }
  };
  const reply = (v) => JSON.stringify(v, null, 2);

  const open = (context, args, id) => {
    if (!context?.channel) throw new Error(`Keine Unterhaltung, neben der ${o.noun} aufgehen kann`);
    const opened = ctx.panels.requestOpen({ target: targetOf(chan(args, context), id), channelId: context.channel, ...(context.root ? { rootId: context.root } : {}) });
    return opened ? "Neben der Unterhaltung geöffnet." : "Nicht geöffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App.";
  };
  // Projekt des Kanals für Agenten (je Plugin mit eigenem Präfix, z. B. sheet_project)
  if (o.toolPrefix) ctx.agents.addTool({
    name: `${o.toolPrefix}_project`,
    description: "Projekt des Kanals in CollabHub (Standard: diese Unterhaltung): Ein Projekt hält alle Artefakte des Kanals zusammen (Tabellen, Folien, Whiteboards, Tickets, Texte …), die Kanalmitglieder sind Projektmitglieder. Ohne link: Projekt mit allen Assets und Kurzinhalt (oder null). Mit link=true und title: Kanal mit einem neuen Projekt verbinden (nur wenn es noch keins gibt).",
    inputSchema: { type: "object", properties: { channel: { type: "string" }, link: { type: "boolean" }, title: { type: "string" } }, additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      if (args?.link) {
        const p = await hub.linkProject(signer, channel, { title: need(args, "title") });
        return reply({ verbunden: true, id: p.id, title: p.title, assets: p.count, url: p.url });
      }
      const { project } = await hub.project(signer, channel);
      if (!project) return reply({ project: null, hinweis: `Dieser Kanal gehört zu keinem Projekt. Mit ${o.toolPrefix}_project link=true und title verbinden.` });
      return hub.tool(signer, "project_get", { id: project.id });
    }),
  });

  return { kit, h, ownerHub, owner, agentHub, asAgent, need, chan, reply, targetOf, open, HubView };
}

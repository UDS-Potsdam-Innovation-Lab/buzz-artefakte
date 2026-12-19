// Tabellen auf KI-CollabHub: Die Daten liegen in CollabHub (nicht mehr auf dem Relay), gebunden an
// einen Buzz-Kanal. Bearbeitet wird mit dem Tabellen-Editor von CollabHub, live über die Brücke.
import { buzzKit } from "../../shared/buzz-kit.js";
import { createCollabHub, ownerSigner, agentSigner, NeedsLink, STORED_IN } from "../../shared/collabhub.js";
import { bridgeConnect } from "../../shared/bridge-provider.js";
import { mount as mountSheet } from "collabhub-web/kinds/sheet.js";
import HUB_CSS from "collabhub-web/app.css";

export const inject = ["react", "pages", "panels", "agents", "relay", "host"];

const KIND = "sheet";
const TARGET = /^collabhub-sheet:([0-9a-f-]{8,64})\/([0-9a-f]+)$/;
const targetOf = (channel, id) => `collabhub-sheet:${channel}/${id}`;
const ICON = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20%3E%20%3Cpath%20stroke%3D%22none%22%20d%3D%22M0%200h24v24H0z%22%20fill%3D%22none%22%20/%3E%20%3Cpath%20d%3D%22M3%205a2%202%200%200%201%202%20-2h14a2%202%200%200%201%202%202v14a2%202%200%200%201%20-2%202h-14a2%202%200%200%201%20-2%20-2v-14%22%20/%3E%20%3Cpath%20d%3D%22M3%2010h18%22%20/%3E%20%3Cpath%20d%3D%22M10%203v18%22%20/%3E%20%3C/svg%3E";

// CollabHub-Stil im Schatten-DOM: Variablen von :root auf :host, Schriften von Buzz übernehmen.
// Buzz schaltet Dunkel per Klasse "dark" (nicht per Systemeinstellung): Dunkel-Blöcke werden zu :host(.dark).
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
.hub-work { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }`;

// Buzz-Thema (Klasse "dark" am Dokument) auf den Schatten-Wirt übertragen, auch beim Umschalten
function followTheme(el) {
  const sync = () => el.classList.toggle("dark", document.documentElement.classList.contains("dark"));
  sync();
  const mo = new MutationObserver(sync);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}

export function apply(ctx) {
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
  function ConnectCard({ link, onRetry }) {
    return h("div", { style: { padding: "var(--space-6, 24px)", display: "grid", gap: "var(--space-3, 12px)", maxWidth: "36rem" } },
      h("h2", { style: { margin: 0, fontSize: "1.25rem", fontWeight: 600 } }, "Mit KI-CollabHub verbinden"),
      h("p", { style: { margin: 0 } }, "Tabellen liegen jetzt in KI-CollabHub. Verbinde deinen Nostr-Schlüssel einmal mit deinem CollabHub-Konto: Der Link öffnet sich im Browser, dort bestätigst du mit einem Klick."),
      h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", flexWrap: "wrap" } },
        h(ExtLink, { href: link, look: "prominent" }, "Im Browser verbinden ↗"),
        h(Btn, { variant: "ghost", onClick: onRetry }, "Ich habe verbunden"),
        h(CopyLink, { url: link })),
      h("p", { className: "text-body-sm", style: muted }, "Noch kein Konto? Frag eine Person mit Admin-Rechten in KI-CollabHub nach einer Einladung."));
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

  // Der CollabHub-Editor in einem Schatten-DOM, live über die Brücke
  function SheetView({ channel, id, onBack }) {
    const frame = React.useRef(null);
    const host = React.useRef(null);
    const [status, setStatus] = React.useState("Verbindet …");
    const [meta, setMeta] = React.useState(null);
    const fs = kit.useFullscreen(frame, host);
    React.useEffect(() => {
      let conn = null, alive = true;
      const signer = owner();
      const unTheme = followTheme(host.current);
      (async () => {
        try {
          const me = await ownerHub.me(signer);
          const list = await ownerHub.list(signer, channel, KIND);
          const m = list.docs.find((d) => d.id === id);
          if (!alive) return;
          if (!m) { setStatus("Tabelle nicht gefunden oder noch kein Zugriff."); return; }
          setMeta(m);
          void ownerHub.syncMembers(signer, channel).catch(() => {});
          const root = host.current.shadowRoot ?? host.current.attachShadow({ mode: "open" });
          root.innerHTML = `<style>${SHADOW_CSS}</style><div class="hub-tools" role="toolbar" aria-label="Tabelle"></div><div class="hub-work"></div>`;
          conn = bridgeConnect(ownerHub, signer, id, { name: me.name, color: "#0e7a57", id: "buzz" }, (st, why) => {
            if (!alive) return;
            setStatus(st === "synced" ? "Live" : st === "open" ? "Lädt …" : "Getrennt" + (why ? ": " + why : ""));
          });
          mountSheet({
            conn, work: root.querySelector(".hub-work"), tools: root.querySelector(".hub-tools"),
            cfg: { docId: id, base: ownerHub.base, embed: true, me: { name: me.name } },
            setQuote() {}, onPresence() {},
          });
        } catch (e) { if (alive) setStatus(e instanceof NeedsLink ? "Nicht verbunden" : "Fehler: " + (e?.message ?? e)); }
      })();
      return () => { alive = false; unTheme(); conn?.provider.destroy(); };
    }, [channel, id]);
    const name = meta?.title || "Tabelle";
    return h(onBack ? kit.Panel : kit.Plain, { ref: frame, label: name, full: fs.full },
      h(kit.Header, { title: name, icon: onBack ? ICON : undefined, onBack: onBack && !fs.full ? onBack : undefined, backLabel: "Zurück zu Tabellen", status,
        actions: h("span", { style: { display: "flex", gap: "4px" } },
          meta ? h(ExtLink, { href: meta.url, look: "ghost", title: "In eigenem Fenster (CollabHub im Browser)" }, "Lösen ↗") : null,
          fs.button) }),
      h("div", { style: { padding: "0 var(--space-4, 16px) var(--space-2, 8px)" } }, h(StoredIn, { url: meta?.url })),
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
    title: "Tabellen",
    plural: "Tabellen",
    icon: ICON,
    intro: `Tabellen gehören zu einem Kanal: Wer im Kanal ist, kann sie live bearbeiten, auch Agents. ${STORED_IN}.`,
    noun: "Tabelle",
    placeholder: "Neue Tabelle",
    thumb: (d) => h(HubThumb, { id: d.id, v: d.updatedAt }),
    async list(ids) {
      const want = new Set(ids);
      const r = await ownerHub.list(owner(), undefined, KIND);
      return r.docs.filter((d) => want.has(d.channel)).map((d) => ({ id: d.id, title: d.title, channel: d.channel, updatedAt: Math.floor(Date.parse(d.updated) / 1000) }));
    },
    async create(channel, title) {
      const d = await ownerHub.create(owner(), channel, KIND, title);
      void ownerHub.syncMembers(owner(), channel).catch(() => {});
      return { id: d.id, channel, title: d.title };
    },
    Open: SheetView,
  });
  function Page(props) {
    const [gate, retry] = useGate();
    if (gate.phase === "link") return h(kit.Panel, { label: "Tabellen" }, h(kit.Header, { title: "Tabellen", icon: ICON }), h(ConnectCard, { link: gate.link, onRetry: retry }));
    if (gate.phase === "error") return h(kit.Panel, { label: "Tabellen" }, h(kit.Header, { title: "Tabellen", icon: ICON }),
      h("div", { style: { padding: "var(--space-6, 24px)" } }, h("p", null, "KI-CollabHub ist gerade nicht erreichbar: " + gate.error), h(Btn, { onClick: retry }, "Erneut versuchen")));
    if (gate.phase === "checking") return h(kit.Panel, { label: "Tabellen" }, h(kit.Header, { title: "Tabellen", icon: ICON, status: "Verbindet mit KI-CollabHub …" }));
    return h(List, props);
  }
  ctx.pages.register({ id: "main", title: "Tabellen", primary: true, layout: "workspace", placement: "dock", icon: ICON, component: Page });

  ctx.panels.register({
    id: "sheet", title: "Tabelle", inline: false, keepOpen: true,
    matches: (target) => typeof target === "string" && TARGET.test(target),
    component: ({ target }) => { const [, channel, id] = TARGET.exec(target); return h(SheetView, { channel, id }); },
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
      if (e instanceof NeedsLink) throw new Error(`Dein Nostr-Schlüssel ist noch nicht mit KI-CollabHub verbunden. Bitte deine Person, diesen Link zu öffnen und dich als ihren Agenten zu bestätigen: ${e.link}`);
      throw e;
    }
  };
  const reply = (v) => JSON.stringify(v, null, 2);
  const rowsToCells = (rows, start = "A1") => {
    const m = /^([A-Z]+)(\d+)$/i.exec(start) ?? [, "A", "1"];
    const c0 = [...m[1].toUpperCase()].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1, r0 = Number(m[2]) - 1;
    const col = (n) => { let s = ""; n++; while (n) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; };
    const cells = {};
    (rows ?? []).forEach((row, r) => (Array.isArray(row) ? row : [row]).forEach((v, c) => { if (v !== "" && v != null) cells[col(c0 + c) + (r0 + r + 1)] = String(v); }));
    return cells;
  };

  ctx.agents.addInstructions({
    id: "usage",
    text: `Tabellen (wie Excel) gehören zu einem Kanal und liegen in KI-CollabHub. Werkzeuge sheet_*: anlegen, lesen, Zellen setzen (Werte oder Formeln wie =SUMME(A1:A5)), neben dem Chat öffnen. Nach dem Anlegen den Titel nennen und sheet_open aufrufen. Beim ersten Mal kann ein Werkzeug einen Link zum Verbinden liefern: gib ihn deiner Person.`,
  });
  ctx.agents.addTool({
    name: "sheet_list",
    description: "Tabellen eines Kanals (Standard: diese Unterhaltung) mit id, Titel, letzter Änderung und Link.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) =>
      reply((await hub.list(signer, channel, KIND)).docs.map((d) => ({ id: d.id, title: d.title, updated: d.updated, url: d.url })))),
  });
  ctx.agents.addTool({
    name: "sheet_create",
    description: "Lege eine Tabelle im Kanal an (Standard: diese Unterhaltung). Optional rows: Zeilen ab A1, z. B. [[\"Name\",\"Betrag\"],[\"Miete\",\"900\"],[\"Summe\",\"=SUMME(B2:B2)\"]]. Liefert id und Link.",
    inputSchema: { type: "object", properties: { title: { type: "string" }, channel: { type: "string" }, rows: { type: "array", items: { type: "array", items: {} } } }, required: ["title"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const d = await hub.create(signer, channel, KIND, need(args, "title"));
      if (args.rows?.length) await hub.tool(signer, "sheet_set", { id: d.id, cells: rowsToCells(args.rows) });
      return reply({ id: d.id, title: d.title, channel, url: d.url, target: targetOf(channel, d.id) });
    }),
  });
  ctx.agents.addTool({
    name: "sheet_get",
    description: "Lies eine Tabelle (Werte und Formeln).",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, (hub, signer) => hub.tool(signer, "read", { id: need(args, "id") })),
  });
  ctx.agents.addTool({
    name: "sheet_set_cells",
    description: "Setze Zellen einer Tabelle: cells {\"A1\":\"Wert\",\"B3\":\"=A1*2\"} oder rows (Zeilen) ab start (Standard A1). Leerer Wert löscht die Zelle. Erscheint live bei allen, die die Tabelle offen haben.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" }, cells: { type: "object", additionalProperties: { type: "string" } }, rows: { type: "array", items: { type: "array", items: {} } }, start: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => {
      const cells = { ...rowsToCells(args.rows, args.start || "A1"), ...(args.cells ?? {}) };
      if (!Object.keys(cells).length) throw new Error("Keine Zellen angegeben.");
      return hub.tool(signer, "sheet_set", { id: need(args, "id"), cells });
    }),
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

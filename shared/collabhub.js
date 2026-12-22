// Gemeinsamer CollabHub-Baustein für die Buzz-Plugins: Anmeldung mit dem Nostr-Schlüssel,
// Dokumente eines Kanals, Mitgliederabgleich und Live-Verbindung (Brücke über host.spawn).
// Die Daten liegen in CollabHub, nicht auf dem Relay; die Oberfläche sagt das deutlich (STORED_IN).
//
// Manifest braucht: host.networkOrigins [BASE], host.processes [{ id: "collabhub-bridge", … }]
// (siehe collabhubManifest() unten; build.mjs schreibt das in dist/manifest.json).

export const BASE = "https://collabhub.pansophia.de";
export const STORED_IN = "Gespeichert in CollabHub";
const ARTIFACT_KIND = 45010;
const LOGIN_TAG = "collabhub.login";

const relayOf = (origin) => {
  const u = new URL(String(origin || ""));
  return `wss://${u.host}`.toLowerCase();
};

export class NeedsLink extends Error {
  constructor(link) { super("Nostr-Schlüssel noch nicht mit CollabHub verbunden"); this.link = link; }
}

// signer: (template) => Promise<signedEvent>. Für Menschen signiert configArtifactWriter.sign
// ohne zu veröffentlichen; Agenten können nur veröffentlichen (client.publish).
export function ownerSigner(session) {
  const w = session?.configArtifactWriter;
  if (!w?.sign) return null;
  return (template) => w.sign(template, AbortSignal.timeout(20_000));
}
export function agentSigner(client, channel) {
  if (!client?.publish) return null;
  // Agenten-Sitzungen signieren erst beim Veröffentlichen; das Artefakt landet im Kanal,
  // hat aber einen eigenen type und wird von keiner Oberfläche angezeigt.
  return (template) => client.publish({ ...template, tags: [...template.tags, ["h", channel]] });
}

export function createCollabHub({ host, getSession, base = BASE }) {
  let token = null;
  let pending = null;

  async function request(path, { method = "GET", body, auth = true, timeoutMs = 20_000 } = {}) {
    const headers = { accept: "application/json" };
    if (body !== undefined) headers["content-type"] = "application/json";
    if (auth && token) headers.authorization = "Bearer " + token;
    const r = await host.request({ url: base + path, method, headers, body: body === undefined ? undefined : JSON.stringify(body), timeoutMs });
    let json = null;
    try { json = JSON.parse(r.body); } catch { /* kein JSON */ }
    return { status: r.status, json };
  }

  async function login(signer) {
    if (!signer) throw new Error("Diese Buzz-Sitzung kann nicht signieren.");
    const ch = (await request("/api/nostr/challenge", { auth: false })).json;
    if (!ch?.challenge) throw new Error("CollabHub ist nicht erreichbar.");
    const ev = await signer({
      kind: ARTIFACT_KIND,
      created_at: Math.floor(Date.now() / 1000),
      content: JSON.stringify({ challenge: ch.challenge, origin: ch.origin }),
      // NIP-AR-Umschlag: Buzz-Communities lehnen 45010 ohne ar, d, h, type (mit Punkt), title, op ab.
      tags: [["ar", "1"], ["d", crypto.randomUUID()], ["type", LOGIN_TAG], ["title", "CollabHub-Anmeldung"], ["op", "create"]],
    });
    const r = await request("/api/nostr/login", { method: "POST", body: { event: ev, secret: ch.secret }, auth: false });
    if (r.status === 403 && r.json?.link) throw new NeedsLink(r.json.link);
    if (r.status !== 200 || !r.json?.token) throw new Error(r.json?.error || `Anmeldung fehlgeschlagen (${r.status})`);
    token = r.json.token;
    return r.json.person;
  }

  // Einmal anmelden (gleichzeitige Aufrufe teilen sich die Anmeldung), bei 401 einmal neu.
  async function ensure(signer) {
    if (token) return;
    pending ??= login(signer).finally(() => { pending = null; });
    await pending;
  }
  async function api(signer, path, opts) {
    await ensure(signer);
    let r = await request(path, opts);
    if (r.status === 401) { token = null; await ensure(signer); r = await request(path, opts); }
    if (r.status >= 400) throw new Error(r.json?.error || `CollabHub antwortet mit ${r.status}`);
    return r.json;
  }

  const channelOf = (channel) => ({ relay: relayOf(getSession()?.origin), channel });

  return {
    base,
    get signedIn() { return !!token; },
    signOut() { token = null; },
    login: (signer) => { token = null; return ensure(signer); },
    // Beliebiger Aufruf mit Anmeldung (JSON hin und zurück), z. B. Bild-Upload als Base64
    api: (signer, path, opts) => api(signer, path, opts),
    me: (signer) => api(signer, "/api/buzz/me"),
    // ohne channel: alle Kanäle dieser Community (jedes Dokument mit channel)
    list(signer, channel, kind) {
      const c = channelOf(channel ?? "");
      return api(signer, `/api/buzz/docs?relay=${encodeURIComponent(c.relay)}${c.channel ? "&channel=" + encodeURIComponent(c.channel) : ""}${kind ? "&kind=" + kind : ""}`);
    },
    // Vorschaubild als data:-URL (das Bild braucht den Schlüssel, ein <img> kann ihn nicht schicken)
    async thumb(signer, docId) {
      await ensure(signer);
      const r = await host.request({ url: `${base}/d/${docId}/thumb.svg`, headers: { authorization: "Bearer " + token }, timeoutMs: 15_000 });
      return r.status === 200 ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(r.body) : null;
    },
    // Fertiges PDF vom Server: { name, blob }. Kommt als JSON mit Base64 (Buzz: höchstens 16 MiB je Antwort)
    async pdf(signer, docId) {
      const r = await api(signer, `/api/buzz/docs/${docId}/export.pdf`, { timeoutMs: 175_000 });
      if (typeof r?.data !== "string") throw new Error("CollabHub hat kein PDF geliefert.");
      return { name: r.name || "Export.pdf", blob: new Blob([Uint8Array.from(atob(r.data), (c) => c.charCodeAt(0))], { type: "application/pdf" }) };
    },
    // Werkzeug von CollabHub (MCP) aufrufen, für Agenten-Werkzeuge der Plugins
    async tool(signer, name, args) {
      return (await this.toolResult(signer, name, args)).text;
    },
    // Wie tool, aber mit dem ersten Bild der Antwort (z. B. Vorschaubild eines Whiteboards): { text, image?: { data, type } }
    async toolResult(signer, name, args) {
      await ensure(signer);
      const call = () => host.request({ url: base + "/mcp", method: "POST", timeoutMs: 60_000,
        headers: { authorization: "Bearer " + token, "content-type": "application/json", accept: "application/json, text/event-stream" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }) });
      let r = await call();
      if (r.status === 401) { token = null; await ensure(signer); r = await call(); }
      // 401/403 kommen als OAuth-Fehler ({error, error_description}), nicht als JSON-RPC.
      if (r.status === 401 || r.status === 403) throw new Error("CollabHub nimmt den Zugang für Werkzeuge nicht an. Wahrscheinlich ist dieser Nostr-Schlüssel als Person statt als Agent verbunden: unter /agenten trennen und neu als Agent verbinden.");
      const body = String(r.body ?? "");
      const line = body.split("\n").find((l) => l.startsWith("data: ")) ?? body;
      let msg;
      try { msg = JSON.parse(line.replace(/^data: /, "")); } catch { throw new Error(`CollabHub antwortet unerwartet (${r.status}).`); }
      if (msg.error) throw new Error(msg.error.message || msg.error_description || String(msg.error) || `CollabHub-Fehler (${r.status})`);
      const content = msg.result?.content ?? [];
      const text = content.filter((c) => c.type !== "image").map((c) => c.text ?? "").join("\n");
      if (msg.result?.isError) throw new Error(text || "Werkzeug fehlgeschlagen");
      const img = content.find((c) => c.type === "image" && typeof c.data === "string");
      return img ? { text, image: { data: img.data, type: img.mimeType || "image/png" } } : { text };
    },
    // Projekt des Kanals (ein Kanal gehört zu höchstens einem Projekt): { project: {...} | null }
    project(signer, channel) {
      const c = channelOf(channel);
      return api(signer, `/api/buzz/project?relay=${encodeURIComponent(c.relay)}&channel=${encodeURIComponent(c.channel)}`);
    },
    // Kanal mit einem neuen Projekt (title) oder einem eigenen bestehenden (project: ID) verbinden
    linkProject: (signer, channel, { title, project } = {}) => api(signer, "/api/buzz/project", { method: "POST", body: { ...channelOf(channel), ...(title ? { title } : {}), ...(project ? { project } : {}) } }),
    create: (signer, channel, kind, title, extra = {}) => api(signer, "/api/buzz/docs", { method: "POST", body: { ...extra, ...channelOf(channel), kind, title } }),
    // Kanalmitglieder aus der relay-signierten Liste (39002) lesen und an CollabHub geben.
    async syncMembers(signer, channel) {
      const s = getSession()?.session;
      if (!s?.snapshotRead || !s.relayAuthor) return null;
      const events = await s.snapshotRead([{ kinds: [39002], authors: [s.relayAuthor], "#d": [channel], limit: 1 }], {});
      const roster = [...(events ?? [])].sort((a, b) => b.created_at - a.created_at)[0];
      if (!roster) return null;
      const pubkeys = roster.tags.filter((t) => t[0] === "p" && /^[0-9a-f]{64}$/.test(t[1] ?? "")).map((t) => t[1]);
      return api(signer, "/api/buzz/members", { method: "POST", body: { ...channelOf(channel), pubkeys } });
    },
    // Live-Verbindung zu einem Dokument: onFrame(Uint8Array), onState("open"|"closed", grund).
    async live(signer, docId, { onFrame, onState }) {
      if (!host.spawn) throw new Error("Live-Bearbeitung braucht die Desktop-App.");
      await ensure(signer);
      let buf = "";
      const proc = await host.spawn("collabhub-bridge", {
        args: [base, docId],
        env: { COLLABHUB_TOKEN: token },
        onStdout(data) {
          buf += data;
          let i;
          while ((i = buf.indexOf("\n")) >= 0) {
            const line = buf.slice(0, i); buf = buf.slice(i + 1);
            if (!line) continue;
            if (line[0] === "#") { const [cmd, ...rest] = line.slice(1).split(" "); onState?.(cmd === "open" ? "open" : "closed", rest.join(" ")); continue; }
            const bin = atob(line); const u8 = new Uint8Array(bin.length);
            for (let k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k);
            onFrame(u8);
          }
        },
      });
      void proc.exited.then(() => onState?.("closed", "Brücke beendet"));
      return {
        send(u8) { let s = ""; for (let k = 0; k < u8.length; k++) s += String.fromCharCode(u8[k]); void proc.write(btoa(s) + "\n"); },
        close() { void proc.end("#end\n"); },
      };
    },
  };
}

// Manifest-Teil: Netz zu CollabHub und die Brücke. Node 22+ wird auch dort gesucht, wo
// GUI-Apps auf dem Mac sie nicht im PATH haben (mise, Homebrew, nvm).
// Buzz erlaubt je Argument höchstens 1024 Byte und höchstens 16 Argumente: die Brücke
// geht deshalb in Stücken als Positionsargumente mit, das Skript setzt sie wieder zusammen.
const MAX_ARG = 1000;
function chunks(text) {
  const out = []; let cur = "";
  for (const ch of text) {
    if (new TextEncoder().encode(cur + ch).length > MAX_ARG) { out.push(cur); cur = ""; }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}
export function collabhubManifest(bridgeSource, base = BASE) {
  const parts = chunks(String(bridgeSource).replace(/^\s*\/\/.*\n/gm, "").replace(/^#!.*\n/, ""));
  const script = [
    `B=; i=0; while [ $i -lt ${parts.length} ]; do B="$B$1"; shift; i=$((i+1)); done`,
    'for n in "$(command -v node)" /opt/homebrew/bin/node /usr/local/bin/node $(ls -d "$HOME"/.local/share/mise/installs/node/*/bin/node "$HOME"/.nvm/versions/node/*/bin/node 2>/dev/null | sort -rV); do',
    '  [ -x "$n" ] && [ "$("$n" -p "process.versions.node.split(\'.\')[0]" 2>/dev/null)" -ge 22 ] 2>/dev/null && exec "$n" --input-type=module -e "$B" -- "$@";',
    'done; echo "#close 4000 Node 22 oder neuer nicht gefunden"; exit 2',
  ].join("\n");
  const args = ["-c", script, "collabhub-bridge", ...parts];
  const enc = new TextEncoder();
  if (args.length > 16 || args.some((a) => enc.encode(a).length > 1024)) throw new Error("Brücke passt nicht in die Host-Grenzen (16 Argumente à 1024 Byte)");
  return { networkOrigins: [base], processes: [{ id: "collabhub-bridge", program: "bash", args }] };
}
const shellQuote = (s) => "'" + String(s).replace(/'/g, "'\\''") + "'";

// Ersatz für Buzz-Host im Browser-Test (Folien: zusätzlich host.requestBytes für Vorlagen, Schriften, Icons): echter CollabHub lokal, host.request, Signieren, host.spawn (echte Brücke).
// Node 22: COLLABHUB_SRC=… ARTEFAKTE_DIR=… node shim.mjs  (Port 5301)
import http from 'node:http'
import fs from 'node:fs'
import crypto from 'node:crypto'
import { spawn } from 'node:child_process'
const SRC = process.env.COLLABHUB_SRC, ART = process.env.ARTEFAKTE_DIR
const { WebSocketServer } = await import(SRC + '/node_modules/ws/wrapper.mjs')
const { schnorr } = await import(ART + '/sheets/node_modules/@noble/curves/secp256k1.js')
const { startServer, session, mcpClient, loginLink } = await import(SRC + '/test/helpers.mjs')
const { collabhubManifest } = await import(ART + '/shared/collabhub.js')
// MUNDO nie wirklich anfragen: Stub aus den CollabHub-Tests
const srv = await startServer({ NODE_OPTIONS: `${process.env.NODE_OPTIONS || ''} --import=file://${SRC}/test/mundo-stub.mjs` })
const web = await session(srv)
const agent = mcpClient(srv, await web.agentKey('Pollen'))
const proc = collabhubManifest(fs.readFileSync(ART + '/shared/collabhub-bridge.mjs', 'utf8'), srv.base).processes[0]
// Das Plugin ist für die echte Adresse gebaut: im Test auf den lokalen CollabHub umlenken
// tafel.mjs ersetzt die echte Adresse schon im Plugin: beide Browser sehen dieselbe (Dateien im Dokument tragen sie)
const PROD = srv.base
const local = u => String(u).startsWith(PROD) ? srv.base + String(u).slice(PROD.length) : u
// Der lokale CollabHub nennt in Antworten seine eigene Adresse (Bilder, Logos): fürs Plugin die echte daraus machen, wie im Betrieb
const alsProd = t => t.replaceAll(srv.base, PROD), alsLokal = t => t?.replaceAll(PROD, srv.base)
const sk = schnorr.utils.randomSecretKey(); const hex = b => Buffer.from(b).toString('hex'); const pubkey = hex(schnorr.getPublicKey(sk))
const body = req => new Promise(r => { let d = ''; req.on('data', c => d += c); req.on('end', () => r(d ? JSON.parse(d) : {})) })
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'content-type': 'application/json' }
// Eine andere Person mit eigenem Schlüssel (Whiteboard gehört ihr, die Person im Plugin arbeitet nur mit)
const besitzt = new Map() // Dokument -> Sitzung der Besitzerin
async function fremd (channel, title) {
  const nsk = schnorr.utils.randomSecretKey(); const npk = hex(schnorr.getPublicKey(nsk)); const nweb = await session(srv, await loginLink(srv.base, 'Nina Nachbar'))
  const login = async () => {
    const ch = await (await fetch(srv.base + '/api/nostr/challenge')).json(); const at = Math.floor(Date.now() / 1000); const tags = [['d', 'collabhub-login']]; const content = JSON.stringify({ challenge: ch.challenge, origin: ch.origin })
    const id = crypto.createHash('sha256').update(JSON.stringify([0, npk, at, 30078, tags, content])).digest('hex')
    return (await fetch(srv.base + '/api/nostr/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ event: { id, pubkey: npk, created_at: at, kind: 30078, tags, content, sig: hex(schnorr.sign(Buffer.from(id, 'hex'), nsk)) }, secret: ch.secret }) })).json()
  }
  await nweb.form('/nostr/verbinden', { r: new URL((await login()).link).searchParams.get('r'), als: 'ich', agent: '' })
  const { token } = await login(); const wo = { relay: 'wss://udslab.communities.buzz.xyz', channel }
  const api = (p, b) => fetch(srv.base + p, { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify({ ...wo, ...b }) }).then(r => r.json())
  const d = await api('/api/buzz/docs', { kind: 'tafel', title }); await api('/api/buzz/members', { pubkeys: [npk, pubkey] })
  besitzt.set(d.id, nweb); return { id: d.id }
}
// Eine Änderung, die nur die Moderation darf: das Whiteboard einfrieren
async function verboten (stand) {
  const Y = await import(SRC + '/node_modules/yjs/dist/yjs.mjs'); const { SharedDocument } = await import(SRC + '/vendor/whiteboard/src/collaboration/document.js')
  const s = new SharedDocument(Uint8Array.from(stand)); const v = Y.encodeStateVector(s.doc); const b = structuredClone(s.snapshot('t'))
  b.workshop = { ...(b.workshop || {}), settings: { lock: 'frozen' } }; s.commit(b)
  return { update: [...Y.encodeStateAsUpdate(s.doc, v)] }
}
const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end() }
  const j = await body(req); let out
  try {
    if (req.url === '/info') out = { base: srv.base, pubkey }
    else if (req.url === '/request') { if (Buffer.byteLength(j.body || '') > 1024 * 1024) throw new Error('Host request body is too large'); const anmelden = j.url.includes('/api/nostr/'); /* signiert: nicht umschreiben */ const r = await fetch(local(j.url), { method: j.method || 'GET', headers: j.headers, body: anmelden ? j.body : alsLokal(j.body) }); const t = await r.text(); out = { status: r.status, headers: {}, body: anmelden ? t : alsProd(t) } }
    else if (req.url === '/requestBytes') { if (!String(j.url).startsWith(PROD + '/')) { out = { status: 403, headers: {}, body: '' } } else { const r = await fetch(local(j.url)); let buf = Buffer.from(await r.arrayBuffer()); if (/json/.test(r.headers.get('content-type') || '')) buf = Buffer.from(alsProd(buf.toString())); out = { status: r.status, headers: {}, body: buf.length > (j.maxBytes || 1e9) ? '' : buf.toString('base64') } } }
    else if (req.url === '/sign') {
      const ev = { ...j, pubkey }; ev.id = crypto.createHash('sha256').update(JSON.stringify([0, pubkey, ev.created_at, ev.kind, ev.tags, ev.content])).digest('hex'); ev.sig = hex(schnorr.sign(Buffer.from(ev.id, 'hex'), sk)); out = ev
    } else if (req.url === '/confirm') { const r = await web.form('/nostr/verbinden', { r: new URL(j.link).searchParams.get('r'), als: 'ich' }); out = { status: r.status } }
    // zweite Person im Browser: Dokument fürs Team freigeben, Login-Link für sie
    else if (req.url === '/peer') { await web.form(`/d/${j.id}/settings`, { team: '1' }); out = { link: await loginLink(srv.base, j.name), url: `${srv.base}/d/${j.id}` } }
    else if (req.url === '/kappen') { out = { n: bruecken.size }; for (const p of bruecken) p.kill('SIGKILL') } // Verbindung bricht ab
    else if (req.url === '/fremd') out = await fremd(j.channel, j.title)
    else if (req.url === '/einstellung') out = { status: (await besitzt.get(j.id).form(`/d/${j.id}/settings`, j.data)).status }
    else if (req.url === '/verboten') out = await verboten(j.stand)
    else if (req.url === '/agent') out = await agent(j.name, j.args)
    else { res.writeHead(404, cors); return res.end() }
  } catch (e) { out = { error: String(e) } }
  res.writeHead(200, cors); res.end(JSON.stringify(out))
})
const wss = new WebSocketServer({ server, path: '/spawn' })
const bruecken = new Set()
wss.on('connection', (ws, req) => {
  const u = new URL(req.url, 'http://x'); const args = JSON.parse(u.searchParams.get('args')).map(local); const env = JSON.parse(u.searchParams.get('env'))
  const p = spawn(proc.program, [...proc.args, ...args], { env: { PATH: '/usr/bin:/bin', HOME: process.env.HOME, ...env }, stdio: ['pipe', 'pipe', 'inherit'] })
  bruecken.add(p); p.on('exit', () => bruecken.delete(p)); p.stdin.on('error', () => {}); p.stdout.setEncoding('utf8'); p.stdout.on('data', d => ws.send(JSON.stringify({ t: 'out', d })))
  p.on('exit', code => { try { ws.send(JSON.stringify({ t: 'exit', code })); ws.close() } catch {} })
  ws.on('message', m => { const x = JSON.parse(m); if (x.t === 'write') p.stdin.write(x.d); else if (x.t === 'end') { if (x.d) p.stdin.write(x.d); p.stdin.end() } else if (x.t === 'kill') p.kill() })
  ws.on('close', () => { try { p.stdin.end() } catch {} })
})
// Testseite (SEITE = gebauter Ordner) auf 5194, mit der CSP der Buzz-App (src-tauri/tauri.conf.json); der Shim steht für die IPC-Brücke
const CSP = ["default-src 'self'", "frame-src 'self' https://block.github.io/buzz/embed/", "script-src 'self' blob: 'wasm-unsafe-eval'", "connect-src 'self' ipc: http://ipc.localhost http://localhost:5301 ws://localhost:5301", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob: https: http://localhost:*"].join('; ')
const TYP = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2' }
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x').pathname; const f = u === '/' ? '/index.html' : u.replaceAll('..', '')
  let d; try { d = f === '/plugin.js' ? fs.readFileSync(ART + '/whiteboard/dist/plugin.js', 'utf8').replaceAll('https://collabhub.pansophia.de', srv.base) : fs.readFileSync(process.env.SEITE + f) } catch { res.writeHead(404); return res.end() }
  res.writeHead(200, { 'content-type': TYP[f.split('.').pop()] || 'application/octet-stream', 'content-security-policy': CSP, 'cache-control': 'no-store' }); res.end(d)
}).listen(5194)
server.listen(5301, () => console.log('shim 5301, collabhub', srv.base))
process.on('SIGTERM', async () => { await srv.stop(); process.exit(0) })

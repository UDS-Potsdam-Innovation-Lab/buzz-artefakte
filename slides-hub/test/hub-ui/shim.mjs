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
const PROD = 'https://collabhub.pansophia.de'
const local = u => String(u).startsWith(PROD) ? srv.base + String(u).slice(PROD.length) : u
// Der lokale CollabHub nennt in Antworten seine eigene Adresse (Bilder, Logos): fürs Plugin die echte daraus machen, wie im Betrieb
const alsProd = t => t.replaceAll(srv.base, PROD), alsLokal = t => t?.replaceAll(PROD, srv.base)
const sk = schnorr.utils.randomSecretKey(); const hex = b => Buffer.from(b).toString('hex'); const pubkey = hex(schnorr.getPublicKey(sk))
const body = req => new Promise(r => { let d = ''; req.on('data', c => d += c); req.on('end', () => r(d ? JSON.parse(d) : {})) })
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'content-type': 'application/json' }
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
    else if (req.url === '/agent') out = await agent(j.name, j.args)
    else { res.writeHead(404, cors); return res.end() }
  } catch (e) { out = { error: String(e) } }
  res.writeHead(200, cors); res.end(JSON.stringify(out))
})
const wss = new WebSocketServer({ server, path: '/spawn' })
wss.on('connection', (ws, req) => {
  const u = new URL(req.url, 'http://x'); const args = JSON.parse(u.searchParams.get('args')).map(local); const env = JSON.parse(u.searchParams.get('env'))
  const p = spawn(proc.program, [...proc.args, ...args], { env: { PATH: '/usr/bin:/bin', HOME: process.env.HOME, ...env }, stdio: ['pipe', 'pipe', 'inherit'] })
  p.stdout.setEncoding('utf8'); p.stdout.on('data', d => ws.send(JSON.stringify({ t: 'out', d })))
  p.on('exit', code => { try { ws.send(JSON.stringify({ t: 'exit', code })); ws.close() } catch {} })
  ws.on('message', m => { const x = JSON.parse(m); if (x.t === 'write') p.stdin.write(x.d); else if (x.t === 'end') { if (x.d) p.stdin.write(x.d); p.stdin.end() } else if (x.t === 'kill') p.kill() })
  ws.on('close', () => { try { p.stdin.end() } catch {} })
})
server.listen(5301, () => console.log('shim 5301, collabhub', srv.base))
process.on('SIGTERM', async () => { await srv.stop(); process.exit(0) })

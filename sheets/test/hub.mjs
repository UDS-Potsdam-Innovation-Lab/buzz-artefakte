// Ende-zu-Ende ohne Buzz: shared/collabhub.js + bridge-provider.js gegen einen lokalen CollabHub.
// Aufruf (Node 22): COLLABHUB_SRC=<checkout> node test/hub.mjs
import fs from 'node:fs'
import crypto from 'node:crypto'
import { spawn } from 'node:child_process'
import assert from 'node:assert/strict'
import { schnorr } from '@noble/curves/secp256k1.js'
import { createCollabHub, collabhubManifest, NeedsLink } from '../../shared/collabhub.js'
import { bridgeConnect } from '../../shared/bridge-provider.js'
const SRC = process.env.COLLABHUB_SRC
const { startServer, session, mcpClient } = await import(SRC + '/test/helpers.mjs')

const srv = await startServer()
const web = await session(srv)
const bridgeSrc = fs.readFileSync(new URL('../../shared/collabhub-bridge.mjs', import.meta.url), 'utf8')
const proc = collabhubManifest(bridgeSrc, srv.base).processes[0]
// Wie Buzz: host.request (nur Text), host.spawn mit den Manifest-Argumenten und App-Umgebung ohne PATH-Extras
const host = {
  async request ({ url, method = 'GET', headers, body }) {
    const r = await fetch(url, { method, headers, body }); return { status: r.status, headers: {}, body: await r.text() }
  },
  async spawn (id, { args, env, onStdout }) {
    assert.equal(id, 'collabhub-bridge')
    const p = spawn(proc.program, [...proc.args, ...args], { env: { PATH: '/usr/bin:/bin', HOME: process.env.HOME, ...env }, stdio: ['pipe', 'pipe', 'inherit'] })
    p.stdout.setEncoding('utf8'); p.stdout.on('data', onStdout)
    return { write: async d => { p.stdin.write(d) }, end: async d => { if (d) p.stdin.write(d); p.stdin.end() }, kill: async () => p.kill(), exited: new Promise(r => p.on('exit', r)) }
  }
}
const sk = schnorr.utils.randomSecretKey()
const hex = b => Buffer.from(b).toString('hex')
const pubkey = hex(schnorr.getPublicKey(sk))
// signer wie configArtifactWriter.sign: signiert, veröffentlicht nicht
const signer = async t => {
  const ev = { ...t, pubkey }
  ev.id = crypto.createHash('sha256').update(JSON.stringify([0, pubkey, ev.created_at, ev.kind, ev.tags, ev.content])).digest('hex')
  ev.sig = hex(schnorr.sign(Buffer.from(ev.id, 'hex'), sk))
  return ev
}
const CH = '9bffc859-b4a7-4ff9-b196-129e389769ff'
const roster = { kinds: [39002], tags: [['d', CH], ['p', pubkey]], created_at: 1 }
const getSession = () => ({ origin: 'https://udslab.communities.buzz.xyz', session: { relayAuthor: 'r'.repeat(64), snapshotRead: async () => [roster] } })
const hub = createCollabHub({ host, getSession, base: srv.base })

let link
try { await hub.list(signer, CH, 'sheet'); assert.fail('sollte Verbindung verlangen') } catch (e) { assert.ok(e instanceof NeedsLink); link = e.link }
await web.form('/nostr/verbinden', { r: new URL(link).searchParams.get('r'), als: 'ich' })
const doc = await hub.create(signer, CH, 'sheet', 'Budget')
assert.equal(doc.kind, 'sheet')
assert.deepEqual((await hub.list(signer, CH, 'sheet')).docs.map(d => d.title), ['Budget'])
const sync = await hub.syncMembers(signer, CH)
assert.equal(sync.linked, 1)

const conn = bridgeConnect(hub, signer, doc.id, { name: 'Test', color: '#336699', id: 'x' })
await new Promise((res, rej) => { conn.provider.on('sync', res); setTimeout(() => rej(new Error('kein sync')), 10000) })
const cells = conn.ydoc.getMap('cells')
assert.equal(cells.get('A1'), 'Budget', 'Anfangsinhalt kommt an')
// Agent schreibt per MCP -> live im Plugin
const call = mcpClient(srv, await web.agentKey('Live'))
assert.ok(!(await call('sheet_set', { id: doc.id, cells: { B2: '=1+1' } })).isError)
for (let i = 0; i < 50 && cells.get('B2') !== '=1+1'; i++) await new Promise(r => setTimeout(r, 100))
assert.equal(cells.get('B2'), '=1+1', 'Agent-Änderung live angekommen')
// Plugin schreibt -> Agent liest
cells.set('C3', 'aus Buzz')
await new Promise(r => setTimeout(r, 400))
assert.match((await call('read', { id: doc.id })).text, /aus Buzz/)
// Projekt des Kanals: erst keins, dann verbinden (vorhandene Tabelle zieht mit), neue Artefakte landen darin
assert.equal((await hub.project(signer, CH)).project, null)
const pr = await hub.linkProject(signer, CH, { title: 'Kanalprojekt' })
assert.equal(pr.title, 'Kanalprojekt'); assert.equal(pr.count, 1); assert.match(pr.url, /\/p\/[a-f0-9]+$/)
await hub.create(signer, CH, 'board', 'Skizze')
assert.equal((await hub.project(signer, CH)).project.count, 2)
await assert.rejects(hub.linkProject(signer, CH, { title: 'Doppelt' }), /schon zu einem Projekt/)
conn.provider.destroy()
await srv.stop()
console.log('hub ok'); process.exit(0)

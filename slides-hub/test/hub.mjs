// Ende-zu-Ende ohne Buzz: die Agent-Werkzeuge slides_* aus dist/plugin.js gegen einen lokalen CollabHub.
// Aufruf (Node 22, nach dem Bauen): COLLABHUB_SRC=<checkout> node test/hub.mjs
import crypto from 'node:crypto'
import assert from 'node:assert/strict'
import { schnorr } from '../../sheets/node_modules/@noble/curves/secp256k1.js'
const SRC = process.env.COLLABHUB_SRC
const { startServer, session } = await import(SRC + '/test/helpers.mjs')
const srv = await startServer()
const web = await session(srv)
const PROD = 'https://collabhub.pansophia.de'
const local = u => String(u).startsWith(PROD) ? srv.base + String(u).slice(PROD.length) : u
const host = { async request ({ url, method = 'GET', headers, body }) { const r = await fetch(local(url), { method, headers, body }); return { status: r.status, headers: {}, body: await r.text() } } }

const hex = b => Buffer.from(b).toString('hex')
const sk = schnorr.utils.randomSecretKey(); const pubkey = hex(schnorr.getPublicKey(sk))
const published = []
// Agent-Client wie in Buzz: signiert erst beim Veröffentlichen
const client = {
  pubkey,
  async publish (t) {
    const ev = { ...t, pubkey, created_at: t.created_at ?? Math.floor(Date.now() / 1000) }
    ev.id = crypto.createHash('sha256').update(JSON.stringify([0, pubkey, ev.created_at, ev.kind, ev.tags, ev.content])).digest('hex')
    ev.sig = hex(schnorr.sign(Buffer.from(ev.id, 'hex'), sk)); published.push(ev); return ev
  }
}
const CH = '9bffc859-b4a7-4ff9-b196-129e389769ff'
const tools = {}
const ctx = {
  react: new Proxy({}, { get: () => (x) => x }), host, // Oberfläche wird hier nicht gerendert
  pages: { register () {} }, panels: { register () {}, requestOpen: () => true },
  agents: { addInstructions () {}, addTool (t) { tools[t.name] = t } },
  relay: { snapshot: () => ({ origin: 'https://udslab.communities.buzz.xyz', session: { relayAuthor: 'r'.repeat(64), snapshotRead: async () => [] } }) }
}
const mod = await import(new URL('../dist/plugin.js', import.meta.url))
mod.apply(ctx)
const context = { channel: CH }
const call = async (n, args) => { const t = await tools[n].call(client, context, args); try { return JSON.parse(t) } catch { return t } }

// Erstes Mal: Agent-Schlüssel noch nicht verbunden -> Link
let link
try { await tools.slides_list.call(client, context, {}); assert.fail('Link erwartet') } catch (e) { link = /https?:\S+/.exec(e.message)?.[0]; if (!link) console.error(e) }
await web.form('/nostr/verbinden', { r: new URL(link).searchParams.get('r'), als: 'agent', agent: 'Lisa' })

assert.deepEqual(await call('slides_list', {}), [], 'ohne Foliensätze leer')
// Anlegen mit Gliederung und FWU-Vorlage: Startfolie wird ersetzt
const c = await call('slides_create', { title: 'Statusbericht', preset: 'fwu', outline: '# Statusbericht AIS\nDezember 2026\n\n## Kapitel 1\n\n## Ziele\n- Schulen erreichen\n- Feedback sammeln\nNotiz: kurz halten' })
assert.match(c.url, /\/d\//)
assert.equal(c.folien.length, 3, 'drei Folien aus der Gliederung, Startfolie weg: ' + JSON.stringify(c.folien))
let g = await call('slides_get', { id: c.id })
const txt = JSON.stringify(g)
assert.match(txt, /fwu/, 'Design FWU gesetzt')
assert.match(txt, /Schulen erreichen/)
// mit slides statt Gliederung
const d = await call('slides_create', { title: 'Zwei', slides: [{ layout: 'title', title: 'Hallo' }, { layout: 'number', title: '87 %', body: 'der Schulen' }] })
assert.equal(d.folien.length, 2)
// ändern, Design, Liste
const ids = d.folien.map(l => /\[([^\]]+)\]/.exec(l)[1])
const e = await call('slides_edit', { id: d.id, ops: [{ op: 'update', id: ids[1], slide: { title: '90 %' } }, { op: 'add', slide: { layout: 'text', title: 'Neu', body: '- a' } }] })
assert.equal(e.folien.length, 3); assert.match(e.folien[1], /90 %/)
const t = await call('slides_theme', { id: d.id, preset: 'nacht', footer: 'Test' })
assert.equal(t.design.preset, 'nacht'); assert.equal(t.design.footer, 'Test')
assert.equal((await call('slides_list', {})).length, 2)
await assert.rejects(() => tools.slides_edit.call(client, context, { id: d.id, ops: [] }))
assert.match(await tools.slides_open.call(client, context, { id: c.id }), /Neben der Unterhaltung geöffnet/)
await srv.stop()
console.log('slides ok')
process.exit(0)

// Ende-zu-Ende ohne Buzz: die Agent-Werkzeuge slides_* (Präsentationen, Art presenton) aus dist/plugin.js gegen einen lokalen CollabHub.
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

assert.deepEqual(await call('slides_list', {}), [], 'ohne Präsentationen leer')
const tl = await call('slides_templates', {})
assert.ok(tl.vorlagen.some(v => v.id === 'fwu'), 'Vorlagen aus CollabHub')
const fwu = await call('slides_templates', { template: 'fwu' })
assert.ok(fwu.layouts.some(l => l.id === 'kapitel'))
// Anlegen mit FWU-Vorlage und Folien: Startfolie wird ersetzt
const c = await call('slides_create', { title: 'Statusbericht', template: 'fwu', slides: [
  { layout: 'titel_orange', content: { titelblock: { praesentationstitel: 'Statusbericht AIS', datum: 'Dezember 2026' } } },
  { layout: 'kapitel', content: { kapitel: { kapitel_titel: 'Ziele' } } },
  { layout: 'inhalt', content: { inhalt: { titel: 'Ziele', punkte: ['Schulen erreichen', 'Feedback sammeln'] } }, notes: 'kurz halten' }
] })
assert.match(c.url, /\/d\//)
assert.equal(c.folien, 3, 'drei Folien, Startfolie weg: ' + JSON.stringify(c))
let g = await call('slides_get', { id: c.id })
assert.equal(g.vorlage, 'fwu')
assert.deepEqual(g.folien.map(f => f.layout), ['titel_orange', 'kapitel', 'inhalt'])
assert.match(JSON.stringify(g), /Schulen erreichen/)
// ohne Folien: Titelfolie der Standardvorlage
const d = await call('slides_create', { title: 'Zwei' })
assert.equal((await call('slides_get', { id: d.id })).folien.length, 1)
// ändern, Layout wechseln, Vorlage wechseln, Liste
const e = await call('slides_edit', { id: c.id, ops: [{ op: 'set', nr: 3, content: { inhalt: { titel: 'Unsere Ziele' } } }, { op: 'insert', layout: 'abschluss' }, { op: 'set', nr: 2, layout: 'plakativ' }] })
assert.equal(e.folien.length, 4); assert.equal(e.folien[1].layout, 'plakativ'); assert.match(JSON.stringify(e.folien[2]), /Unsere Ziele/)
assert.equal((await call('slides_edit', { id: c.id, klasse: 'intern' })).klassifizierung, 'intern')
assert.equal((await call('slides_get', { id: c.id })).jubilaeum, true)
assert.equal((await call('slides_edit', { id: c.id, jubilaeum: false })).jubilaeum, false)
assert.equal((await call('slides_get', { id: c.id })).jubilaeum, false)
const t = await call('slides_template', { id: c.id, template: 'petrol' })
assert.equal(t.vorlage, 'petrol')
assert.equal((await call('slides_list', {})).length, 2)
await assert.rejects(() => tools.slides_edit.call(client, context, { id: d.id, ops: [] }))
await assert.rejects(() => tools.slides_edit.call(client, context, { id: d.id, ops: [{ op: 'delete', nr: 1 }] }), /mindestens eine Folie/)
await assert.rejects(() => tools.slides_create.call(client, context, { title: 'x', template: 'gibtsnicht' }), /Vorlage/)
assert.match(await tools.slides_open.call(client, context, { id: c.id }), /Neben der Unterhaltung geöffnet/)
await srv.stop()
console.log('slides ok')
process.exit(0)

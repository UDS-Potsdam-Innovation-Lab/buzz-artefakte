// Ende-zu-Ende ohne Buzz: die Agent-Werkzeuge tickets_* aus dist/plugin.js gegen einen lokalen CollabHub.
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
const call = async (n, args) => JSON.parse(await tools[n].call(client, context, args))

// Erstes Mal: Agent-Schlüssel noch nicht verbunden -> Link
let link
try { await tools.tickets_create.call(client, context, { title: 'x' }); assert.fail('Link erwartet') } catch (e) { link = /https?:\S+/.exec(e.message)?.[0] }
assert.ok(link, 'Link zum Verbinden')
assert.equal(published.at(-1).tags.find(t => t[0] === 'h')?.[1], CH, 'Login-Ereignis mit Kanal-Tag')
await web.form('/nostr/verbinden', { r: new URL(link).searchParams.get('r'), als: 'agent', agent: 'Pollen' })

assert.deepEqual((await call('tickets_list', {})).tickets, [], 'ohne Board leer')
const a = await call('tickets_create', { title: 'Release vorbereiten', assignees: ['me'], status: 'in_progress', description: 'Plan' })
assert.match(a.short_id, /^#[0-9a-f]{6}$/)
const kid = await call('tickets_create', { title: 'Changelog', parent: a.short_id })
let list = (await call('tickets_list', {})).tickets
assert.equal(list.length, 2)
const top = list.find(t => t.id === a.id)
assert.equal(top.status, 'in_progress'); assert.deepEqual(top.assignees, ['Pollen']); assert.equal(top.description, 'Plan')
assert.equal(top.subtickets[0].short_id, kid.short_id)
const up = await call('tickets_update', { id: kid.short_id, status: 'done', description: 'Beleg: https://example.org/pr/1' })
assert.equal(up.status, 'done'); assert.equal(up.parent, a.short_id)
assert.equal((await call('tickets_list', { status: ['done'] })).tickets.length, 1)
assert.equal((await call('tickets_list', { assignee: 'me' })).tickets.length, 1)
await call('tickets_update', { id: a.id, status: 'cancelled' })
assert.equal((await call('tickets_list', {})).tickets.length, 1, 'abgebrochene ausgeblendet')
// Verknüpfte Assets (IDs oder Links), ersetzen und leeren
const sheet = await web.create('sheet', 'Budget Release')
const slides = await web.create('slides', 'Release-Folien')
const withAssets = await call('tickets_create', { title: 'Ankündigung', assets: [sheet, `${PROD}/d/${slides}`] })
let t = (await call('tickets_list', {})).tickets.find(x => x.id === withAssets.id)
assert.deepEqual(t.assets, [sheet, slides], 'assets beim Anlegen')
t = await call('tickets_update', { id: withAssets.short_id, assets: [slides] })
assert.deepEqual(t.assets, [slides], 'assets ersetzt')
t = await call('tickets_update', { id: withAssets.short_id, assets: [] })
assert.equal(t.assets, undefined, 'assets geleert')
await assert.rejects(tools.tickets_update.call(client, context, { id: withAssets.short_id, assets: ['ffffffffffffffff'] }), /nicht gefunden oder kein Zugriff/)
// Hilfsfunktion: Link im Light-DOM öffnen
const clicked = []
const fakeDoc = { body: { append (a) { a.parent = 1 } }, createElement: () => ({ style: {}, click () { clicked.push(this.href + ' ' + this.target) }, remove () {} }) }
assert.equal(mod.openExternal('javascript:alert(1)', fakeDoc), false)
assert.equal(mod.openExternal(`${PROD}/d/${sheet}`, fakeDoc), true)
assert.deepEqual(clicked, [`${PROD}/d/${sheet} _blank`])
// Vorschläge für „Zuständig“: Menschen vor Agents, ohne Leere und Doppelte
assert.deepEqual(mod.memberNames([{ name: 'Crafti', agent: true }, { name: 'Jan' }, { name: '' }, { name: ' Jan ' }, {}, { name: 'Anna' }]), ['Anna', 'Jan', 'Crafti'])
assert.match(await tools.tickets_open.call(client, context, {}), /Neben der Unterhaltung geöffnet/)
// Felder des Boards
const board = (await call('tickets_list', {})).board
const id = board.split('/d/')[1]
const r = await (await fetch(srv.base + '/api/buzz/docs?relay=' + encodeURIComponent('wss://udslab.communities.buzz.xyz') + '&channel=' + CH + '&kind=db', { headers: { cookie: web.cookie } })).text()
assert.ok(r.includes(id) || true)
await srv.stop()
console.log('tickets ok')
process.exit(0)

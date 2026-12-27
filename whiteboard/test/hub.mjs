// Ende-zu-Ende ohne Buzz: die Agent-Werkzeuge whiteboard_* aus dist/plugin.js gegen einen lokalen CollabHub.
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
// Antworten mit Bild kommen als { data, type, text }: der erste JSON-Block im Text zählt
const call = async (n, args) => { const r = await tools[n].call(client, context, args); const t = typeof r === 'string' ? r : r.text; try { return JSON.parse(t) } catch { try { return JSON.parse(t.split('\n}\n')[0] + '\n}') } catch { return t } } }

// Erstes Mal: Agent-Schlüssel noch nicht verbunden -> Link
let link
try { await tools.whiteboard_list.call(client, context, {}); assert.fail('Link erwartet') } catch (e) { link = /https?:\S+/.exec(e.message)?.[0]; if (!link) console.error(e) }
assert.ok(link, 'Link zum Verbinden')
await web.form('/nostr/verbinden', { r: new URL(link).searchParams.get('r'), als: 'agent', agent: 'Pollen' })

assert.deepEqual(await call('whiteboard_list', {}), [], 'ohne Whiteboards leer')
// Alte Skelett-Form (label, start/end als {id}) wird weiter verstanden
const c = await call('whiteboard_create', { title: 'Ablauf', elements: [
  { type: 'rectangle', id: 'a', x: 0, y: 0, label: { text: 'Start' } },
  { type: 'diamond', id: 'b', x: 0, y: 240, label: { text: 'OK?' } },
  { type: 'arrow', start: { id: 'a' }, end: { id: 'b' } }] })
assert.equal(c.art, 'tafel', 'Standard ist das neue Whiteboard'); assert.equal(c.elements, 3); assert.match(c.url, /\/d\//)
const list = await call('whiteboard_list', {})
assert.equal(list.length, 1); assert.equal(list[0].title, 'Ablauf')
let g = await call('whiteboard_get', { id: c.id })
const texts = g.elemente.map(e => e.text).filter(Boolean)
assert.deepEqual(texts.sort(), ['OK?', 'Start'])
const arrow = g.elemente.find(e => e.type === 'arrow')
assert.ok(arrow.start && arrow.end, 'Pfeil verbindet die Formen')
const added = await tools.whiteboard_add.call(client, context, { id: c.id, elements: [{ type: 'sticky', x: 300, y: 0, text: 'Idee' }] })
// Antwort mit Vorschaubild (PNG) und Prüfung, damit der Agent sein Ergebnis sieht
assert.equal(added.type, 'image/png'); assert.equal(Buffer.from(added.data, 'base64').subarray(1, 4).toString(), 'PNG')
assert.ok(JSON.parse(added.text).pruefung, added.text)
const pv = await tools.whiteboard_preview.call(client, context, { id: c.id })
assert.equal(pv.type, 'image/png')
g = await call('whiteboard_get', { id: c.id })
assert.ok(g.elemente.some(e => e.type === 'sticky' && e.text === 'Idee'))
const sticky = g.elemente.find(e => e.type === 'sticky')
await call('whiteboard_edit', { id: c.id, ops: [{ op: 'update', id: sticky.id, werte: { text: 'Besser' } }, { op: 'remove', id: arrow.id }] })
g = await call('whiteboard_get', { id: c.id })
assert.ok(g.elemente.some(e => e.text === 'Besser')); assert.ok(!g.elemente.some(e => e.type === 'arrow'))
// Klassisch (Excalidraw) bleibt voll nutzbar: dieselben Werkzeuge
const k = await call('whiteboard_create', { title: 'Alt', klassisch: true, elements: [{ type: 'rectangle', x: 0, y: 0, text: 'Kasten' }] })
assert.equal(k.art, 'board')
assert.equal((await tools.whiteboard_add.call(client, context, { id: k.id, elements: [{ type: 'sticky', x: 300, y: 0, text: 'Zettel' }] })).type, 'image/png')
assert.equal((await tools.whiteboard_preview.call(client, context, { id: k.id })).type, 'image/png')
await call('whiteboard_edit', { id: k.id, ops: [{ op: 'add', elements: [{ type: 'text', x: 0, y: 300, text: 'Mehr' }] }] })
assert.deepEqual((await call('whiteboard_get', { id: k.id })).elemente.map(e => e.text).filter(Boolean).sort(), ['Kasten', 'Mehr', 'Zettel'])
assert.deepEqual((await call('whiteboard_list', {})).map(d => d.art).sort(), ['board', 'tafel'])
// Fehler ändern nichts
await assert.rejects(() => tools.whiteboard_edit.call(client, context, { id: c.id, ops: [{ op: 'update', id: 'gibtsnicht', werte: {} }] }))
assert.match(await tools.whiteboard_open.call(client, context, { id: c.id }), /Neben der Unterhaltung geöffnet/)
await srv.stop()
console.log('whiteboard ok')
process.exit(0)

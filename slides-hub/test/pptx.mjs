// Verkleinern der PowerPoint-Datei (src/pptx.js) gegen den echten Leser von CollabHub: COLLABHUB_SRC=<checkout> node test/pptx.mjs
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
const SRC = process.env.COLLABHUB_SRC;
registerHooks({ resolve: (s, c, n) => (s === "fflate" ? { url: new URL("file://" + SRC + "/node_modules/fflate/esm/index.mjs").href, shortCircuit: true } : n(s, c)) });
const { slimPptx, MAX_BYTES } = await import("../src/pptx.js");
const { designAusPptx } = await import(SRC + "/server/pptxvorlage.js");
const { datei } = await import("./pptx-datei.mjs");
const { unzipSync } = await import("fflate");
const { alsPng } = await import(SRC + "/server/boardrender.js");
const { bildmasse } = await import(SRC + "/server/pptxvorlage.js");
const shrink = async (b, side) => { const m = bildmasse(b); const k = Math.min(1, side / Math.max(m.b, m.h)); return new Uint8Array(await alsPng(b, "image/png", Math.round(m.b * k), Math.round(m.h * k))); };

const big = new Uint8Array(datei());
assert.ok(big.length > 4_000_000);
const small = await slimPptx(big, { shrink });
assert.ok(small.length <= MAX_BYTES, `${small.length} Bytes`);
assert.ok(JSON.stringify({ data: Buffer.from(small).toString("base64") }).length < 1024 * 1024, "passt in eine Buzz-Anfrage");
assert.ok(!Object.keys(unzipSync(small)).some((n) => /mp4|fntdata/.test(n)), "Ballast ist weg");
const read = (b) => designAusPptx(Buffer.from(b), { saveImage: (_b, ext) => "/media/x." + ext, name: "Schule.pptx" });
const [a, b] = [await read(big), await read(small)];
assert.deepEqual(b.design.farben, a.design.farben); assert.deepEqual(b.design.schrift, a.design.schrift);
assert.ok(a.design.logo && b.design.logo, "Logo bleibt"); assert.ok(a.design.titelbild && b.design.titelbild, "Titelbild bleibt");
// kleine Dateien und Fremdes gehen unverändert durch, Kaputtes bekommt eine klare Meldung
const tiny = new Uint8Array([1, 2, 3]); assert.equal(await slimPptx(tiny), tiny);
const broken = new Uint8Array(1_000_000); broken.set([0x50, 0x4b, 3, 4]); await assert.rejects(() => slimPptx(broken, { shrink }), /beschädigt|keine PowerPoint/);
await assert.rejects(() => slimPptx(big, { shrink, max: 500 }), /im Browser/);
console.log("pptx ok", big.length, "->", small.length);

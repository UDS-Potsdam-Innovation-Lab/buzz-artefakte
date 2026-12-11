// node --test test/unit — Bilder vor dem Hochladen von Metadaten befreien (Relay lehnt sie sonst ab).
import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanPng, cleanJpeg, fitSize } from "../../src/image-prep.js";
import { relayMetadataProblem } from "../relay-media-check.mjs";

const u8 = (...parts) => Uint8Array.from(parts.flatMap((p) => (typeof p === "string" ? [...p].map((c) => c.charCodeAt(0)) : [...p])));
const chunk = (kind, data = []) => { const n = data.length; return u8([n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255], kind, data, [0, 0, 0, 0]); };
const seg = (marker, payload) => { const n = payload.length + 2; return u8([0xff, marker, n >> 8, n & 255], payload); };

const ihdr = chunk("IHDR", [0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0]);
const png = u8([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10], ihdr, chunk("iCCP", [1, 2]), chunk("pHYs", [0, 0, 11, 19, 0, 0, 11, 19, 1]),
  chunk("sRGB", [0]), chunk("tEXt", u8("Software\0x")), chunk("IDAT", [1, 2, 3]), chunk("IEND"));

test("PNG: Metadaten raus, Bild- und Farbblöcke bleiben", () => {
  assert.match(relayMetadataProblem(png), /iCCP/);
  const out = cleanPng(png);
  assert.equal(relayMetadataProblem(out), "");
  const s = String.fromCharCode(...out);
  for (const k of ["IHDR", "sRGB", "IDAT", "IEND"]) assert.ok(s.includes(k), k);
  for (const k of ["iCCP", "pHYs", "tEXt"]) assert.ok(!s.includes(k), k);
});

test("JPEG: EXIF, ICC, Kommentar raus, JFIF und Bilddaten bleiben", () => {
  const jfif = seg(0xe0, u8("JFIF\0", [1, 1, 0, 0, 1, 0, 1, 0, 0]));
  const scan = u8([0x12, 0xff, 0x00, 0x34, 0xff, 0xd0, 0x56]);
  const jpg = u8([0xff, 0xd8], jfif, seg(0xe1, u8("Exif\0\0", [1, 2, 3])), seg(0xe2, u8("ICC_PROFILE\0", [9])), seg(0xfe, u8("hi")),
    seg(0xdb, [0, 1, 2]), seg(0xda, [1, 2, 3]), scan, [0xff, 0xd9]);
  assert.match(relayMetadataProblem(jpg), /e1/);
  const out = cleanJpeg(jpg);
  assert.equal(relayMetadataProblem(out), "");
  assert.deepEqual([...out], [...u8([0xff, 0xd8], jfif, seg(0xdb, [0, 1, 2]), seg(0xda, [1, 2, 3]), scan, [0xff, 0xd9])]);
});

test("Kaputte Dateien werfen statt still Müll zu liefern", () => {
  assert.throws(() => cleanPng(u8("GIF89a")));
  assert.throws(() => cleanJpeg(u8([0xff, 0xd8, 0x00])));
  assert.throws(() => cleanPng(png.subarray(0, png.length - 12)));
});

test("Große Fotos werden auf 2560 px verkleinert, kleine nicht vergrößert", () => {
  assert.deepEqual(fitSize(8064, 6048), { width: 2560, height: 1920 });
  assert.deepEqual(fitSize(800, 600), { width: 800, height: 600 });
});

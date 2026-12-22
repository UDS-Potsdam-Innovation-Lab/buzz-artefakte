// PowerPoint-Datei für „Eigene Vorlagen“ verkleinern: Buzz lässt je Anfrage höchstens 1 MiB hinaus, CollabHub liest aber nur
// Folienmaster, Layouts, Farben, Schriften und wenige Bilder (server/pptxvorlage.js). Alles andere (Videos, Fotos auf Folien,
// eingebettete Schriften, Notizen) bleibt weg, große Bilder werden kleiner gerechnet. Die Datei der Person bleibt unverändert.
import { unzipSync, zipSync, strFromU8 } from "fflate";

export const MAX_BYTES = 760_000; // als Base64 in JSON rund 1,01 Mio. Zeichen, unter 1 MiB (1.048.576)
const MAX_UNPACKED = 200 * 1024 * 1024;
const XML = /^ppt\/(?:(?:theme|slideMasters|slideLayouts|slides)\/(?:_rels\/)?(?:theme|slideMaster|slideLayout|slide)\d+\.xml(?:\.rels)?|presentation\.xml|_rels\/presentation\.xml\.rels)$/;
const IMAGE = /^ppt\/media\/[^/]+\.(png|jpe?g|gif)$/i;
const SLIDE = /^ppt\/slides\/(?:_rels\/)?slide(\d+)\.xml/;

const isZip = (b) => b[0] === 0x50 && b[1] === 0x4b;
const mimeOf = (b) => (b[0] === 0x89 ? "image/png" : b[0] === 0xff ? "image/jpeg" : null); // GIF bleibt, wie es ist

/** Welche Bilder gehören zum Design? Bild -> { design: steht in Master/Layout, uses: Zahl der Folien } */
export function imageUse(xml) {
  const use = new Map();
  for (const [name, data] of Object.entries(xml)) {
    const m = /^ppt\/(slideMasters|slideLayouts|slides)\/_rels\//.exec(name);
    if (!m) continue;
    const seen = new Set();
    for (const [, target] of strFromU8(data).matchAll(/Target="(?:\.\.|\/ppt)\/media\/([^"/]+)"/g)) seen.add("ppt/media/" + target);
    for (const p of seen) {
      const e = use.get(p) ?? { design: false, uses: 0 };
      if (m[1] === "slides") e.uses++; else e.design = true;
      use.set(p, e);
    }
  }
  return use;
}

/** Bild im Browser verkleinern; PNG bleibt PNG (Logos sind oft durchsichtig) */
async function shrinkInBrowser(bytes, side) {
  const type = mimeOf(bytes);
  if (!type) return null;
  const img = await createImageBitmap(new Blob([bytes], { type }));
  const canvas = document.createElement("canvas");
  try {
    const k = Math.min(1, side / Math.max(img.width, img.height));
    canvas.width = Math.max(1, Math.round(img.width * k)); canvas.height = Math.max(1, Math.round(img.height * k));
    const g = canvas.getContext("2d");
    g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((ok) => canvas.toBlob(ok, type, 0.82));
    return blob && new Uint8Array(await blob.arrayBuffer());
  } finally { img.close(); canvas.width = 0; }
}

/** Uint8Array -> Uint8Array mit höchstens max Bytes. shrink(bytes, kante) -> Bytes oder null */
export async function slimPptx(u8, { max = MAX_BYTES, shrink = shrinkInBrowser } = {}) {
  if (u8.length <= max || !isZip(u8)) return u8; // was keine PowerPoint-Datei ist, lehnt CollabHub mit klarer Meldung ab
  let total = 0;
  const unpack = (test) => {
    try { return unzipSync(u8, { filter: (f) => test(f.name) && (total += f.originalSize) <= MAX_UNPACKED }); }
    catch { throw new Error("Die Datei ist beschädigt."); }
  };
  const xml = unpack((n) => XML.test(n));
  if (!xml["ppt/presentation.xml"]) throw new Error("Die Datei ist keine PowerPoint-Präsentation (.pptx oder .potx).");
  const use = imageUse(xml);
  const media = unpack((n) => IMAGE.test(n) && use.has(n));
  const pack = (files) => zipSync(files, { level: 9 });

  // Erst alles, was klein ist; dann Schritt für Schritt weniger: große Bilder kleiner, Folienbilder weg, hintere Folien weg
  const slides = Math.max(0, ...Object.keys(xml).map((n) => Number(SLIDE.exec(n)?.[1] ?? 0)));
  const steps = [
    { side: 1600, single: 60_000, slides },
    { side: 1280, single: 0, slides },
    { side: 960, single: 0, slides: Math.min(slides, 60) },
    { side: 640, single: 0, slides: Math.min(slides, 20) },
    { side: 480, single: 0, slides: Math.min(slides, 5) },
  ];
  for (const s of steps) {
    const out = {};
    for (const [n, d] of Object.entries(xml)) if (!(Number(SLIDE.exec(n)?.[1] ?? 0) > s.slides)) out[n] = d;
    for (const [n, d] of Object.entries(media)) {
      const u = use.get(n);
      // Bilder, die nur auf ein, zwei Folien stehen, sind Inhalt; ein kleines kann trotzdem das Logo sein
      if (!u.design && u.uses < 3 && d.length > s.single) continue;
      const small = d.length > 40_000 ? await shrink(d, s.side).catch(() => null) : null;
      out[n] = small && small.length < d.length ? small : d;
    }
    const zip = pack(out);
    if (zip.length <= max) return zip;
  }
  throw new Error("Der Folienmaster ist für Buzz zu groß. Lade die Datei in CollabHub im Browser hoch, die Vorlage steht danach auch hier.");
}

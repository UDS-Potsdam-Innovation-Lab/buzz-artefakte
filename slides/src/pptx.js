// Export als PowerPoint (.pptx) mit echten, bearbeitbaren Textfeldern (pptxgenjs).
import PptxGenJS from "pptxgenjs";
import { bulletsOf, themeOf } from "./render.js";

const IN = 96; // 1280 px = 13,333 in (LAYOUT_WIDE)
const x = (px) => px / IN;
const hex = (c) => String(c).replace("#", "").toUpperCase();
const font = (t) => (/Georgia/.test(t.font) ? "Georgia" : "Calibri");

// **fett** und *kursiv* als Text-Läufe.
function runs(text, base = {}) {
  const out = [];
  const re = /\*\*(.+?)\*\*|\*([^*\s][^*]*?)\*|`([^`]+)`/g;
  let last = 0, m;
  const s = String(text ?? "");
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index), options: { ...base } });
    if (m[1]) out.push({ text: m[1], options: { ...base, bold: true } });
    else if (m[2]) out.push({ text: m[2], options: { ...base, italic: true } });
    else out.push({ text: m[3], options: { ...base, fontFace: "Consolas" } });
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ text: s.slice(last), options: { ...base } });
  return out.length ? out : [{ text: "", options: { ...base } }];
}
function bulletRuns(text, t, size) {
  const items = bulletsOf(text);
  const out = [];
  items.forEach((b, i) => {
    const r = runs(b.text, { fontSize: b.level ? size * 0.85 : size, color: hex(t.fg) });
    r[0].options = { ...r[0].options, bullet: { indent: 18 }, indentLevel: b.level, paraSpaceAfter: 8 };
    r[r.length - 1].options = { ...r[r.length - 1].options, breakLine: i < items.length - 1 };
    out.push(...r);
  });
  return out.length ? out : [{ text: "" }];
}
// Bild als data-URL: erst fetch (in Buzz meist durch CSP connect-src gesperrt), dann <img crossorigin> + Canvas.
async function imageData(url) {
  return (await viaFetch(url)) ?? (await viaImg(url));
}
function viaImg(url) {
  return new Promise((ok) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const done = (v) => { clearTimeout(t); ok(v); };
    const t = setTimeout(() => done(null), 10_000);
    img.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        c.getContext("2d").drawImage(img, 0, 0);
        done(c.toDataURL("image/png"));
      } catch { done(null); }
    };
    img.onerror = () => done(null);
    img.src = url;
  });
}
async function viaFetch(url) {
  try {
    const res = await fetch(url, { mode: "cors" });
    if (!res.ok) return null;
    const blob = await res.blob();
    if (!blob.type.startsWith("image/")) return null;
    return await new Promise((ok, fail) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = fail; r.readAsDataURL(blob); });
  } catch { return null; }
}
const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.innerText || d.textContent || ""; };

export async function deckToPptx(title, deck) {
  const t = themeOf(deck);
  const p = new PptxGenJS();
  p.layout = "LAYOUT_WIDE";
  p.title = title;
  p.company = "UDS";
  const face = font(t);
  const T = (size, color, extra = {}) => ({ fontFace: face, fontSize: size, color: hex(color), valign: "top", margin: 0, ...extra });
  const pt = (px) => Math.round(px * 0.75);
  const issues = [];
  for (const [i, s] of deck.slides.entries()) {
    const sl = p.addSlide();
    const darkBg = s.layout === "section";
    sl.background = { color: hex(darkBg ? t.dark : t.bg) };
    const titleColor = darkBg ? t.darkFg : t.title;
    const L = x(88), Wd = x(1280 - 176);
    switch (s.layout) {
      case "title":
        sl.addText(runs(s.title), { ...T(pt(72), titleColor, { bold: true, valign: "bottom" }), x: L, y: x(150), w: x(1000), h: x(250) });
        sl.addText(runs(s.subtitle), { ...T(pt(34), t.fg), x: L, y: x(420), w: x(1000), h: x(150) });
        sl.addShape(p.ShapeType.roundRect, { x: L, y: x(646), w: x(160), h: x(10), fill: { color: hex(t.accent) }, line: { type: "none" }, rectRadius: 0.05 });
        break;
      case "section":
        sl.addShape(p.ShapeType.rect, { x: L, y: x(230), w: x(12), h: x(260), fill: { color: hex(t.accent) }, line: { type: "none" } });
        sl.addText(runs(s.title), { ...T(pt(72), titleColor, { bold: true, valign: "bottom" }), x: L + x(52), y: x(230), w: x(1000), h: x(170) });
        sl.addText(runs(s.subtitle), { ...T(pt(34), t.darkFg), x: L + x(52), y: x(410), w: x(1000), h: x(80) });
        break;
      case "two":
        sl.addText(runs(s.title), { ...T(pt(52), titleColor, { bold: true }), x: L, y: x(64), w: Wd, h: x(90) });
        for (const [k, col] of [["left", 0], ["right", 1]]) {
          const cx = L + col * x((1280 - 176 + 56) / 2);
          sl.addShape(p.ShapeType.rect, { x: cx, y: x(190), w: x((1280 - 176 - 56) / 2), h: x(6), fill: { color: hex(t.accent) }, line: { type: "none" } });
          sl.addText(bulletRuns(s[k], t, pt(30)), { ...T(pt(30), t.fg), x: cx, y: x(220), w: x((1280 - 176 - 56) / 2), h: x(440) });
        }
        break;
      case "image": {
        const half = x((1280 - 176 - 56) / 2);
        sl.addText(runs(s.title), { ...T(pt(52), titleColor, { bold: true }), x: L, y: x(64), w: half, h: x(140) });
        sl.addText(bulletRuns(s.body, t, pt(30)), { ...T(pt(30), t.fg), x: L, y: x(230), w: half, h: x(420) });
        const ix = L + half + x(56);
        const data = s.image ? await imageData(s.image) : null;
        if (data) sl.addImage({ data, x: ix, y: x(64), w: half, h: x(540), sizing: { type: "cover", w: half, h: x(540) } });
        else {
          if (s.image) issues.push(`Folie ${i + 1}: Bild nicht ladbar, als Link eingefügt`);
          sl.addText(s.image ? [{ text: "Bild öffnen", options: { hyperlink: { url: s.image } } }] : "Bild", { ...T(pt(22), t.fg, { align: "center", valign: "middle" }), x: ix, y: x(64), w: half, h: x(540), line: { color: "BBBBBB", dashType: "dash" } });
        }
        if (s.caption) sl.addText(runs(s.caption), { ...T(pt(22), t.fg), x: ix, y: x(616), w: half, h: x(50) });
        break;
      }
      case "quote":
        sl.addText("“", { ...T(pt(180), t.accent, { fontFace: "Georgia" }), x: L, y: x(90), w: x(200), h: x(160) });
        sl.addText(runs(s.quote), { ...T(pt(48), titleColor, { bold: true }), x: L, y: x(250), w: x(1040), h: x(260) });
        if (s.author) sl.addText("— " + s.author, { ...T(pt(28), t.fg), x: L, y: x(530), w: x(1040), h: x(60) });
        break;
      case "stat":
        sl.addText(runs(s.stat), { ...T(pt(200), t.accent, { bold: true, valign: "bottom" }), x: L, y: x(80), w: Wd, h: x(260) });
        sl.addText(runs(s.label), { ...T(pt(44), titleColor, { bold: true }), x: L, y: x(360), w: Wd, h: x(80) });
        if (s.body) sl.addText(runs(s.body), { ...T(pt(26), t.fg), x: L, y: x(460), w: x(900), h: x(180) });
        break;
      case "html":
        issues.push(`Folie ${i + 1}: freie HTML-Folie nur als Text übernommen`);
        sl.addText(plain(s.html).trim() || " ", { ...T(pt(28), t.fg), x: L, y: x(64), w: Wd, h: x(592) });
        break;
      default:
        sl.addText(runs(s.title), { ...T(pt(52), titleColor, { bold: true }), x: L, y: x(64), w: Wd, h: x(90) });
        sl.addText(bulletRuns(s.body, t, pt(32)), { ...T(pt(32), t.fg), x: L, y: x(190), w: Wd, h: x(470) });
    }
    if (s.notes) sl.addNotes(s.notes);
  }
  const blob = await p.write({ outputType: "blob" });
  return { blob, issues };
}

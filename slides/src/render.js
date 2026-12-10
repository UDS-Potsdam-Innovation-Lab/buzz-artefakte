// Folien als HTML: dieselbe Darstellung für Miniaturen, Editor, Präsentation und HTML-Export.
// Eine Folie ist 1280×720 px groß und wird per transform skaliert.
import { THEMES } from "./store.js";

export const W = 1280, H = 720;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// Inline: **fett**, *kursiv*, `code`.
export const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, "$1<i>$2</i>").replace(/`([^`]+)`/g, "<code>$1</code>");
// Punkte: eine Zeile = ein Punkt; zwei Leerzeichen oder Tab davor = Unterpunkt; "- " oder "• " am Anfang wird ignoriert.
export function bulletsOf(text) {
  return String(text ?? "").split("\n").filter((l) => l.trim()).map((l) => {
    const level = /^(\s{2,}|\t)/.test(l) ? 1 : 0;
    return { level, text: l.trim().replace(/^([-*•–]|\d+[.)])\s+/, "") };
  });
}
const list = (text) => {
  const items = bulletsOf(text);
  return items.length ? `<ul>${items.map((b) => `<li class="l${b.level}">${inline(b.text)}</li>`).join("")}</ul>` : "";
};
const para = (text) => String(text ?? "").split(/\n{2,}/).filter((p) => p.trim()).map((p) => `<p>${inline(p).replace(/\n/g, "<br>")}</p>`).join("");
const imgUrl = (u) => (/^https:\/\//.test(u ?? "") ? esc(u) : "");

// Freie Folie: HTML ohne Skripte, Ereignis-Attribute, eingebettete Fenster oder Formulare.
export function sanitizeHtml(html) {
  if (typeof DOMParser === "undefined") return "";
  const doc = new DOMParser().parseFromString(`<div>${String(html ?? "")}</div>`, "text/html");
  doc.querySelectorAll("script,iframe,object,embed,link,meta,base,form,input,button,textarea,select,frame,frameset,noscript,template").forEach((n) => n.remove());
  for (const el of doc.querySelectorAll("*")) {
    for (const a of [...el.attributes]) {
      const v = a.value.trim().toLowerCase();
      if (a.name.startsWith("on") || ((a.name === "href" || a.name === "src" || a.name === "xlink:href" || a.name === "action") && /^(javascript|vbscript|data:text)/.test(v.replace(/\s/g, "")))) el.removeAttribute(a.name);
    }
  }
  return doc.body.firstChild.innerHTML;
}

// Inhalt einer Folie (ohne Hülle). field(name, html) erlaubt dem Editor, Felder zu markieren.
export function slideInner(s, field = (name, html) => html) {
  const f = (name, html, cls) => `<div class="${cls}" data-field="${name}">${field(name, html)}</div>`;
  switch (s.layout) {
    case "title":
      return `<div class="sl-title-wrap">${f("title", inline(s.title), "sl-h1")}${f("subtitle", inline(s.subtitle).replace(/\n/g, "<br>"), "sl-sub")}</div><div class="sl-bar"></div>`;
    case "section":
      return `<div class="sl-section">${f("title", inline(s.title), "sl-h1")}${f("subtitle", inline(s.subtitle), "sl-sub")}</div>`;
    case "two":
      return `${f("title", inline(s.title), "sl-h2")}<div class="sl-cols">${f("left", list(s.left), "sl-col")}${f("right", list(s.right), "sl-col")}</div>`;
    case "image": {
      const u = imgUrl(s.image);
      return `<div class="sl-imgrow"><div class="sl-imgtext">${f("title", inline(s.title), "sl-h2")}${f("body", list(s.body), "sl-body")}</div>` +
        `<figure class="sl-fig">${u ? `<img src="${u}" alt="${esc(s.caption)}">` : `<div class="sl-noimg">Bild-Link (https://…) in den Folien-Einstellungen</div>`}${f("caption", inline(s.caption), "sl-cap")}</figure></div>`;
    }
    case "quote":
      return `<div class="sl-quote"><div class="sl-qmark">“</div>${f("quote", inline(s.quote).replace(/\n/g, "<br>"), "sl-qtext")}${f("author", inline(s.author), "sl-qauthor")}</div>`;
    case "stat":
      return `<div class="sl-stat">${f("stat", inline(s.stat), "sl-num")}${f("label", inline(s.label), "sl-label")}${f("body", para(s.body), "sl-small")}</div>`;
    case "html":
      return `<div class="sl-free">${sanitizeHtml(s.html)}</div>`;
    default:
      return `${f("title", inline(s.title), "sl-h2")}${f("body", list(s.body), "sl-body")}`;
  }
}

export function themeOf(deck) { return THEMES[deck?.theme] ?? THEMES.uds; }
const dark = (s) => s.layout === "section";
export function slideHtml(deck, s, field) {
  return `<div class="sl sl--${s.layout}${dark(s) ? " sl-dark" : ""}">${slideInner(s, field)}</div>`;
}

// CSS der Folien, mit Theme-Variablen; scope = Präfix-Selektor (z. B. ".uds-deck").
export function slideCss(theme, scope = "") {
  const t = theme;
  const p = scope ? scope + " " : "";
  return `
${p}.sl{--bg:${t.bg};--fg:${t.fg};--accent:${t.accent};--title:${t.title};--dark:${t.dark};--darkfg:${t.darkFg};
  position:relative;box-sizing:border-box;width:${W}px;height:${H}px;overflow:hidden;background:var(--bg);color:var(--fg);
  font-family:${t.font};font-size:32px;line-height:1.35;padding:64px 88px;display:flex;flex-direction:column;gap:28px;text-align:left}
${p}.sl *{box-sizing:border-box}
${p}.sl.sl-dark{background:var(--dark);color:var(--darkfg)}
${p}.sl [data-field]{min-width:40px;outline:none;border-radius:6px}
${p}.sl-h1{font-size:72px;font-weight:750;line-height:1.08;color:var(--title);letter-spacing:-.02em}
${p}.sl-h2{font-size:52px;font-weight:720;line-height:1.12;color:var(--title);letter-spacing:-.015em}
${p}.sl-sub{font-size:34px;opacity:.75}
${p}.sl-title-wrap{margin:auto 0;display:flex;flex-direction:column;gap:24px;max-width:1000px}
${p}.sl-bar{position:absolute;left:88px;bottom:64px;width:160px;height:10px;border-radius:5px;background:var(--accent)}
${p}.sl-section{margin:auto 0;display:flex;flex-direction:column;gap:20px;border-left:12px solid var(--accent);padding-left:40px}
${p}.sl-dark .sl-h1,${p}.sl-dark .sl-h2{color:var(--darkfg)}
${p}.sl ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:16px}
${p}.sl li{position:relative;padding-left:40px}
${p}.sl li::before{content:"";position:absolute;left:4px;top:.5em;width:14px;height:14px;border-radius:50%;background:var(--accent)}
${p}.sl li.l1{margin-left:44px;font-size:.85em;opacity:.85}
${p}.sl li.l1::before{width:10px;height:10px;background:transparent;border:2px solid var(--accent)}
${p}.sl p{margin:0 0 14px}
${p}.sl code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.85em;background:color-mix(in srgb,var(--fg) 8%,transparent);padding:2px 8px;border-radius:6px}
${p}.sl-body,${p}.sl-col{flex:1;min-height:0}
${p}.sl-cols{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:56px;min-height:0}
${p}.sl-col{border-top:6px solid var(--accent);padding-top:24px}
${p}.sl-imgrow{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:56px;min-height:0}
${p}.sl-imgtext{display:flex;flex-direction:column;gap:28px;min-height:0}
${p}.sl-fig{margin:0;display:flex;flex-direction:column;gap:12px;min-height:0}
${p}.sl-fig img{width:100%;flex:1;min-height:0;object-fit:cover;border-radius:16px}
${p}.sl-noimg{flex:1;display:grid;place-items:center;text-align:center;padding:40px;border:3px dashed color-mix(in srgb,var(--fg) 25%,transparent);border-radius:16px;font-size:24px;opacity:.6}
${p}.sl-cap{font-size:22px;opacity:.65}
${p}.sl-quote{margin:auto 0;display:flex;flex-direction:column;gap:24px;max-width:1040px}
${p}.sl-qmark{font-size:180px;line-height:.6;color:var(--accent);font-family:Georgia,serif;height:80px}
${p}.sl-qtext{font-size:48px;line-height:1.25;font-weight:600;color:var(--title)}
${p}.sl-qauthor{font-size:28px;opacity:.7}
${p}.sl-qauthor:not(:empty)::before{content:"— "}
${p}.sl-stat{margin:auto 0;display:flex;flex-direction:column;gap:12px}
${p}.sl-num{font-size:200px;font-weight:800;line-height:1;color:var(--accent);letter-spacing:-.04em}
${p}.sl-label{font-size:44px;font-weight:650;color:var(--title)}
${p}.sl-small{font-size:26px;opacity:.75;max-width:900px}
${p}.sl-free{position:absolute;inset:0}
`;
}

// Eigenständige HTML-Präsentation (eigenes Fenster, Teilen als Datei, Öffnen im Browser).
export function deckHtml(title, deck) {
  const theme = themeOf(deck);
  const slides = deck.slides.map((s) => `<section class="frame">${slideHtml(deck, s)}</section>`).join("\n");
  const notes = JSON.stringify(deck.slides.map((s) => s.notes ?? "")).replace(/</g, "\\u003c");
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><style>
html,body{margin:0;height:100%;background:#111;overflow:hidden;font-family:system-ui,sans-serif}
.frame{position:absolute;inset:0;display:none;align-items:center;justify-content:center}
.frame.on{display:flex}
.frame>.sl{flex:none;transform-origin:center center}
#bar{position:fixed;left:0;right:0;bottom:0;display:flex;gap:8px;align-items:center;justify-content:center;padding:10px;color:#ddd;font-size:14px;opacity:0;transition:opacity .2s;background:linear-gradient(transparent,rgba(0,0,0,.6))}
body:hover #bar{opacity:1}
#bar button{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:8px;padding:6px 12px;font:inherit;cursor:pointer}
#notes{position:fixed;left:16px;right:16px;bottom:56px;max-height:30vh;overflow:auto;background:rgba(0,0,0,.8);color:#eee;padding:12px 16px;border-radius:10px;white-space:pre-wrap;display:none;font-size:16px}
${slideCss(theme)}
@media print{html,body{background:#fff;overflow:visible;height:auto}#bar,#notes{display:none!important}.frame{position:relative;display:block!important;width:${W}px;height:${H}px;page-break-after:always}.frame>.sl{transform:none!important}@page{size:${W}px ${H}px;margin:0}}
</style></head><body>
${slides}
<div id="notes"></div>
<div id="bar"><button id="prev" aria-label="Zurück">‹</button><span id="pos"></span><button id="next" aria-label="Weiter">›</button><button id="fs">Vollbild</button><button id="nt">Notizen</button><button id="pr">Drucken / PDF</button></div>
<script>
var F=[].slice.call(document.querySelectorAll('.frame')),N=${notes},i=0,showN=false;
function fit(){var s=Math.min(innerWidth/${W},innerHeight/${H});F.forEach(function(f){f.firstElementChild.style.transform='scale('+s+')'})}
function go(n){i=Math.max(0,Math.min(F.length-1,n));F.forEach(function(f,k){f.classList.toggle('on',k===i)});document.getElementById('pos').textContent=(i+1)+' / '+F.length;var e=document.getElementById('notes');e.textContent=N[i]||'';e.style.display=showN&&N[i]?'block':'none';try{history.replaceState(null,'','#'+(i+1))}catch(_){}}
addEventListener('resize',fit);
addEventListener('keydown',function(e){if(['ArrowRight','PageDown',' ','Enter'].indexOf(e.key)>=0){go(i+1);e.preventDefault()}else if(['ArrowLeft','PageUp','Backspace'].indexOf(e.key)>=0){go(i-1);e.preventDefault()}else if(e.key==='Home')go(0);else if(e.key==='End')go(F.length-1);else if(e.key==='f')document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();else if(e.key==='n'){showN=!showN;go(i)}});
document.getElementById('prev').onclick=function(){go(i-1)};document.getElementById('next').onclick=function(){go(i+1)};
document.getElementById('fs').onclick=function(){document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()};
document.getElementById('nt').onclick=function(){showN=!showN;go(i)};document.getElementById('pr').onclick=function(){print()};
fit();go((parseInt(location.hash.slice(1),10)||1)-1);
</script></body></html>`;
}

// Das neue Whiteboard (CollabHub-Art „tafel“) läuft in einem eigenen Rahmen. Buzz lädt keine fremden Seiten und Skripte:
// Die Oberfläche kommt gepackt mit dem Plugin (build.mjs: tafel-buendel), der Rahmen wird hier daraus gefüllt.
// Schriften kommen als Daten von CollabHub (ctx.host.requestBytes) und werden im Rahmen angemeldet.
import { js, css, html, pdf } from "tafel-buendel";

const SCHRIFTEN = "/static/tafel/schriften.css";
const WARTEN = 2500; // ms: so lange wartet die Zeichenfläche auf ihre Schriften, sonst beginnt sie mit denen des Systems
const TEIL = 600_000; // Bytes je Anfrage (Buzz: höchstens 1 MiB, als Base64 ein Drittel mehr)

async function entpacke(text) {
  const bytes = Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}
let teile = null;
// Einmal entpacken; die Adressen gelten, solange Buzz läuft
const oberflaeche = () => (teile ??= (async () => {
  const [j, c, p] = await Promise.all([js, css, pdf].map(entpacke));
  const adresse = (t) => URL.createObjectURL(new Blob([t], { type: "text/javascript" }));
  return { js: adresse(j), css: c, pdf: adresse(p) };
})().catch((e) => { teile = null; throw e; }));

export async function base64(blob) {
  const bytes = blob instanceof Uint8Array ? blob : new Uint8Array(await blob.arrayBuffer());
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/** Datei bei CollabHub ablegen, große in Teilen. ruf(pfad, daten) schickt eine Anfrage mit Anmeldung. */
export async function ladeHoch(ruf, id, blob, anhang = false) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  if (bytes.length > 8_000_000) throw new Error("Die Datei ist zu groß (höchstens 8 MB).");
  const pfad = `/d/${id}/media`, art = anhang ? "anhang=1" : "";
  if (bytes.length <= TEIL) return (await ruf(pfad + (art && "?" + art), { data: await base64(bytes) }))?.url;
  const von = Math.ceil(bytes.length / TEIL), vorgang = crypto.randomUUID();
  let r;
  for (let teil = 0; teil < von; teil++) r = await ruf(`${pfad}?vorgang=${vorgang}&teil=${teil}&von=${von}${art && "&" + art}`, { data: await base64(bytes.subarray(teil * TEIL, (teil + 1) * TEIL)) });
  return r?.url;
}

/** Externe Adressen und Downloads macht Buzz nur bei echten Klicks auf einen Link im Hauptdokument. */
function klick(attribute) {
  const a = document.createElement("a");
  Object.assign(a, attribute); a.style.display = "none";
  document.body.append(a); a.click(); a.remove();
}
const extern = (url) => { let u; try { u = new URL(url); } catch { return; } if (/^(https?|mailto):$/.test(u.protocol)) klick({ href: u.href, target: "_blank", rel: "noreferrer" }); };

export function tafelRahmen({ host, base, dunkel, beiThema, hoch, neu }) {
  const holen = async (url, maxBytes) => {
    if (!host.requestBytes) throw new Error("Diese Buzz-Version kann keine Dateien laden. Bitte Buzz aktualisieren.");
    const r = await host.requestBytes({ url, maxBytes, timeoutMs: 30_000 });
    if (r.status !== 200) throw new Error(`CollabHub antwortet mit ${r.status}`);
    return r.body;
  };
  // [{ familie, gewicht, stil, bytes }]
  let schriftDaten = null;
  const schriften = () => (schriftDaten ??= (async () => {
    const text = new TextDecoder().decode(await holen(base + SCHRIFTEN, 200_000));
    const regeln = [...text.matchAll(/@font-face\{font-family:"([^"]+)";font-weight:(\d+);font-style:(\w+);[^}]*?url\((a\/[\w.-]+)\)/g)];
    const alle = await Promise.all(regeln.map(async ([, familie, gewicht, stil, datei]) => {
      try { return { familie, gewicht, stil, bytes: await holen(`${base}/static/tafel/${datei}`, 1_000_000) }; } catch { return null; }
    }));
    return alle.filter(Boolean);
  })().catch((e) => { schriftDaten = null; throw e; }));

  let rahmen = null;
  const cfg = {
    dunkel,
    beiThema(fn) { const ab = beiThema(() => { if (rahmen?.isConnected) fn(); else ab(); }); return ab; }, hoch, neu, pdf: "",
    hol: (url) => holen(url, 9_000_000),
    // Für den SVG-Export: „Familie|Gewicht|Stil“ -> data:-Adresse
    async schriften(familien) {
      const da = (await schriften().catch(() => [])).filter((s) => familien.includes(s.familie));
      return Promise.all(da.map(async (s) => [`${s.familie}|${s.gewicht}|${s.stil}`, `data:font/woff2;base64,${await base64(s.bytes)}`]));
    },
    async fuelle(neuer) {
      rahmen = neuer;
      try {
        const da = schriften().catch((e) => { console.warn("Whiteboard-Schriften:", e?.message ?? e); return []; });
        const o = await oberflaeche();
        if (!rahmen.isConnected) return;
        cfg.pdf = o.pdf;
        const win = rahmen.contentWindow, doc = rahmen.contentDocument;
        // open() gibt dem Rahmen die Adresse der Seite; so funktionieren blob:-Skripte und relative Adressen
        doc.open(); doc.write(`<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Whiteboard</title></head><body>${html}</body></html>`); doc.close();
        const stil = doc.createElement("style"); stil.textContent = o.css; doc.head.append(stil);
        // Der Rahmen teilt sich den Verlauf mit Buzz: nichts eintragen, sonst springt „Zurück“ ins Leere
        win.history.pushState = win.history.replaceState = () => {};
        win.open = (url) => { extern(url); return null; };
        win.addEventListener("click", (e) => {
          const a = e.target?.closest?.("a[href]");
          if (!a || e.defaultPrevented || a.download || !/^(https?|mailto):$/.test(a.protocol)) return;
          e.preventDefault(); extern(a.href);
        });
        const klicken = win.HTMLAnchorElement.prototype.click;
        win.HTMLAnchorElement.prototype.click = function () { return this.hasAttribute("download") ? klick({ href: this.href, download: this.download }) : klicken.call(this); };
        await Promise.race([da.then((liste) => Promise.all(liste.map(async (s) => {
          const f = new win.FontFace(s.familie, s.bytes, { weight: s.gewicht, style: s.stil });
          doc.fonts.add(await f.load());
        }))).catch((e) => console.warn("Whiteboard-Schriften:", e?.message ?? e)), new Promise((r) => setTimeout(r, WARTEN))]);
        if (!rahmen.isConnected) return;
        const skript = doc.createElement("script"); skript.type = "module"; skript.src = o.js;
        skript.onerror = () => { doc.body.textContent = "Das Whiteboard ließ sich nicht laden. „Lösen ↗“ öffnet es im Browser."; };
        doc.body.append(skript);
      } catch (e) {
        console.error("Whiteboard:", e);
        const p = document.createElement("p"); p.setAttribute("role", "alert"); p.style.padding = "16px";
        p.textContent = `Das Whiteboard ließ sich nicht laden: ${e?.message ?? e}. „Lösen ↗“ öffnet es im Browser.`;
        rahmen.replaceWith(p);
      }
    },
  };
  return cfg;
}

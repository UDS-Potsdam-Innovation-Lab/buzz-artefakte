// UI-Durchlauf uds.slides: PORT=<vite-port> node .slidestest-run.mjs [dark]
import { chromium, webkit } from "@playwright/test";
import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";
const dark = process.argv[2] === "dark";
const PORT = process.env.PORT ?? 5193;
const out = (process.env.SHOTS ?? process.env.HOME + "/.buzz/OUTBOX/slides") + "/folien_" + (process.env.BROWSER === "webkit" ? "webkit_" : "") + (dark ? "dunkel" : "hell") + "_";
const CH = "11111111-1111-4111-8111-111111111111";
const engine = process.env.BROWSER === "webkit" ? webkit : chromium;
const b = await engine.launch();
const ctxB = await b.newContext({ viewport: { width: 1360, height: 860 }, acceptDownloads: true });
const p = await ctxB.newPage();
const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
const q = (extra) => `http://localhost:${PORT}/?${dark ? "dark=1&" : ""}${extra ?? ""}`;
const R = {};
await p.goto(q());
await p.getByRole("button", { name: "Neuer Foliensatz" }).first().waitFor({ timeout: 30000 });
await p.waitForTimeout(400);
await p.screenshot({ path: out + "1-leer.png" });
// Agent legt einen Foliensatz an (postet Karte)
R.create = await p.evaluate(async (ch) => {
  const T = window.__tools, cl = window.__agent, cx = { channel: ch };
  const made = JSON.parse(await T.slides_create.call(cl, cx, { title: "Buzz an der UDS", text: "Erster Entwurf, bitte drüberschauen.", slides: [
    { layout: "title", title: "Buzz an der UDS", subtitle: "Menschen und Agents in einem Arbeitsraum\nInnovation Lab · Dezember 2026", notes: "Begrüßung, 30 Sekunden" },
    { layout: "bullets", title: "Warum Buzz?", body: "Ein Ort für Chat, Dokumente und Agents\nAgents arbeiten mit **eigener Identität**\n  signiert mit eigenem Schlüssel\nAlles offen über Nostr\nPlugins für Whiteboards, Tabellen, Kalender, Folien" },
    { layout: "section", title: "Wie wir arbeiten", subtitle: "Teil 2" },
    { layout: "two", title: "Vorher und nachher", left: "Teams, Mail, SharePoint\nKopien von Folien per Mail\nAgents ohne Kontext", right: "Ein Kanal pro Vorhaben\nEin Foliensatz, alle bearbeiten\nAgents im Kanal, mit Gedächtnis" },
    { layout: "stat", stat: "12", label: "Agents im Einsatz", body: "Von Infra über Security bis UX; jeder mit eigener Rolle." },
    { layout: "quote", quote: "Das Werkzeug soll verschwinden, damit die Arbeit sichtbar wird.", author: "Innovation Lab" },
    { layout: "image", title: "Ein Bild", body: "Bilder als https-Link\nSpäter Upload in die Ablage", image: "https://picsum.photos/id/1018/960/720", caption: "Foto: Unsplash via picsum.photos" },
    { layout: "html", html: "<div style='position:absolute;inset:0;background:linear-gradient(135deg,#040461,#1c1c8a);color:#fff;display:grid;place-items:center;font-size:64px;font-weight:700'>Freie Folie <span style='color:#ff8b00'>&nbsp;HTML</span><script>alert(1)</script></div>" },
  ] }));
  const list = JSON.parse(await T.slides_list.call(cl, cx, { channel: "here" }));
  return { title: made.title, slides: made.slides, posted: made.posted, listed: list.length, signer: window.__events.at(-1).pubkey.slice(0, 4), msgs: window.__messages.length };
}, CH);
await p.getByRole("button", { name: "Aktualisieren" }).click();
await p.getByRole("button", { name: "Buzz an der UDS" }).waitFor();
await p.waitForTimeout(300);
await p.screenshot({ path: out + "2-uebersicht.png" });
await p.getByRole("button", { name: "Buzz an der UDS" }).click();
await p.getByRole("listbox", { name: "Folien" }).waitFor();
await p.waitForTimeout(600);
await p.screenshot({ path: out + "3-editor.png" });
// Titel direkt auf der Folie ändern
const stage = p.locator(".uds-sl-stage .uds-sl-host");
await stage.locator('[data-field="title"]').click();
await p.keyboard.press(process.platform === "darwin" ? "Meta+a" : "Control+a");
await p.keyboard.type("Buzz an der German UDS");
await p.keyboard.press("Enter");
await p.waitForTimeout(400);
await p.screenshot({ path: out + "4-titel-bearbeitet.png" });
// Folie 2: Punkt ergänzen (mehrzeilig, Klick ins Feld, ans Ende)
await p.getByRole("option", { name: /Folie 2/ }).click();
await p.waitForTimeout(300);
await stage.locator('[data-field="body"]').click();
await p.keyboard.press(process.platform === "darwin" ? "Meta+ArrowDown" : "Control+End");
await p.keyboard.press("Enter");
await p.keyboard.type("Präsentieren direkt aus dem Kanal");
await p.screenshot({ path: out + "5-punkte-bearbeiten.png" });
await stage.locator('[data-field="body"]').evaluate((el) => el.blur());
await p.waitForTimeout(2200);
R.afterEdit = await p.evaluate(async (ch) => { const d = JSON.parse(await window.__tools.slides_get.call(window.__agent, { channel: ch }, { id: JSON.parse(await window.__tools.slides_list.call(window.__agent, { channel: ch }, { channel: "here" }))[0].short_id })); return { title: d.title, s0: d.slides[0].title, s1last: d.slides[1].body.split("\n").at(-1), s1: d.slides[1].body, n: d.slides.length }; }, CH);
// Neue Folie über das Menü
await p.locator(".uds-sl-bar").getByRole("button", { name: "+ Folie" }).click();
await p.getByRole("menuitem", { name: "Große Zahl" }).click();
await p.waitForTimeout(400);
await p.screenshot({ path: out + "6-neue-folie.png" });
// Design wechseln
await p.getByRole("button", { name: /^Design:/ }).click();
await p.getByRole("menuitem", { name: /Dunkel/ }).click();
await p.getByRole("option", { name: /Folie 4/ }).click();
await p.waitForTimeout(500);
await p.screenshot({ path: out + "7-design-dunkel.png" });
await p.getByRole("button", { name: /^Design:/ }).click();
await p.getByRole("menuitem", { name: /UDS/ }).click();
// Präsentieren
await p.getByRole("option", { name: /Folie 1/ }).click();
await p.getByRole("button", { name: /Präsentieren/ }).click();
await p.getByRole("dialog", { name: "Präsentation" }).waitFor();
await p.waitForTimeout(600);
await p.screenshot({ path: out + "8-praesentation.png" });
await p.keyboard.press("ArrowRight"); await p.keyboard.press("n");
await p.waitForTimeout(300);
await p.locator(".uds-sl-show").hover();
await p.screenshot({ path: out + "9-praesentation-2.png" });
R.showPos = await p.locator(".uds-sl-showbar [role=status]").textContent();
await p.keyboard.press("Escape");
await p.waitForTimeout(300);
R.showClosed = await p.locator(".uds-sl-show").count() === 0;
// PowerPoint
const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 20000 }), p.getByRole("button", { name: "PowerPoint" }).click()]);
const file = "/tmp/uds-slides-test.pptx";
await dl.saveAs(file);
R.pptx = { name: dl.suggestedFilename(), slides: execSync(`unzip -l ${file} | grep -c 'ppt/slides/slide[0-9]*.xml$'`).toString().trim(),
  hasTitle: execSync(`unzip -p ${file} ppt/slides/slide1.xml | grep -c 'German UDS' || true`).toString().trim(),
  notes: execSync(`unzip -l ${file} | grep -c notesSlide[0-9]*.xml$ || true`).toString().trim() };
R.note = await p.locator("[role=status].text-body-sm").first().textContent().catch(() => "");
// Eigenes Fenster (im Test-Browser erlaubt; in Buzz ggf. HTML-Datei)
const popP = p.waitForEvent("popup", { timeout: 5000 }).catch(() => null);
const dlP = p.waitForEvent("download", { timeout: 5000 }).catch(() => null);
await p.getByRole("button", { name: "Eigenes Fenster" }).click();
const pop = await popP;
if (pop) { await pop.waitForLoadState(); await pop.setViewportSize({ width: 1100, height: 640 }); await pop.waitForTimeout(400); await pop.screenshot({ path: out + "10-eigenes-fenster.png" }); R.window = await pop.title(); R.alertBlocked = !errs.some((e) => e.includes("DIALOG")); await pop.close(); }
else { const d2 = await dlP; R.window = d2 ? "download " + d2.suggestedFilename() : "nichts"; }
// Vollbild des Editors
await p.getByRole("button", { name: "Vollbild", exact: true }).click();
await p.waitForTimeout(500);
await p.screenshot({ path: out + "11-vollbild.png" });
await p.getByRole("button", { name: "Vollbild beenden (Esc)" }).click();
// Agent ändert eine Folie, während der Editor offen ist; Editor holt die Änderung
R.agentUpdate = await p.evaluate(async (ch) => {
  const T = window.__tools, cl = window.__agent, cx = { channel: ch };
  const id = JSON.parse(await T.slides_list.call(cl, cx, { channel: "here" }))[0].short_id;
  const r = JSON.parse(await T.slides_update.call(cl, cx, { id, ops: [{ op: "set", index: 4, slide: { stat: "14" } }, { op: "move", from: 7, to: 1 }] }));
  return r.slides;
}, CH);
await p.waitForTimeout(9000);
await p.getByRole("option", { name: /Folie 2/ }).click();
await p.waitForTimeout(400);
R.agentSeen = await p.getByRole("option", { name: /Folie 2/ }).getAttribute("aria-label");
await p.screenshot({ path: out + "12-nach-agent.png" });
// Chat-Karte und Panel neben dem Chat
const state = await p.evaluate(() => ({ events: window.__events, messages: window.__messages }));
await p.goto(q("chat=1"));
await p.waitForFunction(() => typeof window.__rerender === "function");
await p.evaluate((s) => { window.__events.push(...s.events); window.__messages.push(...s.messages); window.__rerender(); }, state);
await p.getByRole("button", { name: /Foliensatz .* öffnen/ }).waitFor({ timeout: 10000 });
await p.waitForTimeout(500);
await p.screenshot({ path: out + "13-chat-karte.png" });
await p.getByRole("button", { name: /Foliensatz .* öffnen/ }).click();
R.opened = await p.evaluate(() => window.__opened);
await p.goto(q("panel=1"));
await p.getByRole("button", { name: "Aktualisieren" }).waitFor();
await p.evaluate((s) => { window.__events.push(...s.events); }, state);
await p.getByRole("button", { name: "Aktualisieren" }).click();
await p.waitForTimeout(800);
await p.screenshot({ path: out + "14-neben-chat.png" });
R.errors = errs.slice(0, 10);
console.log(JSON.stringify(R, null, 1));
await b.close();

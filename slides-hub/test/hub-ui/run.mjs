// UI-Durchlauf uds.slides (Präsentationen, CollabHub-Art presenton): node run.mjs <chromium|webkit> [dark] [narrow]
// Mit der CSP der Buzz-App (src-tauri/tauri.conf.json); die Shim-Adresse steht für die IPC-Brücke von Buzz.
import { chromium, webkit } from "@playwright/test";
const [eng = "chromium", ...flags] = process.argv.slice(2);
const dark = flags.includes("dark"), narrow = flags.includes("narrow");
const out = (process.env.SHOTS_DIR ?? "./shots") + `/sl_${eng}_${dark ? "dunkel" : "hell"}${narrow ? "_schmal" : ""}_`;

const CSP = ["default-src 'self'", "script-src 'self' blob: 'wasm-unsafe-eval'",
  "connect-src 'self' ipc: http://ipc.localhost http://localhost:5301 wss: ws:",
  "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob: https: http://localhost:*"].join("; ");
// Chromium hält die umgeschriebene Seite sonst für öffentlich und sperrt den Shim auf localhost
const b = await (eng === "webkit" ? webkit : chromium).launch(eng === "webkit" ? {} : { args: ["--disable-features=LocalNetworkAccessChecks"] });
const p = await b.newPage({ viewport: narrow ? { width: 460, height: 900 } : { width: 1360, height: 860 } });
const errs = [], csp = [];
p.on("pageerror", (e) => errs.push(String(e)));
p.on("console", (m) => { if (m.type() !== "error") return; (/Content Security Policy|Refused to/.test(m.text()) ? csp : errs).push(m.text()); });
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
// Buzz-CSP als <meta> ans Ende von <head> (nach Vites Inline-Vorspann, den es in Buzz nicht gibt)
await p.route("http://localhost:5194/?*", async (route) => {
  const r = await route.fetch(); const html = await r.text();
  await route.fulfill({ response: r, body: html.replace("</head>", `<meta http-equiv="Content-Security-Policy" content="${CSP}"></head>`) });
});

// Bilder mit der echten Adresse kommen vom lokalen CollabHub
const { base: lokal } = await (await fetch("http://localhost:5301/info", { method: "POST", body: "{}" })).json();
await p.route("https://collabhub.pansophia.de/**", async (route) => route.fulfill({ response: await route.fetch({ url: route.request().url().replace("https://collabhub.pansophia.de", lokal) }) }));
const R = {};
const TITLE = `Präsentation ${eng}${dark ? " dunkel" : ""}${narrow ? " schmal" : ""} ${Date.now() % 100000}`; // eindeutig, auch bei mehreren Läufen gegen denselben Shim
const agent = (name, args) => p.evaluate(([n, a]) => window.__shim("/agent", { name: n, args: a }), [name, args]);
await p.goto(`http://localhost:5194/?plugin=slides-hub${dark ? "&dark=1" : ""}`);
await p.getByText("Mit CollabHub verbinden").or(p.getByRole("button", { name: "Neue Präsentation" })).first().waitFor({ timeout: 30000 });
if (await p.getByText("Mit CollabHub verbinden").isVisible()) {
  await p.getByRole("link", { name: /Im Browser verbinden/ }).click();
  const link = await p.evaluate(() => window.__opened.at(-1));
  await p.evaluate((l) => window.__shim("/confirm", { link: l }), link);
  await p.getByRole("button", { name: "Ich habe verbunden" }).click();
}
await p.getByRole("button", { name: "Neue Präsentation" }).first().click({ timeout: 20000 });
await p.getByRole("listbox", { name: "Kanäle" }).getByRole("option", { name: /infra/ }).first().click({ timeout: 20000 });
await p.getByLabel("Titel").fill(TITLE);
await p.getByRole("button", { name: "Anlegen" }).click();
// Presenton-Editor lädt (aus dem Plugin-Bündel), Startfolie der Vorlage general
const stage = p.locator(".pres-stage[data-ready] canvas").first();
await stage.waitFor({ timeout: 60000 });
const thumbs = p.locator(".pres-ri");
await p.locator(".pres-ri img:not([hidden])").first().waitFor({ timeout: 30000 });
R.storedIn = await p.getByText("Gespeichert in CollabHub").isVisible();
R.start = await thumbs.count();
R.tpl = await p.locator("#pres-tpl").inputValue();
await p.waitForTimeout(1500);
await p.screenshot({ path: out + "1-neu.png" });
// Agent legt eine Folie an: kommt live an
const listed = await agent("list", {});
const docId = [...(listed.text || "").matchAll(/"id":\s*"([a-f0-9]{16})"[^}]*?"titel":\s*"([^"]*)"/g)].find((m) => m[2] === TITLE)?.[1];
R.docId = !!docId;
const ins = await agent("presenton_edit", { id: docId, ops: [{ op: "insert", layout: "title_description_bullet_points", notes: "vom Agenten" }] });
R.agentErr = ins.isError ? ins.text : null;
await thumbs.nth(1).waitFor({ timeout: 15000 });
R.afterAgent = await thumbs.count();
// Vorlage FWU (Auswahl in der Leiste)
await p.selectOption("#pres-tpl", "fwu");
await p.waitForFunction(() => true);
await p.waitForTimeout(3000);
await thumbs.first().locator(".pres-thumb").click();
await p.waitForTimeout(2500);
const read1 = JSON.parse((await agent("read", { id: docId })).text || "{}");
R.serverTpl = read1.vorlage;
// FWU-Logo (Bild der Vorlage) geladen? Miniatur zeigt die Folie als Bild
R.thumbImgs = await p.locator(".pres-ri img:not([hidden])").count();
await p.screenshot({ path: out + "2-fwu.png" });
// Text auf der Folie per Doppelklick ändern (Titel der FWU-Titelfolie)
const box = await stage.boundingBox(); // Folien-Canvas (1280×720); Titel der FWU-Titelfolie sitzt bei ca. 47 % / 49 %
await p.mouse.dblclick(box.x + box.width * 0.47, box.y + box.height * 0.49);
const pm = p.locator(".pres-stage .ProseMirror-focused, .pres-engine .ProseMirror-focused").first();
R.editor = await pm.waitFor({ timeout: 8000 }).then(() => true, () => false);
if (R.editor) {
  await p.keyboard.press("ControlOrMeta+a");
  await p.keyboard.type("Hallo aus Buzz");
  // Bearbeiten beenden mit Klick in die Notizen (außerhalb der Folie, im Schatten-DOM)
  await p.locator("#pres-notes").click();
  await p.waitForTimeout(2500);
}
const read2 = (await agent("read", { id: docId })).text || "";
R.textSaved = read2.includes("Hallo aus Buzz");
await p.screenshot({ path: out + "3-text.png" });
// Zweite Person im Browser (CollabHub): Gesicht im Kopf und an der Folie, weiche Sperre in beide Richtungen
const peer = await p.evaluate((id) => window.__shim("/peer", { id, name: "Mia Sommer" }), docId);
const m = await (await b.newContext()).newPage();
await m.goto(peer.link); await m.getByRole("button", { name: "Anmelden" }).click(); await m.waitForURL((u) => u.pathname === "/los" || u.pathname === "/");
await m.goto(peer.url); await m.locator(".pres-stage[data-ready] canvas").first().waitFor({ timeout: 30000 });
const shows = (l) => l.waitFor({ timeout: 10000 }).then(() => true, () => false), gone = (l) => l.waitFor({ state: "hidden", timeout: 10000 }).then(() => true, () => false);
await thumbs.nth(1).locator(".pres-thumb").click(); await m.locator(".pres-ri .pres-thumb").nth(1).click();
R.faceHead = await p.locator("[data-faces]").getAttribute("aria-label", { timeout: 10000 }).catch(() => null);
R.faceSlide = await shows(thumbs.nth(1).locator('.pres-faces .av[title="Mia Sommer"]'));
R.noLockViewing = await p.locator("#pres-lock").isHidden();
await m.fill("#pres-notes", "Notiz von Mia");
R.lockInBuzz = await shows(p.locator("#pres-lock").getByText("Mia Sommer"));
await p.waitForTimeout(600); await p.screenshot({ path: out + "6-sperre.png" });
await p.getByRole("button", { name: "Trotzdem bearbeiten" }).click();
R.unlocked = await gone(p.locator("#pres-lock"));
await thumbs.first().locator(".pres-thumb").click(); await p.fill("#pres-notes", "Notiz aus Buzz");
await m.locator(".pres-ri .pres-thumb").first().click();
R.lockInBrowser = await shows(m.locator("#pres-lock"));
await m.context().close();
R.faceGone = await gone(p.locator("[data-faces]"));
// Präsentieren und zurück
await p.locator("#pres-present").click();
await p.locator(".pres-show .pres-slideimg").waitFor({ timeout: 20000 });
R.present = await p.locator(".pres-show").isVisible();
R.pnr = await p.locator(".pres-show .pres-pnr").textContent();
await p.screenshot({ path: out + "4-praesentieren.png" });
await p.keyboard.press("Escape");
await p.waitForTimeout(500);
R.presentClosed = (await p.locator(".pres-show").count()) === 0;
// Klassifizierung: Dialog im Schatten-DOM, Marke auf der Folie
await p.locator(".ek-klasse button").click();
const kd = p.locator("dialog.klasse-dlg"); await kd.getByRole("radio", { name: /^Vertraulich/ }).check();
await p.screenshot({ path: out + "7-klasse.png" });
await kd.getByRole("button", { name: "Übernehmen" }).click();
R.klasse = await p.locator(".pres-stage .klasse-marke").textContent();
R.klasseChip = await p.locator(".ek-klasse").textContent();
await p.waitForTimeout(800); await p.screenshot({ path: out + "8-klasse-folie.png" });
R.klasseServer = JSON.parse((await agent("read", { id: docId })).text || "{}").klassifizierung;
// 75-Jahre-Logo (nur Vorlage fwu): aus dem Menü ausblenden und zurückholen, gezählt werden helle Bildpunkte an seiner Stelle
await p.locator(".pres-side [data-nr], .pres-thumb, .pres-list > *").first().click().catch(() => {});
const logo = () => p.locator(".pres-stage").evaluate((st) => { let n = 0; for (const cv of st.querySelectorAll("canvas")) { const k = cv.width / 1280; if (!k || cv.height < 10) continue; const d = cv.getContext("2d").getImageData(52 * k, 600 * k, 110 * k, 82 * k).data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200 && d[i + 2] > 180 && d[i + 2] < 248) n++; } return n; });
const jubi = async () => { await p.locator('summary[title="Herunterladen"]').click(); await p.locator("#pres-jubi").click(); await p.waitForTimeout(1500); return JSON.parse((await agent("read", { id: docId })).text || "{}").jubilaeum; };
R.logoDa = (await logo()) > 50; R.jubiAus = (await jubi()) === false; R.logoWeg = (await logo()) === 0;
await p.screenshot({ path: out + "9-ohne-logo.png" });
R.jubiAn = (await jubi()) === true; R.logoZurueck = (await logo()) > 50;
// MUNDO-Bild einfügen: Suche, Vorschau (Base64 über den Host), Übernehmen mit Bildnachweis
await thumbs.first().locator(".pres-thumb").click(); await p.waitForTimeout(500);
await p.locator('.pres-ribbon [data-ins="image"]').click();
await p.locator(".pres-mundo input").fill("Vulkan"); await p.keyboard.press("Enter");
await p.locator("dialog img[src^='data:image/']").first().waitFor({ timeout: 15000 }).catch(() => {});
const wieviele = () => p.locator("dialog [data-id] img").evaluateAll((l) => l.filter((i) => i.naturalWidth > 0 && i.src.startsWith("data:")).length);
for (let i = 0; i < 20 && (await wieviele()) < 3; i++) await p.waitForTimeout(250);
R.mundoVorschau = await wieviele();
await p.screenshot({ path: out + "10-mundo.png" });
await p.locator("dialog [data-id]").first().click();
R.mundoBild = false;
for (let i = 0; i < 20 && !R.mundoBild; i++) { await p.waitForTimeout(500); R.mundoBild = /\/media\//.test((await agent("read", { id: docId })).text || ""); }
await p.waitForTimeout(1500); await p.screenshot({ path: out + "11-mundo-folie.png" });
// Freie Elemente vom Agenten auf einer leeren Folie (vor der eigenen Vorlage: der lokale Server schriebe sonst seine eigene Bildadresse hinein)
const frei = await agent("presenton_edit", { id: docId, ops: [{ op: "insert", layout: "leer", elemente: [{ art: "rechteck", x: 100, y: 100, b: 400, h: 200 }, { art: "text", x: 120, y: 150, b: 360, h: 60, text: "Frei" }] }] });
R.frei = frei.isError ? frei.text : true;
await thumbs.last().locator(".pres-thumb").click(); await p.waitForTimeout(1500);
await p.screenshot({ path: out + "14-frei.png" });
// Eigene Vorlage aus einer großen PowerPoint-Datei (über 1 MiB): wird vor dem Senden verkleinert
const { datei } = await import(process.env.ARTEFAKTE_DIR + "/slides-hub/test/pptx-datei.mjs");
await p.locator('.pres-ribbon [data-act="vorlagen"]').click();
const vd = p.locator(".pres-vorlagen"), gross = datei();
R.pptxBytes = gross.length;
await vd.locator("[data-datei]").setInputFiles({ name: "Schule Musterstadt.pptx", mimeType: "application/octet-stream", buffer: gross });
await vd.getByRole("button", { name: "Speichern und verwenden" }).waitFor({ timeout: 40000 });
R.hauptfarbe = await vd.getByLabel("Hauptfarbe").inputValue();
await p.waitForTimeout(4000);
R.vlBilder = await vd.locator(".pres-vl-bilder img:not([hidden])").count();
R.vlLogo = await vd.locator(".pres-vl-logos img").first().evaluate((i) => i.naturalWidth > 0).catch(() => false);
await p.screenshot({ path: out + "12-vorlage.png" });
await vd.getByLabel("Name", { exact: true }).fill(`Schule ${TITLE}`);
await vd.getByRole("button", { name: "Speichern und verwenden" }).click();
await vd.waitFor({ state: "detached", timeout: 20000 });
await p.waitForTimeout(3000);
R.eigen = /^eigen-/.test(JSON.parse((await agent("read", { id: docId })).text || "{}").vorlage ?? "");
R.eigenName = (await p.locator("#pres-tpl option:checked").textContent()) === `Schule ${TITLE}`;
await p.screenshot({ path: out + "13-eigen.png" });
// PowerPoint-Export (Download landet in Buzz im Ordner Downloads; kein Druckfenster)
await p.locator('summary[title="Herunterladen"]').click();
if (process.env.DEBUG) console.log(R, [...new Set(errs)], csp);
const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 25000 }), p.locator("#pres-pptx").click()]);
R.download = dl.suggestedFilename(); R.downloadIsTitle = R.download.normalize("NFC") === `${TITLE}.pptx`; // WebKit liefert den Namen in NFD
R.serverSlides = (JSON.parse((await agent("read", { id: docId })).text || "{}").folien ?? []).length;
await p.screenshot({ path: out + "5-ende.png" });
console.log(JSON.stringify({ R, errs: [...new Set(errs)], csp }, null, 1));
await b.close();

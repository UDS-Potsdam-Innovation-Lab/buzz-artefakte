// UI-Durchlauf uds.slides auf CollabHub: node run.mjs <chromium|webkit> [dark] [narrow]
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


const R = {};
const TITLE = `Folien ${eng}${dark ? " dunkel" : ""}${narrow ? " schmal" : ""}`;
const agent = (name, args) => p.evaluate(([n, a]) => window.__shim("/agent", { name: n, args: a }), [name, args]);
await p.goto(`http://localhost:5194/?plugin=slides-hub${dark ? "&dark=1" : ""}`);
await p.getByText(/Mit KI-CollabHub verbinden|Folien/).first().waitFor({ timeout: 30000 });
if (await p.getByText("Mit KI-CollabHub verbinden").isVisible()) {
  await p.getByRole("link", { name: /Im Browser verbinden/ }).click();
  const link = await p.evaluate(() => window.__opened.at(-1));
  await p.evaluate((l) => window.__shim("/confirm", { link: l }), link);
  await p.getByRole("button", { name: "Ich habe verbunden" }).click();
}
await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click({ timeout: 20000 });
await p.getByRole("listbox", { name: "Kanäle" }).getByRole("option", { name: /infra/ }).first().click({ timeout: 20000 });
await p.getByLabel("Titel").fill(TITLE);
await p.getByRole("button", { name: "Anlegen" }).click();
await p.getByText("Live", { exact: true }).waitFor({ timeout: 30000 });
const thumbs = p.locator(".rail .thumb");
await thumbs.first().waitFor({ timeout: 30000 });
R.storedIn = await p.getByText("Gespeichert in KI-CollabHub").isVisible();
R.start = await thumbs.count();
await p.screenshot({ path: out + "1-neu.png" });
// Agent fügt Folien hinzu: kommen live an
const listed = await agent("list", {});
const docId = [...(listed.text || "").matchAll(/"id":\s*"([a-f0-9]{16})"[^}]*?"titel":\s*"([^"]*)"/g)].find((m) => m[2] === TITLE)?.[1];
R.docId = !!docId;
await agent("slides_edit", { id: docId, ops: [{ op: "add", slide: { layout: "section", title: "Kapitel 1" } }, { op: "add", slide: { layout: "number", title: "87 %", body: "der Schulen" } }] });
await p.waitForFunction(() => true);
await thumbs.nth(2).waitFor({ timeout: 15000 });
R.afterAgent = await thumbs.count();
// Design: Vorlage FWU
await p.getByRole("tab", { name: "Design" }).click();
await p.locator("[data-preset=fwu]").click();
await p.waitForTimeout(500);
await thumbs.first().click();
R.titleBg = await p.locator(".stage .slide, .slide").first().evaluate((e) => getComputedStyle(e).getPropertyValue("--t-title-bg").trim());
R.font = await p.locator(".slide").first().evaluate((e) => getComputedStyle(e).fontFamily);
await p.screenshot({ path: out + "2-fwu.png" });
// Präsentieren und zurück
await p.getByRole("button", { name: "Präsentieren" }).click();
await p.locator(".present").waitFor({ timeout: 5000 });
R.present = await p.locator(".present").isVisible();
await p.screenshot({ path: out + "3-praesentieren.png" });
await p.keyboard.press("Escape");
await p.waitForTimeout(400);
R.presentClosed = (await p.locator(".present").count()) === 0;
// PowerPoint-Export über das Plugin (Download landet in Buzz im Ordner Downloads)
R.pdfHidden = (await p.locator("#pdf").count()) === 0;
await p.locator("summary[title=Herunterladen]").click();
const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 20000 }), p.getByRole("button", { name: "PowerPoint (.pptx)" }).click()]);
R.download = dl.suggestedFilename();
const read = JSON.parse((await agent("read", { id: docId })).text || "{}");
R.serverSlides = (read.folien ?? read.slides ?? []).length;
await p.screenshot({ path: out + "4-ende.png" });
console.log(JSON.stringify({ R, errs, csp }, null, 1));
await b.close();

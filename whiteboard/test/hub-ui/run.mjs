// UI-Durchlauf uds.whiteboard auf CollabHub: node run.mjs <chromium|webkit> [dark] [narrow]
// Mit der CSP der Buzz-App (src-tauri/tauri.conf.json); die Shim-Adresse steht für die IPC-Brücke von Buzz.
import { chromium, webkit } from "@playwright/test";
const [eng = "chromium", ...flags] = process.argv.slice(2);
const dark = flags.includes("dark"), narrow = flags.includes("narrow");
const out = (process.env.SHOTS_DIR ?? "./shots") + `/wb_${eng}_${dark ? "dunkel" : "hell"}${narrow ? "_schmal" : ""}_`;
const IMAGE = process.env.IMAGE ?? "/tmp/wbtest.png";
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
// Excalidraw nimmt sonst den Datei-Dialog des Systems (in Buzz/WKWebView gibt es den nicht)
await p.addInitScript(() => { delete window.showOpenFilePicker; });
const R = {};
const TITLE = `Skizze ${eng}${dark ? " dunkel" : ""}${narrow ? " schmal" : ""}`;
const agent = (name, args) => p.evaluate(([n, a]) => window.__shim("/agent", { name: n, args: a }), [name, args]);
await p.goto(`http://localhost:5194/?plugin=whiteboard${dark ? "&dark=1" : ""}`);
await p.getByText(/Mit CollabHub verbinden|Noch keine Whiteboards|Whiteboards/).first().waitFor({ timeout: 30000 });
if (await p.getByText("Mit CollabHub verbinden").isVisible()) {
  await p.getByRole("link", { name: /Im Browser verbinden/ }).click();
  const link = await p.evaluate(() => window.__opened.at(-1));
  await p.evaluate((l) => window.__shim("/confirm", { link: l }), link);
  await p.getByRole("button", { name: "Ich habe verbunden" }).click();
}
await p.getByRole("button", { name: "Neues Whiteboard" }).first().click({ timeout: 20000 });
await p.getByRole("listbox", { name: "Kanäle" }).getByRole("option", { name: /infra/ }).first().click({ timeout: 20000 });
await p.screenshot({ path: out + "1-liste.png" });
await p.getByLabel("Titel").fill(TITLE);
await p.getByRole("button", { name: "Anlegen" }).click();
await p.getByText("Live", { exact: true }).waitFor({ timeout: 30000 });
await p.locator(".excalidraw").waitFor({ timeout: 30000 });
await p.waitForTimeout(800);
R.storedIn = await p.getByText("Gespeichert in CollabHub").isVisible();
R.theme = await p.locator(".excalidraw").evaluate((e) => (e.classList.contains("theme--dark") ? "dark" : "light"));
// Ohne Excalidraw-Stil wären die Werkzeug-Symbole riesig
R.styled = await p.locator(".excalidraw [data-testid=toolbar-rectangle]").first().evaluate((e) => e.getBoundingClientRect().width < 60).catch(() => false);
await p.screenshot({ path: out + "2-leer.png" });
const box = await p.locator(".excalidraw canvas.interactive").boundingBox();
const at = (fx, fy) => [box.x + box.width * fx, box.y + box.height * fy];
// 1. Rechteck zeichnen
await p.locator("label:has([data-testid=toolbar-rectangle])").click();
let [x, y] = at(0.25, 0.35);
await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 180, y + 110, { steps: 8 }); await p.mouse.up();
await p.keyboard.press("Escape");
// 2. Text tippen: Buchstaben dürfen keine Werkzeuge umschalten (Tastatur im Schatten-DOM)
await p.locator("label:has([data-testid=toolbar-text])").click();
[x, y] = at(0.25, 0.7);
await p.mouse.click(x, y);
await p.waitForTimeout(200);
await p.keyboard.type("Rot grün");
await p.keyboard.press("Escape");
await p.waitForTimeout(600);
const host = p.locator("[data-elements]");
R.elements = await host.getAttribute("data-elements");
// Stand im Server (über den Agenten gelesen)
const listed = await agent("list", {});
const docId = [...(listed.text || "").matchAll(/"id":\s*"([a-f0-9]{16})"[^}]*?"titel":\s*"([^"]*)"/g)].find((m) => m[2] === TITLE)?.[1];
R.docId = !!docId;
let read = JSON.parse((await agent("read", { id: docId })).text || "{}");
R.serverTypes = (read.elemente ?? []).map((e) => e.type).sort().join(",");
R.serverText = (read.elemente ?? []).find((e) => e.type === "text")?.text;
// 3. Agent ergänzt eine Notiz -> erscheint live
await agent("board_edit", { id: docId, ops: [{ op: "add", elements: [{ type: "sticky", x: 600, y: 0, text: "Vom Agenten" }] }] });
await p.waitForTimeout(1200);
R.afterAgent = await host.getAttribute("data-elements");
await p.screenshot({ path: out + "3-agent.png" });
// 4. Bild einfügen (Upload über die Brücke als JSON/Base64)
await p.keyboard.press("Escape");
const [chooser] = await Promise.all([p.waitForEvent("filechooser", { timeout: 10000 }), p.locator("label:has([data-testid=toolbar-image]), [data-testid=toolbar-image]").first().click()]);
await chooser.setFiles(IMAGE);
await p.waitForTimeout(800);
[x, y] = at(0.6, 0.6);
await p.mouse.click(x, y);
await p.waitForTimeout(3000);
read = JSON.parse((await agent("read", { id: docId })).text || "{}");
R.images = read.bilder;
await p.screenshot({ path: out + "4-bild.png" });
// Menüs und Farbwahl (Popover) müssen im Schatten-DOM gestylt aufgehen
await p.locator(".main-menu-trigger").click();
await p.waitForTimeout(300);
R.menu = await p.locator(".dropdown-menu").first().isVisible().catch(() => false);
await p.screenshot({ path: out + "4b-menue.png" });
await p.keyboard.press("Escape");
if (!narrow) {
  await p.locator("label:has([data-testid=toolbar-rectangle])").click();
  await p.locator(".color-picker__button.active-color").first().click().catch(() => {});
  await p.waitForTimeout(300);
  R.colorPopover = await p.locator(".color-picker-content").first().isVisible().catch(() => false);
  await p.screenshot({ path: out + "4c-farbe.png" });
  await p.keyboard.press("Escape"); await p.keyboard.press("Escape");
}
// 5. Dunkel umschalten wie Buzz (html.dark) -> Excalidraw folgt
await p.evaluate(() => document.documentElement.classList.toggle("dark"));
await p.waitForTimeout(500);
R.themeToggled = await p.locator(".excalidraw").evaluate((e) => (e.classList.contains("theme--dark") ? "dark" : "light"));
await p.evaluate(() => document.documentElement.classList.toggle("dark"));
// 6. Zurück zur Liste
R.back = await p.getByRole("button", { name: /Zurück zu Whiteboards/ }).click({ timeout: 5000 }).then(() => true, () => false);
await p.waitForTimeout(1500);
await p.getByRole("button", { name: TITLE, exact: true }).first().waitFor({ timeout: 10000 }).then(() => R.listed = true, () => R.listed = false);
await p.screenshot({ path: out + "5-liste.png" });
// 7. Wieder öffnen: Zeichnung, Notiz und Bild kommen aus CollabHub (Bild über img-src https:)
await p.getByRole("button", { name: TITLE, exact: true }).first().click();
await p.locator(".excalidraw").waitFor({ timeout: 30000 });
await p.waitForTimeout(2500);
R.reopened = await p.locator("[data-elements]").getAttribute("data-elements");
await p.screenshot({ path: out + "6-wieder.png" });
// 8. Stift zeichnet sofort, ohne Werkzeugwahl, mit Druck (nur Chromium, per CDP)
if (eng === "chromium") {
  const cdp = await p.context().newCDPSession(p);
  const flaeche = await p.locator(".excalidraw canvas.interactive").boundingBox();
  const vorher = Number(await p.locator("[data-elements]").getAttribute("data-elements"));
  const stift = (type, i) => cdp.send("Input.dispatchMouseEvent", { type, x: flaeche.x + flaeche.width * 0.4 + i * 8, y: flaeche.y + flaeche.height * 0.5 + i * 3, button: "left", buttons: type === "mouseReleased" ? 0 : 1, clickCount: 1, pointerType: "pen", force: 0.2 + i * 0.05 });
  await stift("mousePressed", 0); for (let i = 1; i <= 10; i++) await stift("mouseMoved", i); await stift("mouseReleased", 10);
  await p.waitForTimeout(600);
  R.stift = Number(await p.locator("[data-elements]").getAttribute("data-elements")) === vorher + 1
    && (JSON.parse((await agent("read", { id: docId })).text || "{}").elemente ?? []).some((e) => e.type === "freedraw");
  await p.screenshot({ path: out + "7-stift.png" });
}
console.log(JSON.stringify({ R, errs: errs.slice(0, 8), csp: [...new Set(csp)].slice(0, 6) }, null, 1));
await b.close();

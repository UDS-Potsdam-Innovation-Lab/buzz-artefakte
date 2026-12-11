// Rasteransicht: Umschalten, Ziehen im Raster, „…“-Menü (Duplizieren, Nach vorne, Löschen), Pfeiltasten, Doppelklick öffnet (WebKit, Host-CSS + CSP).
// Prüft die Reihenfolge im gespeicherten Satz. Aufruf: PLAYWRIGHT=<playwright/index.mjs> OUT=<ordner> [PORT=5412] node test/v2/grid.mjs
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const PORT = process.env.PORT ?? "5412";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
p.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
await p.goto(`http://localhost:${PORT}/index-host.html?mode=${process.env.MODE ?? "light"}&menu=1`);
await p.waitForFunction(() => window.ready);
await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
await p.getByRole("button", { name: /FWU/ }).first().click();
await p.getByRole("button", { name: "+ Folie" }).waitFor({ timeout: 20000 });
await p.waitForTimeout(1500);
for (const name of [/karten/i, /kennzahlen/i, /abschluss/i, /karten/i, /kennzahlen/i]) {
  await p.getByRole("button", { name: "+ Folie" }).click();
  const dlg = p.getByRole("dialog", { name: "Folie hinzufügen" });
  await dlg.waitFor(); await p.waitForTimeout(1200);
  await dlg.getByRole("button", { name }).first().click();
  await p.waitForTimeout(600);
}
let base = [];
async function order() {
  await p.waitForTimeout(2600);
  const ids = await p.evaluate(async () => { const me = window.storeFor("me"); const [d] = await me.list(); const x = await me.get(d.channel, d.id); return x.deck.slides.map((s) => s.id); });
  if (!base.length) base = ids;
  return ids.map((id) => (base.includes(id) ? "ABCDEFGH"[base.indexOf(id)] : "'")).join("");
}
async function expect(want, what) {
  const got = await order();
  if (got !== want) problems.push(`${what}: erwartet ${want}, ist ${got}`);
  else console.log(`ok  ${what}: ${got}`);
}
await expect("ABCDEF", "Ausgang");
// Folie 3 aktiv, dann ins Raster
const rail = p.getByRole("navigation", { name: "Folien" });
await rail.getByRole("button", { name: "Folie 3", exact: true }).click();
await p.getByRole("button", { name: "Rasteransicht" }).click();
const grid = p.locator(".uds-sl-sorter");
await grid.waitFor();
const thumb = (n) => grid.getByRole("button", { name: `Folie ${n}`, exact: true });
await p.waitForTimeout(1500);
if ((await grid.getByRole("button", { name: /^Folie \d+$/ }).count()) !== 6) problems.push("Raster zeigt nicht alle Folien");
if ((await thumb(3).getAttribute("aria-current")) !== "true") problems.push("aktive Folie im Raster nicht markiert");
if (await p.locator(".uds-sl-stage").count()) problems.push("Bühne sollte im Raster weg sein");
await p.screenshot({ path: `${O}grid-raster.png` });
// Ziehen: Folie 6 vor Folie 1 (links auf die Kachel)
await thumb(6).dragTo(thumb(1), { targetPosition: { x: 10, y: 60 } });
await expect("FABCDE", "Ziehen im Raster");
// Ziehen nach rechts: Folie 1 (F) hinter Folie 3 (B)
await thumb(1).dragTo(thumb(3), { targetPosition: { x: 200, y: 60 } });
await expect("ABFCDE", "Ziehen hinter eine Kachel");
// Menü an Folie 2: Duplizieren
const menu = (n) => p.getByRole("button", { name: `Aktionen für Folie ${n}` });
await menu(2).click();
await p.getByRole("menu").waitFor();
await p.screenshot({ path: `${O}grid-menue.png` });
const items = await p.getByRole("menuitem").allInnerTexts();
console.log("Menü:", items.join(" | "));
await p.getByRole("menuitem", { name: "Duplizieren" }).click();
await expect("AB'FCDE", "Menü Duplizieren");
// Menü an Folie 3 (die Kopie): Löschen
await menu(3).click();
await p.getByRole("menuitem", { name: "Löschen" }).click();
await expect("ABFCDE", "Menü Löschen");
// Menü an Folie 1: Nach vorne gibt es nicht, Nach hinten schon
await menu(1).click();
if (await p.getByRole("menuitem", { name: "Nach vorne" }).count()) problems.push("„Nach vorne“ bei Folie 1");
await p.getByRole("menuitem", { name: "Nach hinten" }).click();
await expect("BAFCDE", "Menü Nach hinten");
// Mehrfachauswahl + Menü löscht beide
await thumb(5).click();
await thumb(6).click({ modifiers: ["Shift"] });
await menu(6).click();
await p.getByRole("menuitem", { name: "2 Folien löschen" }).click();
await expect("BAFC", "Mehrfachauswahl löschen");
// ⌘Z mit Fokus im Raster
await thumb(1).click();
await p.keyboard.press("Meta+z");
await expect("BAFCDE", "⌘Z im Raster");
// Pfeil ↓ springt eine Zeile, Enter öffnet
await thumb(1).click();
const cols = await p.evaluate(() => getComputedStyle(document.querySelector(".uds-sl-sorter")).gridTemplateColumns.split(" ").length);
await p.keyboard.press("ArrowDown");
const want = Math.min(6, 1 + cols);
if ((await thumb(want).getAttribute("aria-current")) !== "true") problems.push(`↓ sollte auf Folie ${want} springen (${cols} Spalten)`);
await p.keyboard.press("Enter");
await p.locator(".uds-sl-stage").waitFor({ timeout: 3000 }).catch(() => problems.push("Enter öffnet die Folie nicht"));
if ((await rail.getByRole("button", { name: `Folie ${want}`, exact: true }).getAttribute("aria-current")) !== "true") problems.push("geöffnete Folie stimmt nicht");
// Doppelklick öffnet
await p.getByRole("button", { name: "Rasteransicht" }).click();
await thumb(2).dblclick();
await p.locator(".uds-sl-stage").waitFor({ timeout: 3000 }).catch(() => problems.push("Doppelklick öffnet nicht"));
// Leiste funktioniert weiter (gleiche Helfer)
await rail.getByRole("button", { name: "Folie 1", exact: true }).dragTo(rail.getByRole("button", { name: "Folie 3", exact: true }), { targetPosition: { x: 40, y: 70 } });
await expect("AFBCDE", "Ziehen in der Leiste");
await p.getByRole("button", { name: "Rasteransicht" }).click();
await p.waitForTimeout(1200);
await p.screenshot({ path: `${O}grid-fertig.png` });
await b.close();
console.log(problems.length ? "PROBLEME:\n" + problems.join("\n") : "grid: alles ok");
process.exit(problems.length ? 1 : 0);

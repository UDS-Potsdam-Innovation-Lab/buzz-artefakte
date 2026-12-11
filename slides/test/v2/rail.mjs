// Folienleiste: Mehrfachauswahl, ⌘D, Entf, ⌘Z/⇧⌘Z, Rückgängig-Knöpfe, Ziehen zum Umsortieren, ⌥-Pfeil (WebKit, Host-CSS + CSP).
// Prüft die Reihenfolge im gespeicherten Satz. Aufruf: PLAYWRIGHT=<playwright/index.mjs> OUT=<ordner> node test/v2/rail.mjs
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
p.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
await p.goto(`http://localhost:${process.env.PORT ?? "5412"}/index-host.html?mode=light`);
await p.waitForFunction(() => window.ready);
await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
await p.getByRole("button", { name: /FWU/ }).first().click();
await p.getByRole("button", { name: "+ Folie" }).waitFor({ timeout: 20000 });
await p.waitForTimeout(1500);
for (const name of [/karten/i, /kennzahlen/i, /abschluss/i]) {
  await p.getByRole("button", { name: "+ Folie" }).click();
  const dlg = p.getByRole("dialog", { name: "Folie hinzufügen" });
  await dlg.waitFor(); await p.waitForTimeout(1200);
  await dlg.getByRole("button", { name }).first().click();
  await p.waitForTimeout(600);
}
const rail = p.getByRole("navigation", { name: "Folien" });
const thumb = (n) => rail.getByRole("button", { name: `Folie ${n}`, exact: true });
const count = () => rail.getByRole("button", { name: /^Folie \d+$/ }).count();
// Gespeicherte Reihenfolge (nach Autosave) als Buchstaben A..D der Ausgangsfolien, Kopien mit '.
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
await expect("ABCD", "Ausgang");
// Folie bearbeiten aktiviert Presentons Oberfläche; danach muss ⌘Z in der Leiste trotzdem bei uns landen.
const canvas = p.locator(".uds-sl-stage canvas").last();
const box = await canvas.boundingBox();
await p.mouse.click(box.x + box.width * 0.5, box.y + box.height * 0.9);
await thumb(1).click();
await thumb(2).click({ modifiers: ["Shift"] });
await rail.getByRole("status").filter({ hasText: "2 Folien ausgewählt" }).waitFor({ timeout: 3000 }).catch(() => problems.push("Mehrfachauswahl nicht angezeigt"));
await p.screenshot({ path: `${O}rail-auswahl.png` });
await p.keyboard.press("Meta+d");
await expect("AB''CD", "⌘D dupliziert die Auswahl");
if ((await rail.getByRole("status").filter({ hasText: "2 Folien ausgewählt" }).count()) === 0) problems.push("Kopien nicht ausgewählt");
await p.keyboard.press("Delete");
await expect("ABCD", "Entf löscht die Auswahl");
await p.keyboard.press("Meta+z");
await expect("AB''CD", "⌘Z holt sie zurück");
await p.keyboard.press("Meta+Shift+z");
await expect("ABCD", "⇧⌘Z wiederholt");
// Ziehen: Folie 4 vor Folie 1
await thumb(4).click();
await thumb(4).dragTo(thumb(1), { targetPosition: { x: 40, y: 8 } });
await expect("DABC", "Ziehen sortiert um");
await p.getByRole("button", { name: /^Rückgängig/ }).click();
await expect("ABCD", "Knopf Rückgängig");
await p.getByRole("button", { name: /^Wiederholen/ }).click();
await expect("DABC", "Knopf Wiederholen");
await thumb(1).click();
await p.keyboard.press("Alt+ArrowDown");
await expect("ADBC", "⌥↓ verschiebt");
// Zwei nicht benachbarte Folien (⌘-Klick) ans Ende ziehen
await thumb(1).click();
await thumb(3).click({ modifiers: ["Meta"] });
await thumb(1).dragTo(thumb(4), { targetPosition: { x: 40, y: 70 } });
await expect("DCAB", "Mehrere ziehen");
if ((await count()) !== 4) problems.push("Folienzahl stimmt nicht");
// Rückgängig in der Notiz bleibt beim Textfeld (kein Satz-Rückgängig)
await p.getByLabel("Sprechernotizen").fill("abc");
await p.getByLabel("Sprechernotizen").press("Meta+z");
await expect("DCAB", "⌘Z im Textfeld ändert die Reihenfolge nicht");
await p.screenshot({ path: `${O}rail-fertig.png` });
await b.close();
console.log(problems.length ? "PROBLEME:\n" + problems.join("\n") : "rail: alles ok");
process.exit(problems.length ? 1 : 0);

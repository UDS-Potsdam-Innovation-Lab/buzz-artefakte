// UI-Durchlauf uds.sheets auf CollabHub: node run.mjs <chromium|webkit> [dark] [narrow]
import { chromium, webkit } from "@playwright/test";
const [eng = "chromium", ...flags] = process.argv.slice(2);
const dark = flags.includes("dark"), narrow = flags.includes("narrow");
const out = (process.env.SHOTS_DIR ?? "./shots") + `/${eng}_${dark ? "dunkel" : "hell"}${narrow ? "_schmal" : ""}_`;
const b = await (eng === "webkit" ? webkit : chromium).launch();
const p = await b.newPage({ viewport: narrow ? { width: 460, height: 900 } : { width: 1360, height: 860 } });
const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
const R = {};
const TITLE = `Budget ${eng}${dark ? " dunkel" : ""}${narrow ? " schmal" : ""}`;
await p.goto(`http://localhost:5194/?${dark ? "dark=1" : ""}`);
// 1. Erstes Mal: verbinden (bei einem frischen Shim), sonst direkt die Liste
await p.getByText(/Mit CollabHub verbinden|Noch keine Tabellen|Budget /).first().waitFor({ timeout: 30000 });
if (await p.getByText("Mit CollabHub verbinden").isVisible()) {
  await p.screenshot({ path: out + "1-verbinden.png" });
  await p.getByRole("link", { name: /Im Browser verbinden/ }).click();
  const link = await p.evaluate(() => window.__opened.at(-1));
  R.link = /\/nostr\/verbinden\?r=/.test(link);
  R.confirm = await p.evaluate((l) => window.__shim("/confirm", { link: l }), link);
  await p.getByRole("button", { name: "Ich habe verbunden" }).click();
}
await p.getByText(/Noch keine Tabellen|Budget /).first().waitFor({ timeout: 20000 });
await p.screenshot({ path: out + "2-leer.png" });
// 2. Anlegen
await p.getByRole("button", { name: "Neue Tabelle" }).first().click();
await p.getByRole("listbox", { name: "Kanäle" }).getByRole("option", { name: /infra/ }).first().click();
await p.getByLabel("Titel").fill(TITLE);
await p.getByRole("button", { name: "Anlegen" }).click();
await p.locator('td[data-k="A2"]').waitFor({ timeout: 30000 });
await p.getByText("Live", { exact: true }).waitFor({ timeout: 15000 });
R.storedIn = await p.getByText("Gespeichert in CollabHub").isVisible();
// Projekt des Kanals: verbinden (frischer Shim) oder anzeigen
await p.getByText(/Kein Projekt\.|Projekt „/).first().waitFor({ timeout: 10000 });
if (await p.getByText("Kein Projekt.").isVisible()) {
  await p.getByRole("button", { name: "Kanal als Projekt verbinden" }).click();
  await p.getByLabel("Projektname").fill("Klima");
  await p.getByRole("button", { name: "Verbinden", exact: true }).click();
}
R.project = await p.getByText(/Projekt „Klima“ · \d+ Assets?/).waitFor({ timeout: 10000 }).then(() => true, () => false);
R.projectLink = await p.getByRole("link", { name: /Projekt öffnen/ }).getAttribute("href").catch(() => null);
await p.screenshot({ path: out + "2b-projekt.png" });
// 3. Tippen mit Formel
await p.locator('td[data-k="A2"]').click();
for (const v of ["Miete", "Strom", "Summe"]) { await p.keyboard.type(v); await p.keyboard.press("Enter"); }
await p.locator('td[data-k="B2"]').click();
for (const v of ["900", "120", "=SUMME(B2:B3)"]) { await p.keyboard.type(v); await p.keyboard.press("Enter"); }
await p.waitForTimeout(500);
R.sum = await p.locator('td[data-k="B4"]').textContent();
// Formelleiste: beim Tippen nicht überschrieben (Schatten-DOM-Fokus)
await p.locator('td[data-k="C2"]').click();
await p.locator("#fx").click(); await p.keyboard.type("=B2*2"); await p.waitForTimeout(300);
R.fxKeeps = await p.locator("#fx").inputValue();
await p.keyboard.press("Enter"); await p.waitForTimeout(300);
R.c2 = await p.locator('td[data-k="C2"]').textContent();
await p.screenshot({ path: out + "3-tabelle.png" });
// 4. Agent schreibt per MCP -> erscheint live
const id = await p.evaluate(async () => {
  const r = await window.__shim("/request", { url: (await window.__shim("/info", {})).base + "/api/nostr/challenge" }); return r.status;
});
const docs = await p.evaluate(async () => { const T = window.__tools; return T; });
const docId = await p.evaluate(() => document.querySelector("[data-doc]")?.dataset.doc);
const listed = await p.evaluate(async () => window.__shim("/agent", { name: "list", args: {} }));
const m = /([a-f0-9]{16,})/.exec(listed.text || "");
R.agent = await p.evaluate((did) => window.__shim("/agent", { name: "sheet_set", args: { id: did, cells: { D2: "vom Agenten" } } }), m?.[1]);
await p.locator('td[data-k="D2"]', { hasText: "vom Agenten" }).waitFor({ timeout: 10000 }).then(() => R.live = true, () => R.live = false);
await p.screenshot({ path: out + "4-agent-live.png" });
// 5. Kontextmenü (Rechtsklick) und Menüpunkt: im Schatten-DOM darf es nicht sofort zugehen
await p.locator('td[data-k="A3"]').click({ button: "right" });
await p.waitForTimeout(200);
const menuItem = p.getByRole("button", { name: "Zeile oberhalb einfügen" });
R.menuOpen = await menuItem.isVisible().catch(() => false);
if (R.menuOpen) { await menuItem.click(); await p.waitForTimeout(400); R.afterInsert = await p.locator('td[data-k="A4"]').textContent(); }
await p.screenshot({ path: out + "5-menue.png" });
// 5b. Auswahl-Spalte: festlegen, aus der Liste wählen, Agent darf nur diese Werte setzen
await p.locator('td[data-k="F2"]').click();
await p.getByRole("button", { name: "+ Auswahl", exact: true }).click();
const form = p.getByRole("dialog", { name: /^Auswahl in Spalte F/ });
for (const [i, v] of ["Offen", "Erledigt"].entries()) await form.getByLabel(`Wert ${i + 1}`, { exact: true }).fill(v);
await p.screenshot({ path: out + "5b-auswahl-fenster.png" });
await form.getByRole("button", { name: "Speichern" }).click();
await p.locator('td[data-k="F2"]').click(); await p.keyboard.press("Space");
await p.getByRole("option", { name: "Offen" }).waitFor({ timeout: 5000 });
await p.screenshot({ path: out + "5c-auswahl-liste.png" });
// Markierte Zelle bleibt im Bild (WebKit verlor beim Neuzeichnen die Scrollposition)
R.cellInView = await p.locator('td[data-k="F2"]').evaluate((td) => { const a = td.getBoundingClientRect(), w = td.closest("#gridwrap").getBoundingClientRect(); return a.left >= w.left && a.right <= w.right + 1; });
await p.getByRole("option", { name: "Offen" }).click();
R.select = await p.locator('td[data-k="F2"] .db-chip').textContent({ timeout: 5000 }).catch(() => null);
await p.locator('td[data-k="F3"]').click(); await p.keyboard.type("erl"); await p.keyboard.press("Enter");
R.selectTyped = await p.locator('td[data-k="F3"] .db-chip').textContent({ timeout: 5000 }).catch(() => null);
R.selectAgent = (await p.evaluate((did) => window.__shim("/agent", { name: "sheet_set", args: { id: did, cells: { F4: "Quatsch" } } }), m?.[1])).isError;
// 5d. Bedingte Formatierung: Regel anlegen, Entwurf sofort sichtbar, Farbe kommt im Schatten-DOM an
await p.locator('td[data-k="B3"]').click();
await p.getByRole("button", { name: "Bedingte Formatierung", exact: true }).click();
const fmt = p.locator("#fmtpanel");
await fmt.getByLabel("Bedingung").selectOption("gt");
await fmt.getByLabel("Vergleichswert").pressSequentially("500");
R.fmtTyped = await fmt.getByLabel("Vergleichswert").inputValue();
await p.screenshot({ path: out + "5d-bedingt.png" });
await fmt.getByRole("button", { name: "Speichern" }).click();
R.fmtList = await fmt.getByRole("listitem").count();
R.fmtColor = await p.locator('td[data-cf="7"]').first().evaluate((td) => getComputedStyle(td).backgroundImage, null, { timeout: 5000 }).catch(() => null);
await p.screenshot({ path: out + "5e-bedingt-liste.png" });
await fmt.getByRole("button", { name: "Bedingte Formatierung schließen" }).click();
// 6. Lösen (eigenes Fenster) und Vollbild
await p.getByRole("link", { name: /Lösen/ }).click();
R.detach = await p.evaluate(() => window.__opened.at(-1));
const fsBtn = p.getByRole("button", { name: /Vollbild/ }).first();
if (await fsBtn.isVisible().catch(() => false)) { await fsBtn.click(); await p.waitForTimeout(400); await p.screenshot({ path: out + "6-vollbild.png" }); R.fullscreenExit = await p.getByRole("button", { name: /Vollbild beenden/ }).click().then(() => true, () => false); await p.waitForTimeout(300); }
// 7. Zurück zur Liste
R.back = await p.getByRole("button", { name: /Zurück zu Tabellen/ }).click({ timeout: 5000 }).then(() => true, () => false);
await p.waitForTimeout(1500);
await p.getByRole("button", { name: TITLE, exact: true }).first().waitFor({ timeout: 10000 }).then(() => R.listed = true, () => R.listed = false);
await p.screenshot({ path: out + "7-liste.png" });
console.log(JSON.stringify({ R, errs: errs.slice(0, 8) }, null, 1));
await b.close();

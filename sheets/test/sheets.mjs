import { chromium } from "@playwright/test";
const out = process.env.HOME + "/.buzz/.scratch/wbshots/s";
const dark = process.argv[2] === "dark";
const s = dark ? "d" : "l";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 800 } });
const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
await p.goto("http://localhost:5199/?plugin=sheets" + (dark ? "&dark=1" : ""));
await p.getByText("Noch nichts angelegt.").waitFor({ timeout: 30000 });
await p.screenshot({ path: out + s + "1-leer.png" });
await p.getByRole("button", { name: /Kanal wählen/ }).click();
await p.getByRole("menuitem", { name: "#infra" }).click();
await p.getByLabel("Titel").fill("Budget 2027");
await p.getByRole("button", { name: "Anlegen" }).click();
await p.locator(".jss_worksheet").first().waitFor({ timeout: 30000 });
await p.waitForTimeout(800);
// Werte und Formel eintippen
const cell = (x, y) => p.locator(`.jss_worksheet td[data-x="${x}"][data-y="${y}"]`).first();
const type = async (x, y, v) => { await cell(x, y).click(); await p.keyboard.type(v); await p.keyboard.press("Enter"); };
await type(0, 0, "Posten"); await type(1, 0, "Betrag");
await type(0, 1, "Miete"); await type(1, 1, "900");
await type(0, 2, "Strom"); await type(1, 2, "120");
await type(0, 3, "Summe"); await type(1, 3, "=SUM(B2:B3)");
await cell(0, 0).click(); await p.keyboard.down("Shift"); await cell(1, 0).click(); await p.keyboard.up("Shift");
await p.getByRole("button", { name: "Fett" }).click();
await p.waitForTimeout(2500);
const sum = await cell(1, 3).textContent();
const status1 = await p.getByText(/Gespeichert|Speichert|Ungespeichert|Fehler/).first().textContent();
await p.screenshot({ path: out + s + "2-tabelle.png" });
// Rechtsklick-Menü
await cell(1, 2).click({ button: "right" });
await p.waitForTimeout(300);
await p.screenshot({ path: out + s + "3-menue.png" });
await p.keyboard.press("Escape"); await p.mouse.click(1100, 700);
// Blatt hinzufügen und umbenennen
await p.getByRole("button", { name: "+ Blatt" }).click();
await p.getByRole("button", { name: "Blatt umbenennen" }).click();
await p.getByLabel("Name des Blatts").fill("Planung");
await p.getByRole("button", { name: "Umbenennen", exact: true }).click();
await p.waitForTimeout(2500);
await p.screenshot({ path: out + s + "4-blatt.png" });
// Vollbild
await p.getByRole("button", { name: "Vollbild", exact: true }).click();
await p.waitForTimeout(800);
await p.screenshot({ path: out + s + "5-vollbild.png" });
await p.getByRole("button", { name: "Vollbild beenden" }).click();
// Agent-Werkzeug ändert eine Zelle, Seite übernimmt es
const id = await p.evaluate(() => window.__events.filter((e) => e.kind === 45010).at(-1).tags.find((t) => t[0] === "d")[1]);
const tool = await p.evaluate(async (id) => window.__tools.sheet_set_cells.call({}, { channel: "11111111-1111-4111-8111-111111111111" }, { id, cells: { B2: "950" }, sheet: "Tabelle1" }), id);
await p.locator(".jtabs-headers > div").first().click();
await p.waitForTimeout(6500);
const sumAfter = await cell(1, 3).textContent();
const got = await p.evaluate(async (id) => window.__tools.sheet_get.call({}, { channel: "11111111-1111-4111-8111-111111111111" }, { id }), id);
await p.screenshot({ path: out + s + "6-agent.png" });
// zurück und wieder öffnen
await p.getByRole("button", { name: /Zurück/ }).click();
await p.getByText("Budget 2027").click();
await p.locator(".jss_worksheet").first().waitFor(); await p.waitForTimeout(800);
const reopened = { a1: await cell(0, 0).textContent(), sum: await cell(1, 3).textContent(), tabs: await p.locator(".jtabs-headers > div").allTextContents(), bold: await cell(0, 0).evaluate((e) => getComputedStyle(e).fontWeight) };
await p.screenshot({ path: out + s + "7-wieder.png" });
console.log(JSON.stringify({ sum, status1, tool, sumAfter, got: JSON.parse(got).sheets, reopened, errors: errs.slice(0, 10) }));
await b.close();

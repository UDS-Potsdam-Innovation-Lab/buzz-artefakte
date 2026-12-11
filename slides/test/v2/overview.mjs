// Übersicht: „…“-Menü pro Foliensatz (Umbenennen, Duplizieren, Präsentieren, Papierkorb, Wiederherstellen) in WebKit mit Host-CSS + CSP.
// Aufruf: PLAYWRIGHT=<playwright/index.mjs> OUT=<ordner> [PORT=5412] node test/v2/overview.mjs
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const PORT = process.env.PORT ?? "5412";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
const check = (ok, what) => { if (ok) console.log(`ok  ${what}`); else problems.push(what); };
const p = await b.newPage({ viewport: { width: 1280, height: 820 }, deviceScaleFactor: 2 });
p.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
await p.goto(`http://localhost:${PORT}/index-host.html?mode=${process.env.MODE ?? "light"}&menu=1`);
await p.waitForFunction(() => window.ready);
await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
await p.getByRole("button", { name: /FWU/ }).first().click();
await p.getByRole("button", { name: "+ Folie" }).waitFor({ timeout: 20000 });
await p.waitForTimeout(1500);
await p.getByRole("button", { name: "Alle Foliensätze" }).first().click();
const decks = p.getByRole("list", { name: "Foliensätze" });
const tile = (name) => decks.locator("li.uds-sl-deck", { has: p.getByRole("button", { name, exact: true }) });
await tile("Neuer Foliensatz").first().waitFor();
await p.waitForTimeout(800);
const menu = async (title, item) => {
  const li = tile(title).first();
  await li.hover();
  await li.getByRole("button", { name: `Aktionen für ${title}` }).click();
  await p.getByRole("menuitem", { name: item, exact: true }).click();
};
// Menü sichtbar beim Überfahren
await tile("Neuer Foliensatz").first().hover();
await tile("Neuer Foliensatz").first().getByRole("button", { name: /Aktionen für/ }).click();
await p.screenshot({ path: O + "overview-menu.png" });
const items = await p.getByRole("menuitem").allInnerTexts();
check(items.join("|") === "Öffnen|Präsentieren|Umbenennen|Duplizieren|Teilen|Link kopieren|Als PowerPoint herunterladen|Als PDF herunterladen|In den Papierkorb", `Menüeinträge: ${items.join("|")}`);
await p.keyboard.press("Escape"); await p.mouse.click(5, 5);
// Umbenennen
await menu("Neuer Foliensatz", "Umbenennen");
const dlg = p.getByRole("dialog", { name: "Foliensatz umbenennen" });
await dlg.getByRole("textbox", { name: "Titel" }).fill("Elternabend 2027");
await p.screenshot({ path: O + "overview-rename.png" });
await dlg.getByRole("textbox", { name: "Titel" }).press("Enter");
await tile("Elternabend 2027").first().waitFor({ timeout: 5000 }).then(() => check(true, "umbenannt"), () => check(false, "umbenannt"));
// Duplizieren
await menu("Elternabend 2027", "Duplizieren");
await tile("Kopie von Elternabend 2027").first().waitFor({ timeout: 8000 }).then(() => check(true, "dupliziert"), () => check(false, "dupliziert"));
const same = await p.evaluate(async () => {
  const me = window.storeFor("me"); const l = await me.list();
  const [c, o] = ["Kopie von Elternabend 2027", "Elternabend 2027"].map((t) => l.find((d) => d.title === t));
  if (!c || !o || c.id === o.id || c.channel === o.channel) return "eigener Speicher fehlt";
  const [a, b] = await Promise.all([me.get(c.channel, c.id), me.get(o.channel, o.id)]);
  return JSON.stringify(a.deck) === JSON.stringify(b.deck) ? "gleich" : "anders";
});
check(same === "gleich", `Kopie: eigener Speicher, gleicher Inhalt (${same})`);
// Präsentieren
await menu("Elternabend 2027", "Präsentieren");
await p.waitForTimeout(1200);
await p.screenshot({ path: O + "overview-show.png" });
const show = p.getByRole("dialog", { name: "Präsentation" });
check(await show.isVisible(), "Präsentation läuft");
// Erstes Esc beendet den Vollbildmodus (wie im Editor), zweites die Präsentation.
await p.keyboard.press("Escape");
await p.keyboard.press("Escape");
await p.waitForTimeout(500);
check(!(await show.count()) && await decks.isVisible(), "Präsentation geschlossen, Übersicht wieder da");
// Papierkorb + Wiederherstellen
await menu("Kopie von Elternabend 2027", "In den Papierkorb");
await p.getByRole("dialog").getByRole("button", { name: "In den Papierkorb" }).click();
await p.waitForTimeout(1500);
check(!(await tile("Kopie von Elternabend 2027").count()), "Kopie im Papierkorb");
await p.getByRole("button", { name: "Foliensätze filtern" }).click();
await p.getByRole("menuitem", { name: "Papierkorb anzeigen" }).click();
const trashList = p.getByRole("list", { name: "Papierkorb" });
await trashList.waitFor();
await p.waitForTimeout(800);
const li = trashList.locator("li").first();
await li.hover();
await li.getByRole("button", { name: /Aktionen für/ }).click();
const titems = await p.getByRole("menuitem").allInnerTexts();
check(titems.join("|") === "Wiederherstellen", `Papierkorb-Menü: ${titems.join("|")}`);
await p.getByRole("menuitem", { name: "Wiederherstellen" }).click();
await p.waitForTimeout(1500);
check(!(await trashList.locator("li").count()) || (await p.getByText("Papierkorb ist leer").isVisible()), "wiederhergestellt");
console.log(problems.length ? "PROBLEME:\n" + problems.join("\n") : "alles ok");
await b.close();
process.exit(problems.length ? 1 : 0);

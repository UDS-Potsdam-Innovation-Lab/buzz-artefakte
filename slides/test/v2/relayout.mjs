// Layout wechseln mit Inhalt (WebKit, Host-CSS + CSP): Karten-Folie mit eigenem Titel und Punkten → „inhalt“.
// Prüft Vorschau-Dialog, gespeichertes Layout, übernommenen Inhalt, Hinweis und ⌘Z.
// Aufruf: PLAYWRIGHT=<playwright/index.mjs> OUT=<ordner> node test/v2/relayout.mjs
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); else console.log("ok ", what); };
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
p.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
await p.goto("http://localhost:5412/index-host.html?mode=light");
await p.waitForFunction(() => window.ready);
await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
await p.getByRole("button", { name: /FWU/ }).first().click();
await p.getByRole("button", { name: "+ Folie" }).waitFor({ timeout: 20000 });
await p.waitForTimeout(1200);
await p.getByRole("button", { name: "+ Folie" }).click();
const add = p.getByRole("dialog", { name: "Folie hinzufügen" });
await add.waitFor(); await p.waitForTimeout(1200);
await add.getByRole("button", { name: /karten/i }).first().click();
await p.waitForTimeout(3000);
// Inhalt der Karten-Folie ändern wie ein Agent (Titel + Punkte der ersten Karte).
await p.evaluate(async () => {
  const me = window.storeFor("me"); const [d] = await me.list();
  const cur = await me.get(d.channel, d.id);
  const deck = structuredClone(cur.deck);
  const walk = (v) => { if (Array.isArray(v)) return v.forEach(walk); if (!v || typeof v !== "object") return;
    if (v.name === "titel" && v.runs) v.runs[0].text = "Pilotphase 26/27";
    if (/karte1_punkte|karte_1_punkte/.test(v.name ?? "") && v.items) v.items = [[{ ...v.items[0][0], text: "12 Schulen" }], [{ ...v.items[0][0], text: "300 Lehrkräfte" }]];
    Object.values(v).forEach(walk); };
  walk(deck.slides[1].ui);
  await me.save(cur, deck, undefined, "Pilot");
});
await p.waitForTimeout(2000);
await p.getByRole("button", { name: "Folie 2", exact: true }).click();
await p.getByRole("button", { name: "Layout wechseln" }).click();
const dlg = p.getByRole("dialog", { name: "Layout wechseln" });
await dlg.waitFor(); await p.waitForTimeout(2500);
check(await dlg.getByRole("button", { name: /karten \(aktuell\)/i }).count() === 1, "aktuelles Layout markiert");
await p.screenshot({ path: `${O}relayout-dialog.png` });
await dlg.getByRole("button", { name: /^inhalt$/i }).first().click();
await p.getByRole("status").filter({ hasText: "Layout gewechselt" }).waitFor({ timeout: 5000 }).then(() => check(true, "Hinweis erscheint"), () => check(false, "Hinweis erscheint"));
await p.waitForTimeout(2800);
const saved = await p.evaluate(async () => { const me = window.storeFor("me"); const [d] = await me.list(); const x = await me.get(d.channel, d.id); return { layout: x.deck.slides[1].layout, json: JSON.stringify(x.deck.slides[1].ui) }; });
check(saved.layout === "inhalt", "Layout gespeichert: " + saved.layout);
check(saved.json.includes("Pilotphase 26/27"), "Titel übernommen");
check(saved.json.includes("12 Schulen") && saved.json.includes("300 Lehrkräfte"), "Punkte übernommen");
await p.screenshot({ path: `${O}relayout-fertig.png` });
await p.getByRole("button", { name: "Folie 2", exact: true }).click();
await p.keyboard.press("Meta+z");
await p.waitForTimeout(2800);
const back = await p.evaluate(async () => { const me = window.storeFor("me"); const [d] = await me.list(); const x = await me.get(d.channel, d.id); return x.deck.slides[1].layout; });
check(back === "karten", "⌘Z stellt das alte Layout her: " + back);

// „Mit KI umstellen“: Agent im Chat-Kanal bekommt den Auftrag mit dem bisherigen Inhalt.
{
  const q = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  q.on("pageerror", (e) => problems.push(`ki pageerror: ${e.message}`));
  await q.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
  await q.goto("http://localhost:5412/index-host.html?mode=dark&chat=agent");
  await q.waitForFunction(() => window.ready);
  await q.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
  await q.getByRole("button", { name: /FWU/ }).first().click();
  await q.getByRole("button", { name: "+ Folie" }).waitFor({ timeout: 20000 });
  await q.waitForTimeout(1500);
  await q.getByRole("button", { name: "Folie 1", exact: true }).click();
  await q.getByRole("button", { name: "Layout wechseln" }).click();
  const dk = q.getByRole("dialog", { name: "Layout wechseln" });
  await dk.waitFor(); await q.waitForTimeout(2000);
  const box = dk.getByRole("checkbox", { name: /Mit KI umstellen/ });
  check(await box.count() === 1 && !(await box.isDisabled()), "KI-Option da");
  await box.check();
  await q.screenshot({ path: `${O}relayout-ki-dialog.png` });
  await dk.getByRole("button", { name: /^karten$/i }).first().click();
  await q.getByRole("status").filter({ hasText: "Auftrag an Fizz" }).waitFor({ timeout: 8000 }).then(() => check(true, "KI-Bestätigung"), () => check(false, "KI-Bestätigung"));
  const sent = await q.evaluate(() => window.sent);
  check(sent.length === 1 && sent[0].mentions?.[0] === "c".repeat(64), "Auftrag an Agent gesendet");
  check(/Layout „karten“/.test(sent[0]?.text ?? "") && /```json/.test(sent[0]?.text ?? "") && /index: 0/.test(sent[0]?.text ?? ""), "Auftrag nennt Layout, Folie und bisherigen Inhalt");
  const now = await q.evaluate(async () => { const me = window.storeFor("me"); const [d] = await me.list(); const x = await me.get(d.channel, d.id); return { layout: x.deck.slides[0].layout, notes: x.deck.slides[0].notes ?? "" }; });
  check(now.layout === "karten", "Layout sofort gewechselt: " + now.layout);
  check(!now.notes.includes("nicht untergebracht"), "mit KI keine Notiz-Reste");
  await q.screenshot({ path: `${O}relayout-ki-fertig.png` });
  console.log(sent[0]?.text);
}
await b.close();
console.log(problems.length ? "PROBLEME:\n" + problems.join("\n") : "relayout: alles ok");
process.exit(problems.length ? 1 : 0);

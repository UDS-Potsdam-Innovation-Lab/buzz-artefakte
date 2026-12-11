// Klickablauf v2 gegen nachgebautes Relay. Aufruf: PLAYWRIGHT=<pfad zu playwright/index.mjs> OUT=<ordner> node test/v2/flow.mjs (Server in test/v2, Port 5412)
const { chromium } = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
p.on("pageerror", (e) => errs.push("pageerror: " + e.message));
p.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text()); });
const step = async (name, fn) => { try { await fn(); console.log("ok  ", name); } catch (e) { console.log("FAIL", name, e.message.split("\n")[0]); } };
const saved = () => p.locator(".uds-sl-byline [role=status]").filter({ hasText: /^Gespeichert/ }).waitFor({ timeout: 8000 });
await p.goto("http://localhost:5412/index.html");
await p.waitForFunction(() => window.ready);
await step("Übersicht leer mit +-Kachel", () => p.getByRole("button", { name: "Neuer Foliensatz" }).waitFor({ timeout: 5000 }));
await step("Vorlagen-Dialog", async () => { await p.getByRole("button", { name: "Neuer Foliensatz" }).click(); await p.getByText("Allgemein").waitFor({ timeout: 15000 }); await p.waitForTimeout(2500); await p.screenshot({ path: O + "v3-vorlagen.png" }); });
await step("Anlegen", async () => { await p.getByRole("button", { name: /Allgemein/ }).click(); await p.getByRole("navigation", { name: "Folien" }).waitFor({ timeout: 15000 }); await p.waitForTimeout(2000); });
await step("Folie hinzufügen", async () => { await p.getByRole("button", { name: "+ Folie" }).click(); await p.getByRole("dialog", { name: "Folie hinzufügen" }).waitFor(); await p.waitForTimeout(2000); await p.getByRole("button", { name: "title metrics description" }).click(); await p.waitForTimeout(1000); });
await step("Notizen + Speichern + Byline", async () => { await p.getByLabel("Sprechernotizen").fill("Hier erzähle ich etwas."); await p.getByText("Ungespeicherte Änderungen").waitFor({ timeout: 3000 }); await saved(); await p.screenshot({ path: O + "v3-editor.png" }); });
await step("Live: Bob ändert, ich sehe es", async () => {
  await p.evaluate(async () => {
    const me = window.storeFor("me"), bob = window.storeFor("bob");
    const [d] = await me.list(); await me.share(d, "d".repeat(64), "edit");
    const cur = await bob.get(d.channel, d.id); const deck = structuredClone(cur.deck); deck.slides[0].notes = "Notiz von Bob"; await bob.save(cur, deck, undefined, "Von Bob umbenannt");
  });
  await p.getByText("hat den Foliensatz geändert").waitFor({ timeout: 5000 });
  const t = await p.getByLabel("Titel").inputValue(); if (t !== "Von Bob umbenannt") throw new Error("Titel " + t);
  await p.waitForTimeout(800); await p.screenshot({ path: O + "v3-live.png" });
});
await step("Live während eigener Eingabe: zusammenführen", async () => {
  await p.getByRole("button", { name: "Folie 2" }).click();
  await p.getByLabel("Sprechernotizen").fill("Meine Notiz auf Folie 2");
  await p.evaluate(async () => { const bob = window.storeFor("bob"); const [d] = await bob.list(); const cur = await bob.get(d.channel, d.id); const deck = structuredClone(cur.deck); deck.slides[0].notes = "Bob zum Zweiten"; await bob.save(cur, deck); });
  await p.getByText(/zusammengeführt|^Gespeichert/).first().waitFor({ timeout: 8000 }); await p.waitForTimeout(1500);
  const r = await p.evaluate(async () => { const me = window.storeFor("me"); const [d] = await me.list(); const x = await me.get(d.channel, d.id); return x.deck.slides.map((s) => s.notes ?? ""); });
  if (r[0] !== "Bob zum Zweiten" || r[1] !== "Meine Notiz auf Folie 2") throw new Error(JSON.stringify(r));
});
await step("Teilen-Dialog (Ersatz ohne Host)", async () => { await p.getByRole("button", { name: "Foliensatz teilen" }).click(); await p.getByRole("dialog", { name: "Foliensatz teilen" }).waitFor(); await p.waitForTimeout(500); await p.screenshot({ path: O + "v3-teilen.png" }); await p.getByRole("button", { name: "Schließen" }).click(); });
await step("Verlauf", async () => { await p.getByRole("button", { name: "Verlauf" }).click(); await p.getByRole("dialog", { name: "Verlauf" }).waitFor(); await p.waitForTimeout(500); await p.screenshot({ path: O + "v3-verlauf.png" }); await p.getByRole("button", { name: "Schließen" }).click(); });
await step("Rolle live: Bob setzt mich nicht, ich setze Bob auf lesen", async () => { await p.evaluate(async () => { const me = window.storeFor("me"); const [d] = await me.list(); await me.share(d, "d".repeat(64), "read"); }); });
await step("Bob sieht Liste + nur lesen", async () => {
  await p.evaluate(() => { window.setViewer("bob"); window.openDeck(null); });
  await p.locator(".uds-sl-tile").first().waitFor({ timeout: 8000 }); await p.waitForTimeout(1500); await p.screenshot({ path: O + "v3-liste.png" });
  await p.locator(".uds-sl-tile").first().click(); await p.getByText("Nur lesen", { exact: true }).waitFor({ timeout: 8000 });
});
await step("Papierkorb-Dialog (Ich)", async () => {
  await p.evaluate(() => { window.setViewer("me"); window.openDeck(null); }); await p.waitForTimeout(300);
  await p.locator(".uds-sl-tile").first().click(); await p.getByRole("button", { name: "In den Papierkorb" }).click();
  await p.getByRole("dialog", { name: "Foliensatz in den Papierkorb legen?" }).waitFor(); await p.getByRole("dialog", { name: /Papierkorb legen/ }).getByRole("button", { name: "In den Papierkorb" }).click();
  await p.getByRole("button", { name: "Neuer Foliensatz" }).waitFor({ timeout: 5000 });
  await p.getByRole("button", { name: "Papierkorb anzeigen" }).click(); await p.locator(".uds-sl-tile").first().waitFor({ timeout: 5000 }); await p.screenshot({ path: O + "v3-papierkorb.png" });
});
console.log(errs.filter((e) => !/Failed to load resource|Content Security/.test(e)).slice(0, 10).join("\n") || "keine Fehler");
await b.close();

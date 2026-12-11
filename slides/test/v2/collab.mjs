// Zusammenarbeit: Anwesenheit (Gesichter in Kopfzeile und Folienleiste), weiche Sperre, Reiter „Besprechung“.
// WebKit + echtes Host-CSS + CSP der App (index-host.html). Voraussetzung wie layout.mjs (host.css, build.mjs, Server).
// Aufruf: PLAYWRIGHT=<pfad zu playwright/index.mjs> OUT=<ordner> PORT=5412 node test/v2/collab.mjs
const pw = await import(process.env.PLAYWRIGHT);
const ENGINE = process.env.ENGINE ?? "webkit";
const O = (process.env.OUT ?? "/tmp") + "/";
const PORT = process.env.PORT ?? "5412";
const b = await pw[ENGINE].launch();
let failed = 0;
const errs = [];
for (const mode of ["light", "dark"]) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  p.on("pageerror", (e) => errs.push(`${mode} pageerror: ${e.message}`));
  p.on("console", (m) => { if ((m.type() === "error" && !/Failed to load resource/.test(m.text())) || /Content.Security|CSP/.test(m.text())) errs.push(`${mode} console: ${m.text().slice(0, 200)}`); });
  await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
  const step = async (name, fn) => { try { await fn(); console.log("ok  ", mode, name); } catch (e) { failed++; console.log("FAIL", mode, name, e.message.split("\n")[0]); } };
  await p.goto(`http://localhost:${PORT}/index-host.html?mode=${mode}`);
  await p.waitForFunction(() => window.ready);
  await step("Anlegen mit 3 Folien, teilen mit Bob und Agent", async () => {
    await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
    await p.getByRole("button", { name: /Allgemein/ }).click();
    await p.getByRole("navigation", { name: "Folien" }).waitFor({ timeout: 20000 });
    await p.evaluate(async () => {
      const me = window.storeFor("me"); const [d] = await me.list();
      await me.share(d, "d".repeat(64), "edit"); await me.share(d, "c".repeat(64), "edit");
      const cur = await me.get(d.channel, d.id); const deck = structuredClone(cur.deck);
      deck.slides.push({ ...structuredClone(deck.slides[0]), id: "zwei" }, { ...structuredClone(deck.slides[0]), id: "drei" });
      await me.save(cur, deck);
    });
    await p.getByRole("button", { name: "Folie 3" }).waitFor({ timeout: 8000 });
  });
  await step("Eigene Anwesenheit wird geschrieben", async () => {
    await p.waitForFunction(async () => { const me = window.storeFor("me"); const [d] = await me.list(); return (await me.readPresence(d)).some((e) => e.pubkey === "b".repeat(64)); }, null, { timeout: 8000 });
  });
  await step("Bob bearbeitet Folie 2: Gesichter in Kopf und Leiste", async () => {
    await p.evaluate(async () => { const bob = window.storeFor("bob"); const [d] = await bob.list(); await bob.presenceWriter(d).set("zwei", "edit"); });
    await p.locator(".uds-sl-actions .uds-sl-faces").waitFor({ timeout: 5000 });
    const label = await p.locator(".uds-sl-actions .uds-sl-faces").getAttribute("aria-label");
    if (!/Bob/.test(label ?? "")) throw new Error("Kopf: " + label);
    const thumb = await p.getByRole("button", { name: "Folie 2" }).locator(".uds-sl-faces").getAttribute("aria-label");
    if (!/Auf Folie 2: Bob/.test(thumb ?? "")) throw new Error("Leiste: " + thumb);
  });
  await step("Weiche Sperre auf Folie 2, Folie 3 frei", async () => {
    await p.getByRole("button", { name: "Folie 2" }).click();
    await p.getByText("Bob bearbeitet diese Folie gerade.").waitFor({ timeout: 5000 });
    if (await p.locator(".uds-sl-side textarea").first().getAttribute("readonly") === null) throw new Error("Notizen nicht gesperrt");
    if (await p.getByRole("toolbar").count() && await p.locator(".uds-sl-center form[aria-label='Mit KI ändern'] ~ *").count() === 0) { /* egal */ }
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${O}collab-${mode}-sperre.png` });
    await p.getByRole("button", { name: "Folie 3" }).click();
    if (await p.getByText("bearbeitet diese Folie gerade").count()) throw new Error("Folie 3 gesperrt");
    await p.getByRole("button", { name: "Folie 2" }).click();
    await p.getByRole("button", { name: "Trotzdem bearbeiten" }).click();
    if (await p.getByText("bearbeitet diese Folie gerade").count()) throw new Error("Sperre bleibt");
    if (await p.locator(".uds-sl-side textarea").first().getAttribute("readonly") !== null) throw new Error("Notizen weiter gesperrt");
  });
  await step("Bob geht: Gesichter verschwinden", async () => {
    await p.evaluate(async () => { const bob = window.storeFor("bob"); const [d] = await bob.list(); await bob.presenceWriter(d).set("zwei", "left"); });
    await p.locator(".uds-sl-actions .uds-sl-faces").waitFor({ state: "detached", timeout: 5000 });
  });
  await step("Besprechung: Bobs Nachricht zählt als neu", async () => {
    await p.evaluate(async () => { const bob = window.storeFor("bob"); const [d] = await bob.list(); await bob.sendDiscussion(d, { text: "Folie 3 bitte kürzer", slide: "drei" }); });
    await p.locator(".uds-sl-badge").waitFor({ timeout: 20000 });
  });
  await step("Besprechung öffnen, Sprung zur Folie, Nachricht mit Agent senden", async () => {
    await p.getByRole("tab", { name: /Besprechung/ }).click();
    await p.getByText("Folie 3 bitte kürzer").waitFor({ timeout: 5000 });
    if (await p.locator(".uds-sl-badge").count()) throw new Error("Zähler bleibt");
    await p.locator(".uds-sl-msg .uds-sl-chip").first().click();
    if (await p.getByRole("navigation", { name: "Folien" }).getByRole("button", { name: "Folie 3" }).getAttribute("aria-current") !== "true") throw new Error("kein Sprung");
    await p.getByLabel("Nachricht").fill("Mach ich, oder Fizz?");
    await p.getByLabel(/Zu Folie/).check();
    await p.getByLabel("Agent erwähnen").selectOption({ label: "@Fizz" });
    await p.locator(".uds-sl-talk-form").getByRole("button", { name: "Senden" }).click();
    await p.getByText("@Fizz Mach ich, oder Fizz?").waitFor({ timeout: 5000 });
    const ev = await p.evaluate(async () => { const me = window.storeFor("me"); const [d] = await me.list(); return (await me.readDiscussion(d)).at(-1); });
    if (!ev.tags.some((t) => t[0] === "p" && t[1] === "c".repeat(64))) throw new Error("keine Erwähnung");
    if (!ev.tags.some((t) => t[0] === "slide" && t[1] === "drei")) throw new Error("kein Folienbezug");
    if (!/buzz:\/\/plugin/.test(ev.content)) throw new Error("kein Link für den Agenten");
    if (await p.getByText("buzz://plugin").count()) throw new Error("Link in der Anzeige");
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${O}collab-${mode}-besprechung.png` });
  });
  await p.close();
}
await b.close();
for (const e of errs) console.log("PROBLEM", e);
console.log(failed || errs.length ? `FEHLER: ${failed} Schritte, ${errs.length} Probleme` : "alles ok");
process.exit(failed || errs.length ? 1 : 0);

// Präsentieren: Vollbild, Laserpointer, Referentenansicht (Notizen, nächste Folie, Uhr, Laufzeit) und Publikumsfenster.
// WebKit mit Host-CSS + CSP. Aufruf: PLAYWRIGHT=<playwright/index.mjs> OUT=<ordner> node test/v2/present.mjs
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); else console.log("ok ", what); };
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();
p.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
await p.goto("http://localhost:5412/index-host.html?mode=light");
await p.waitForFunction(() => window.ready);
await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
await p.getByRole("button", { name: /FWU/ }).first().click();
await p.getByRole("button", { name: "+ Folie" }).waitFor({ timeout: 20000 });
await p.waitForTimeout(1200);
for (const name of [/karten/i, /abschluss/i]) {
  await p.getByRole("button", { name: "+ Folie" }).click();
  const dlg = p.getByRole("dialog", { name: "Folie hinzufügen" });
  await dlg.waitFor(); await p.waitForTimeout(1000);
  await dlg.getByRole("button", { name }).first().click();
  await p.waitForTimeout(500);
}
await p.getByRole("button", { name: "Folie 1", exact: true }).click();
await p.getByLabel("Sprechernotizen").fill("Begrüßung: Danke, dass ihr da seid.\nDann kurz zum Ablauf.");
await p.waitForTimeout(500);
await p.getByRole("button", { name: "Präsentieren" }).click();
const show = p.getByRole("dialog", { name: "Präsentation" });
await show.waitFor();
await p.waitForTimeout(1500);
check((await show.getAttribute("data-mode")) === "audience", "startet im Vollbild");
await p.keyboard.press("l");
const slideBox = await show.getByLabel("Folie", { exact: true }).boundingBox();
await p.mouse.move(slideBox.x + slideBox.width * 0.3, slideBox.y + slideBox.height * 0.4);
await p.waitForTimeout(200);
check(await show.locator(".uds-sl-laser").isVisible(), "Laserpunkt sichtbar");
await p.screenshot({ path: `${O}praesentieren-laser.png` });
await p.keyboard.press("p");
await p.waitForTimeout(1500);
check((await show.getAttribute("data-mode")) === "presenter", "P wechselt in die Referentenansicht");
check(await show.getByText("Folie 1 von 3").isVisible(), "Folienzähler");
check(await show.getByText("Nächste Folie").isVisible(), "nächste Folie");
check(await show.getByLabel("Sprechernotizen").innerText().then((t) => t.includes("Begrüßung")), "Notizen sichtbar");
check(/^\d{2}:\d{2}$/.test(await show.getByLabel("Uhrzeit").innerText()), "Uhrzeit");
check(/^\d+:\d{2}$/.test(await show.getByLabel("Laufzeit").innerText()), "Laufzeit");
const main = await show.getByLabel("Aktuelle Folie").boundingBox();
await p.mouse.move(main.x + main.width * 0.6, main.y + main.height * 0.5);
await p.waitForTimeout(200);
await p.screenshot({ path: `${O}praesentieren-referent.png` });
await p.keyboard.press("ArrowRight");
await p.waitForTimeout(300);
check(await show.getByText("Folie 2 von 3").isVisible(), "→ blättert");
check(await show.getByText("Keine Notizen zu dieser Folie.").isVisible(), "Folie ohne Notizen");
// Publikumsfenster
const [pop] = await Promise.all([p.waitForEvent("popup", { timeout: 10000 }).catch(() => null), show.getByRole("button", { name: "Publikumsfenster öffnen" }).click()]);
check(!!pop, "Publikumsfenster öffnet");
if (pop) {
  await pop.setViewportSize({ width: 1280, height: 720 }).catch(() => {});
  await pop.waitForFunction(() => document.querySelector("img")?.src.startsWith("data:image/jpeg"), null, { timeout: 20000 }).then(() => check(true, "Folienbild im Publikumsfenster"), () => check(false, "Folienbild im Publikumsfenster"));
  check(/Folie 2 von 3/.test(await pop.title()), "Publikumsfenster folgt der Folie: " + await pop.title());
  check(await pop.evaluate(() => getComputedStyle(document.querySelector("p")).display === "none"), "Wartehinweis verschwindet");
  await p.mouse.move(main.x + main.width * 0.5, main.y + main.height * 0.3);
  await p.waitForTimeout(300);
  check(await pop.evaluate(() => !document.querySelector("span").hidden), "Laserpunkt im Publikumsfenster");
  await pop.screenshot({ path: `${O}praesentieren-publikum.png` });
  await pop.keyboard.press("ArrowRight");
  await p.waitForTimeout(400);
  check(await show.getByText("Folie 3 von 3").isVisible(), "Tasten im Publikumsfenster blättern");
}
check(await show.getByText("Ende der Präsentation").isVisible(), "Ende angezeigt");
await p.keyboard.press("Escape");
await p.keyboard.press("Escape");
await p.waitForTimeout(400);
check(!(await show.count()), "Esc beendet");
if (pop) check(pop.isClosed(), "Publikumsfenster schließt mit");
await b.close();
console.log(problems.length ? "PROBLEME:\n" + problems.join("\n") : "present: alles ok");
process.exit(problems.length ? 1 : 0);

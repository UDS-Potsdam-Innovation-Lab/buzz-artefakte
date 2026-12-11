// Einfügen-Leiste: Text, Bild (Upload), Rechteck, Kreis, Pfeil in eine neue Folie, prüfen, dass es gespeichert wird.
// Voraussetzung wie layout.mjs. Aufruf: PLAYWRIGHT=<playwright/index.mjs> OUT=<ordner> IMG=<png> node test/v2/insert.mjs
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
for (const mode of ["light", "dark"]) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  p.on("pageerror", (e) => problems.push(`${mode} pageerror: ${e.message}`));
  p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) problems.push(`${mode} console: ${m.text().slice(0, 200)}`); });
  await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
  await p.goto(`http://localhost:5412/index-host.html?mode=${mode}`);
  await p.waitForFunction(() => window.ready);
  await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
  await p.getByRole("button", { name: /FWU|Allgemein/ }).first().click();
  const bar = p.getByRole("toolbar", { name: "Einfügen" });
  await bar.waitFor({ timeout: 20000 });
  await p.waitForTimeout(2500);
  for (const n of ["Text", "Rechteck", "Kreis", "Pfeil"]) { await bar.getByRole("button", { name: n }).click(); await p.waitForTimeout(300); }
  await p.screenshot({ path: `${O}insert-${mode}-formen.png` });
  const chooser = p.waitForEvent("filechooser");
  await bar.getByRole("button", { name: "Bild" }).click();
  await (await chooser).setFiles(process.env.IMG);
  // Fortschrittsanzeige muss während des Hochladens sichtbar sein.
  const st = bar.getByRole("status");
  await st.waitFor({ timeout: 5000 }).catch(() => problems.push(`${mode}: keine Fortschrittsanzeige`));
  await p.waitForFunction(() => /\d+ %/.test(document.querySelector('[role=toolbar][aria-label=Einfügen] [role=status]')?.textContent ?? ""), null, { timeout: 5000 })
    .catch(() => problems.push(`${mode}: keine Prozentanzeige`));
  await p.screenshot({ path: `${O}insert-${mode}-upload.png` });
  await st.waitFor({ state: "detached", timeout: 10000 }).catch(() => problems.push(`${mode}: Anzeige verschwindet nicht`));
  await p.waitForTimeout(2500);
  if (!(await p.evaluate(() => window.mediaCalls))) problems.push(`${mode}: Bild nicht über session.media geladen (graues Feld)`);
  await p.screenshot({ path: `${O}insert-${mode}.png` });
  await p.waitForTimeout(1500); // Speichern (SAVE_DELAY 1200 ms)
  const saved = await p.evaluate(async () => {
    const [d] = await window.v2store.list();
    const full = await window.v2store.get(d.channel, d.id);
    return { uploads: window.uploads.length, kinds: full.deck.slides[0].ui.components.filter((c) => c.id.startsWith("user_")).map((c) => c.elements[0].name) };
  });
  if (saved.kinds.join() !== "text,rectangle,ellipse,arrow,image") problems.push(`${mode}: gespeichert ${saved.kinds.join()}`);
  if (saved.uploads !== 1) problems.push(`${mode}: uploads ${saved.uploads}`);
  await p.close();
}
console.log(problems.join("\n") || "keine Probleme");
await b.close();

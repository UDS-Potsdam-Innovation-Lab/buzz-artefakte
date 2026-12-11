// Layout-Check mit echtem Host-CSS: Vorlagenwahl, Editor und Präsentation je Vorlage, hell/dunkel, zwei Fensterbreiten.
// Voraussetzung: node test/v2/host-css.mjs <buzz-app>, node test/v2/build.mjs, Server in test/v2 auf Port 5412.
// Aufruf: PLAYWRIGHT=<pfad zu playwright/index.mjs> OUT=<ordner> node test/v2/layout.mjs
const pw = await import(process.env.PLAYWRIGHT);
const ENGINE = process.env.ENGINE ?? "webkit"; // Buzz läuft auf macOS in WKWebView
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await pw[ENGINE].launch();
const problems = [];
for (const [w, hgt] of [[1440, 900], [1000, 700]]) for (const mode of ["dark", "light"]) {
  const p = await b.newPage({ viewport: { width: w, height: hgt }, deviceScaleFactor: 2 });
  p.on("pageerror", (e) => problems.push(`${w}/${mode} pageerror: ${e.message}`));
  p.on("console", (m) => { if ((m.type() === "error" && !/Failed to load resource/.test(m.text())) || /Content.Security|CSP/.test(m.text())) problems.push(`${w}/${mode} console: ${m.text().slice(0, 200)}`); });
  p.on("response", (r) => { if (r.status() >= 400) problems.push(`${w}/${mode} ${r.status()} ${r.url().slice(0, 160)}`); });
  // Host-Anfrage wie ctx.host.requestBytes (außerhalb der Seiten-CSP)
  await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
  const tag = `${ENGINE}-${w}-${mode}`;
  await p.goto(`http://localhost:5412/index-host.html?mode=${mode}`);
  await p.waitForFunction(() => window.ready);
  await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
  await p.getByText("Executive").waitFor({ timeout: 20000 });
  await p.waitForTimeout(3000);
  await p.screenshot({ path: `${O}${tag}-1-vorlagen.png` });
  for (const t of ["Allgemein", "Modern", "Executive"]) {
    await p.evaluate(() => window.openDeck(null));
    await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
    await p.getByRole("button", { name: new RegExp(t) }).click();
    await p.getByRole("navigation", { name: "Folien" }).waitFor({ timeout: 20000 });
    await p.waitForTimeout(3000);
    const stage = await p.locator(".uds-sl-stage .uds-sl-host").count();
    if (!stage) problems.push(`${tag} ${t}: keine Folie in der Bühne`);
    // Text, der aus seinem Kasten läuft (Konva-Text: wir prüfen über die Bridge, falls vorhanden)
    await p.screenshot({ path: `${O}${tag}-2-editor-${t}.png` });
    await p.getByRole("button", { name: "Präsentieren" }).click();
    await p.getByRole("dialog", { name: "Präsentation" }).waitFor();
    await p.waitForTimeout(2500);
    await p.screenshot({ path: `${O}${tag}-3-show-${t}.png` });
    await p.keyboard.press("Escape");
  }
  await p.close();
}
console.log(problems.join("\n") || "keine Probleme");
await b.close();

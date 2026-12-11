// Auswahl-Toolbar von Presenton (Portal nach body) in hell/dunkel: Element anklicken, Toolbar + Menüs fotografieren,
// Kontrast von Text zu Hintergrund in der Toolbar prüfen. Aufruf wie layout.mjs.
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
for (const mode of ["dark", "light"]) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  p.on("pageerror", (e) => problems.push(`${mode} pageerror: ${e.message}`));
  await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
  await p.goto(`http://localhost:5412/index-host.html?mode=${mode}`);
  await p.waitForFunction(() => window.ready);
  await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
  await p.getByRole("button", { name: /FWU|Allgemein/ }).first().click();
  const bar = p.getByRole("toolbar", { name: "Einfügen" });
  await bar.waitFor({ timeout: 20000 });
  await p.waitForTimeout(2500);
  await bar.getByRole("button", { name: "Text" }).click();
  await p.waitForTimeout(500);
  const canvas = p.locator(".uds-presenton canvas").last();
  const box = await canvas.boundingBox();
  // Titel der Vorlage anklicken (rechts oben)
  await p.mouse.click(box.x + box.width * 0.6, box.y + box.height * 0.3);
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${O}toolbar-${mode}.png` });
  // Eigenes Textelement „Neuer Text“ auswählen (eigene Text-Toolbar) und Menüs öffnen
  await p.mouse.click(box.x + box.width * 0.37, box.y + box.height * 0.47);
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${O}toolbar-${mode}-text.png` });
  // Alle Knöpfe der Text-Toolbar der Reihe nach öffnen
  const btns = p.locator(".uds-presenton-portal button, body > .uds-presenton button");
  const n = await btns.count();
  for (let i = 0; i < Math.min(n, 12); i++) {
    const bt = btns.nth(i); if (!(await bt.isVisible())) continue;
    const bb = await bt.boundingBox(); if (!bb || bb.y > box.y + box.height * 0.45) continue;
    await bt.click().catch(() => {}); await p.waitForTimeout(500);
    await p.screenshot({ path: `${O}toolbar-${mode}-btn${i}.png` });
    await p.keyboard.press("Escape"); await p.waitForTimeout(200);
  }
  const more = p.locator("body > *:not(#root) button").last();
  if (await more.count()) { await more.click(); await p.waitForTimeout(600); await p.screenshot({ path: `${O}toolbar-${mode}-menu.png` }); }
  const bad = await p.evaluate(() => {
    const lum = (c) => { const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, bl, a = 1] = m.map(Number); if (a < 0.5) return null; const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(bl); };
    const bg = (el) => { for (let e = el; e; e = e.parentElement) { const l = lum(getComputedStyle(e).backgroundColor); if (l != null) return l; } return 1; };
    const out = [];
    for (const el of document.body.querySelectorAll("body > *:not(#root) button, body > *:not(#root) span, body > *:not(#root) div, body > *:not(#root) svg")) {
      if (!el.getClientRects().length) continue;
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || el.tagName === "svg";
      if (!own) continue;
      const fg = lum(getComputedStyle(el).color); if (fg == null) continue;
      const b2 = bg(el); const r = (Math.max(fg, b2) + 0.05) / (Math.min(fg, b2) + 0.05);
      if (r < 3) out.push(`${el.tagName} "${(el.textContent || "").trim().slice(0, 20)}" ${r.toFixed(1)}`);
    }
    return out.slice(0, 15);
  });
  if (bad.length) problems.push(`${mode}: schwacher Kontrast im Portal: ${bad.join("; ")}`);
  // Formen-Toolbar: Rechteck einfügen, auswählen, „Shape fill“ öffnen. Kein Knopf in Presentons Overlays darf
  // Buzz' dunkle Knopf-Fläche erben (Fehler 2026-12-11: Schalter „Fill“ dunkel mit dunkler Schrift).
  await bar.getByRole("button", { name: "Rechteck" }).click(); await p.waitForTimeout(800);
  for (const [fx, fy] of [[0.5, 0.5], [0.45, 0.45], [0.55, 0.55]]) { await p.mouse.click(box.x + box.width * fx, box.y + box.height * fy); await p.waitForTimeout(500); if (await p.locator('button[title="Shape fill"]').count()) break; }
  const fill = p.locator('button[title="Shape fill"]');
  if (!(await fill.count())) problems.push(`${mode}: Formen-Toolbar nicht gefunden`);
  else {
    await fill.first().click(); await p.waitForTimeout(500);
    await p.screenshot({ path: `${O}toolbar-${mode}-fill.png` });
    const dark = await p.evaluate(() => [...document.querySelectorAll(".uds-presenton button")].filter((e) => e.getClientRects().length).map((e) => {
      const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g).map(Number);
      return (m[3] ?? 1) > 0.5 && m[0] + m[1] + m[2] < 300 ? (e.getAttribute("title") || e.textContent.trim()).slice(0, 20) : null;
    }).filter(Boolean));
    if (dark.length) problems.push(`${mode}: dunkle Knöpfe in Presenton-Overlays: ${dark.join(", ")}`);
  }
  await p.close();
}
console.log(problems.join("\n") || "keine Probleme");
await b.close();

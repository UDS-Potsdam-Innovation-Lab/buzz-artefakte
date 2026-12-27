// UI-Durchlauf uds.whiteboard mit dem neuen Whiteboard (Art tafel): node tafel.mjs <chromium|webkit> [dark] [narrow]
// shim.mjs liefert Seite, Plugin und lokalen CollabHub (siehe README.md).
import { chromium, webkit } from "@playwright/test";
import crypto from "node:crypto";
import zlib from "node:zlib";
const [eng = "chromium", ...flags] = process.argv.slice(2);
const dark = flags.includes("dark"), narrow = flags.includes("narrow");
const out = (process.env.SHOTS_DIR ?? "./shots") + `/tafel_${eng}_${dark ? "dunkel" : "hell"}${narrow ? "_schmal" : ""}_`;
const b = await (eng === "webkit" ? webkit : chromium).launch(eng === "webkit" ? {} : { args: ["--disable-features=LocalNetworkAccessChecks"] });
const p = await b.newPage({ viewport: narrow ? { width: 460, height: 900 } : { width: 1360, height: 860 }, acceptDownloads: true });
p.setDefaultTimeout(12_000);
const errs = [], csp = [];
p.on("pageerror", (e) => errs.push(String(e)));
p.on("console", (m) => { if (m.type() !== "error" && !/Whiteboard-Schriften/.test(m.text())) return; (/Content Security Policy|Refused to/.test(m.text()) ? csp : errs).push(m.text()); });
p.on("response", (r) => { if (r.status() >= 400 && !/thumb|favicon/.test(r.url())) errs.push(r.status() + " " + r.url()); });
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
const R = {};
// Nie hängen bleiben: nach 100 s oder bei einem Fehler den Stand ausgeben
const schluss = async (grund) => { await p.screenshot({ path: out + "abbruch.png" }).catch(() => {}); console.log(JSON.stringify({ abbruch: String(grund).slice(0, 500), R, errs: errs.slice(0, 8), csp: [...new Set(csp)].slice(0, 6) }, null, 1)); process.exit(1); };
setTimeout(() => schluss("Zeit abgelaufen"), 100_000).unref();
process.on("uncaughtException", schluss); process.on("unhandledRejection", schluss);
const ok = (l, ms = 15000) => l.waitFor({ timeout: ms }).then(() => true, () => false);
const bis = async (fn, ms = 12000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await fn().catch(() => false)) return true; await p.waitForTimeout(150); } return false; };
const shim = (pfad, j) => p.evaluate(([u, x]) => window.__shim(u, x), [pfad, j]);
const lies = async (id) => JSON.parse((await shim("/agent", { name: "read", args: { id } })).text || "{}").elemente ?? [];
const TITEL = `Retro ${Date.now() % 100000} ${eng}${dark ? " dunkel" : ""}${narrow ? " schmal" : ""}`;
const f = p.frameLocator(".tafel-rahmen");
const bereit = (l = f) => ok(l.locator("html[data-bereit]").locator("#canvas"), 30000);
const shot = (n) => p.screenshot({ path: `${out}${n}.png` });
await p.goto(`http://localhost:5194/${dark ? "?dark=1" : ""}`);
await p.getByText(/Mit CollabHub verbinden|Noch keine Whiteboards|Whiteboards/).first().waitFor({ timeout: 30000 });
await p.waitForTimeout(800);
if (await p.getByText("Mit CollabHub verbinden").isVisible()) {
  await p.getByRole("link", { name: /Im Browser verbinden/ }).click();
  await shim("/confirm", { link: await p.evaluate(() => window.__opened.at(-1)) });
  await p.getByRole("button", { name: "Ich habe verbunden" }).click();
}
const verlauf = await p.evaluate(() => history.length);
const anlegen = async (titel, klassisch) => {
  await p.getByRole("button", { name: "Neues Whiteboard" }).first().click({ timeout: 20000 });
  await p.getByRole("listbox", { name: "Kanäle" }).getByRole("option", { name: /infra/ }).first().click({ timeout: 20000 });
  await p.getByLabel("Titel").fill(titel);
  if (klassisch) await p.getByRole("radio", { name: /klassisch/ }).check();
  await shot(klassisch ? "1b-dialog" : "1-dialog");
  await p.getByRole("button", { name: "Anlegen" }).click();
};
// 1. Neues Whiteboard öffnet sich bedienbar im eigenen Rahmen
const t0 = Date.now();
await anlegen(TITEL);
R.bereit = await bereit(); if (!R.bereit) await schluss("nicht bereit"); R.ladezeit = Date.now() - t0;
await p.waitForTimeout(500);
R.thema = await f.locator("html").getAttribute("data-theme");
R.schrift = await f.locator("body").evaluate((e) => [...e.ownerDocument.fonts].filter((x) => x.status === "loaded").length);
await shot("2-leer");
const id = [...((await shim("/agent", { name: "list", args: {} })).text || "").matchAll(/"id":\s*"([a-f0-9]{16})"[^}]*?"titel":\s*"([^"]*)"/g)].find((m) => m[2] === TITEL)?.[1];
const liste = (l) => l.locator("#board-outline");
const hat = (l, t) => bis(async () => (await liste(l).textContent()).includes(t));
const werkzeug = (name) => f.locator(`[data-action="tool-${name}"]`).first();
// 2. Notiz tippen; zweite Person im Browser und Agent live dabei
const peer = await shim("/peer", { id, name: "Mia Sommer" });
const m = await (await b.newContext()).newPage();
await m.goto(peer.link); await m.getByRole("button", { name: "Anmelden" }).click(); await m.waitForURL((u) => u.pathname === "/los" || u.pathname === "/");
await m.goto(peer.url);
const g = m.frameLocator(".tafel-rahmen"); R.peerBereit = await bereit(g);
await werkzeug("note").click();
const mitte = narrow ? { x: 200, y: 260 } : { x: 420, y: 300 };
await f.locator("#canvas").click({ position: mitte });
await p.waitForTimeout(300);
await p.keyboard.type("Rot grün Vogel");
await p.keyboard.press("Escape");
R.beiMia = await hat(g, "Rot grün Vogel");
await shim("/agent", { name: "tafel_edit", args: { id, ops: [{ op: "add", elements: [{ type: "sticky", x: 900, y: 0, text: "Vom Agenten" }] }] } });
R.agentLive = await hat(f, "Vom Agenten");
R.gesichter = await p.locator("[data-faces]").getAttribute("aria-label", { timeout: 8000 }).catch(() => null);
// 3. Großes Bild (über 600 kB: geht in Teilen hoch), danach bei Mia sichtbar
const crc = (buf) => { const c = Buffer.alloc(4); c.writeUInt32BE(zlib.crc32(buf)); return c; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const x = Buffer.concat([Buffer.from(t), d]); return Buffer.concat([l, x, crc(x)]); };
const N = 700, ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(N, 0); ihdr.writeUInt32BE(N, 4); ihdr[8] = 8; ihdr[9] = 2;
const roh = crypto.randomBytes((N * 3 + 1) * N); for (let y = 0; y < N; y++) { roh[y * (N * 3 + 1)] = 0; for (let x = 0; x < N; x++) roh[y * (N * 3 + 1) + 1 + x * 3] = 255; }
const png = Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(roh)), chunk("IEND", Buffer.alloc(0))]);
R.bildBytes = png.length;
if (!narrow) {
  const [wahl] = await Promise.all([p.waitForEvent("filechooser", { timeout: 10000 }), f.locator('[data-action="image"]').first().click()]);
  await wahl.setFiles({ name: "bunt.png", mimeType: "image/png", buffer: png });
  R.bildDa = await bis(async () => (await lies(id)).some((e) => e.type === "image"));
  const rot = (l) => l.locator("#canvas").evaluate((c) => { const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 250 && Math.abs(d[i + 1] - 127) < 90) n++; return n; });
  await g.locator('[data-action="fit"]').click();
  R.bildBeiMia = await bis(async () => (await rot(g)) > 3000);
  await f.locator('[data-action="fit"]').click(); await p.waitForTimeout(400); await shot("3-bild");
  // 4. Vorlagen und Moderation (gehört der Person im Plugin, also darf sie moderieren)
  await f.locator('[data-action="facilitation"]').click(); await f.locator("#fac-tab-vote").click(); await f.locator("#fac-vote-form button[type=submit]").click();
  R.abstimmungBeiMia = await ok(g.locator('[data-fac-vote="add"]').first());
  await shot("4-abstimmung");
  await f.locator('[data-fac="vote-end"]').click();
  await p.keyboard.press("Escape");
  // 5. Export: Datei kommt als Download der Hauptseite; SVG trägt seine Schriften mit sich
  const speichere = async (format) => {
    await f.locator('[data-action="export"]').first().click();
    await f.locator("#export-format").selectOption(format);
    const [d] = await Promise.all([p.waitForEvent("download", { timeout: 25000 }), f.locator("dialog[open] .dialog-footer button.primary, dialog[open] .dialog-footer button[type=submit]").first().click()]);
    const { readFileSync } = await import("node:fs"); return { name: d.suggestedFilename(), daten: readFileSync(await d.path()) };
  };
  const svg = await speichere("svg").catch((e) => ({ name: String(e).slice(0, 200), daten: "" }));
  R.svg = [svg.name, String(svg.daten).includes("data:font/woff2")];
  await p.keyboard.press("Escape");
  const pdf = await speichere("pdf").catch((e) => ({ name: String(e).slice(0, 200), daten: "" }));
  R.pdf = [pdf.name, String(pdf.daten.subarray?.(0, 4))];
  await p.keyboard.press("Escape");
  // PDF-Datei einfügen: der PDF-Leser kommt aus dem Plugin (Worker als blob:)
  if (pdf.daten.length) {
    const zaehle = async () => (await lies(id)).filter((e) => e.type === "image").length, vorher = await zaehle();
    const [wahl2] = await Promise.all([p.waitForEvent("filechooser"), (async () => {
      await f.locator('.left-rail .tools button:has(+ [data-action="add-content"])').click();
      await f.locator("dialog[open] #content-pick, dialog[open] .file-drop button, dialog[open] button:has-text('Datei')").first().click();
    })()]).catch((e) => [{ setFiles: async () => { R.pdfWahl = String(e).slice(0, 300); } }]);
    await wahl2.setFiles({ name: "seite.pdf", mimeType: "application/pdf", buffer: pdf.daten });
    await p.waitForTimeout(500); await shot("5-pdf");
    await f.locator('dialog[open] button[type="submit"]').click();
    R.pdfEingefuegt = await bis(async () => (await zaehle()) > vorher, 15000);
    R.pdfDialog = (await f.locator("dialog[open]").textContent({ timeout: 500 }).catch(() => "")).slice(0, 400);
    await shot("5b-pdf");
    await p.keyboard.press("Escape");
  }
}
// 6. Links gehen über Buzz nach draußen
R.link = await f.locator("body").evaluate((e) => { const w = e.ownerDocument.defaultView; const a = e.ownerDocument.createElement("a"); a.href = "https://example.org/x"; a.target = "_blank"; e.append(a); a.click(); a.remove(); w.open("https://example.org/y", "_blank"); w.open("javascript:alert(1)"); return true; })
  && (await p.evaluate(() => window.__opened.slice(-2).join(" ")));
// 6b. Verbindung bricht ab: Der Agent ändert inzwischen etwas, danach ist beides wieder da
await shim("/kappen", {});
await p.getByText("Getrennt: verbindet neu").waitFor({ timeout: 5000 }).catch(() => {});
await shim("/agent", { name: "tafel_edit", args: { id, ops: [{ op: "add", elements: [{ type: "sticky", x: 900, y: 400, text: "Inzwischen passiert" }] }] } });
R.neuVerbunden = await hat(f, "Inzwischen passiert") && await ok(p.getByText("Live", { exact: true }));
// 7. Hell/Dunkel folgt Buzz
const andersrum = dark ? "light" : "dark";
await p.evaluate((t) => { document.documentElement.dataset.colorMode = t; }, andersrum);
R.themaFolgt = await bis(async () => (await f.locator("html").getAttribute("data-theme")) === andersrum);
await p.waitForTimeout(400); await shot("6-andersrum");
await p.evaluate((t) => { document.documentElement.dataset.colorMode = t; }, dark ? "dark" : "light");
// 8. Zurück und wieder öffnen; Verlauf von Buzz bleibt unberührt
await p.getByRole("button", { name: /Zurück zu Whiteboards/ }).click();
await p.getByRole("button", { name: TITEL, exact: true }).first().click({ timeout: 15000 });
R.wieder = await bereit() && await hat(f, "Rot grün Vogel");
R.verlauf = (await p.evaluate(() => history.length)) - verlauf;
await m.context().close();
await p.getByRole("button", { name: /Zurück zu Whiteboards/ }).click();
// 9. Fremdes Whiteboard: nur mitarbeiten; verbotene Änderung wird zurückgenommen, neue Rolle kommt ohne Zutun
const FREMD = `Ninas ${TITEL}`;
const fremd = await shim("/fremd", { channel: "11111111-1111-4111-8111-111111111111", title: FREMD });
await p.getByRole("button", { name: "Aktualisieren" }).click();
await p.getByRole("button", { name: FREMD, exact: true }).first().click({ timeout: 15000 });
await bereit();
const ich = () => p.evaluate(() => { const s = (r) => { for (const e of r.querySelectorAll("*")) { if (e.classList.contains("tafel-rahmen")) return e; if (e.shadowRoot) { const x = s(e.shadowRoot); if (x) return x; } } }; window.__rahmen = s(document); return window.__rahmen?.hub?.ich.rolle; });
R.rolleFremd = await ich();
const stand = await p.evaluate(() => [...window.__rahmen.hub.stand()]);
const { update } = await shim("/verboten", { stand });
await p.evaluate((u) => window.__rahmen.hub.aendere(Uint8Array.from(u)), update);
R.abgelehnt = await p.getByRole("alert").filter({ hasText: "wurde nicht übernommen" }).textContent({ timeout: 10000 }).catch((e) => String(e).slice(0, 120));
R.nachAblehnung = await bereit(); await p.waitForTimeout(500); await shot("7-abgelehnt");
await shim("/einstellung", { id: fremd.id, data: { moderation: "alle" } });
R.neueRolle = await bis(async () => (await ich()) === "facilitator");
await bereit();
await p.getByRole("button", { name: /Zurück zu Whiteboards/ }).click();
// 10. Klassisch anlegen und öffnen
await anlegen(`Alt ${TITEL}`, true);
R.klassisch = await ok(p.locator(".excalidraw"), 30000);
await p.waitForTimeout(800); await shot("8-klassisch");
await p.getByRole("button", { name: /Zurück zu Whiteboards/ }).click();
await p.getByRole("button", { name: `Alt ${TITEL}`, exact: true }).first().waitFor({ timeout: 15000 });
R.marke = await p.getByText(/^klassisch · /).count();
await p.waitForTimeout(800); await shot("9-liste");
// 11. Stift mit Druck (nur Chromium, per CDP)
if (eng === "chromium") {
  await p.getByRole("button", { name: TITEL, exact: true }).first().click(); await bereit();
  const cdp = await p.context().newCDPSession(p), r = await f.locator("#canvas").boundingBox();
  const stift = (type, i) => cdp.send("Input.dispatchMouseEvent", { type, x: r.x + r.width * 0.4 + i * 9, y: r.y + r.height * 0.6 + i * 3, button: "left", buttons: type === "mouseReleased" ? 0 : 1, clickCount: 1, pointerType: "pen", force: 0.2 + i * 0.06 });
  await stift("mousePressed", 0); for (let i = 1; i <= 10; i++) await stift("mouseMoved", i); await stift("mouseReleased", 10);
  R.stift = await bis(async () => (await lies(id)).some((e) => /pen|draw|zeichnung/i.test(e.type)));
  await shot("10-stift");
}
console.log(JSON.stringify({ lauf: process.argv.slice(2).join(" "), R, errs: errs.slice(0, 8), csp: [...new Set(csp)].slice(0, 6) }, null, 1));
await b.close();

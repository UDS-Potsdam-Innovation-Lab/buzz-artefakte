// Bilder und Entwürfe wie im Docs-Plugin: Relay-Bilder mit Kanal über session.media, fremde Bilder erst nach
// Erlaubnis, nicht gespeicherte Änderungen bleiben beim Verlassen erhalten.
// Aufruf: PLAYWRIGHT=<playwright/index.mjs> OUT=<ordner> IMG=<png> node test/v2/images.mjs
import { readFileSync } from "node:fs";
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
let extRequests = 0;
await p.route("https://bilder.example/**", (r) => { extRequests++; return r.fulfill({ status: 200, contentType: "image/png", body: readFileSync(process.env.IMG) }); });
await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
await p.goto("http://localhost:5412/index-host.html?mode=light");
await p.evaluate(() => localStorage.removeItem("uds-slides-load-external-images.v1"));
await p.waitForFunction(() => window.ready);
await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
await p.getByRole("button", { name: /FWU|Allgemein/ }).first().click();
const bar = p.getByRole("toolbar", { name: "Einfügen" });
await bar.waitFor({ timeout: 20000 });
await p.waitForTimeout(1500);

// 1) Relay-Bild: session.media bekommt den Speicher-Kanal des Foliensatzes.
const chooser = p.waitForEvent("filechooser");
await bar.getByRole("button", { name: "Bild" }).click();
await (await chooser).setFiles(process.env.IMG);
await p.waitForFunction(() => window.mediaCalls > 0, null, { timeout: 10000 }).catch(() => problems.push("Relay-Bild nicht über session.media"));
await p.waitForTimeout(1800);
const [deck] = await p.evaluate(() => window.v2store.list());
const chans = await p.evaluate(() => window.mediaChannels);
if (!chans.length || chans.some((c) => c !== deck.channel)) problems.push(`session.media-Kanal ${JSON.stringify(chans)} statt ${deck.channel}`);

// 2) Fremdes Bild (z. B. vom Agenten eingesetzt): erst Hinweis, kein Abruf; nach „Bilder anzeigen“ geladen.
await p.evaluate(async ({ channel, id }) => {
  const d = await window.v2store.get(channel, id);
  const deck = structuredClone(d.deck);
  deck.slides[0].ui.components.push({ id: "user_ext", position: { x: 40, y: 40 }, elements: [{ type: "image", name: "image", decorative: false, position: { x: 0, y: 0 }, size: { width: 300, height: 200 }, rotation: 0, data: "https://bilder.example/foto.png", fit: "cover", is_icon: false }] });
  await window.v2store.save(d, deck, undefined, d.title);
}, deck);
await p.getByRole("button", { name: "Alle Foliensätze" }).click();
await p.waitForTimeout(800);
const before = extRequests;
await p.evaluate((d) => window.openDeck(d), deck);
const note = p.getByText("Dieser Foliensatz enthält Bilder von anderen Websites.");
await note.waitFor({ timeout: 15000 }).catch(() => problems.push("kein Hinweis auf fremde Bilder"));
await p.waitForTimeout(1500);
if (extRequests !== before) problems.push(`fremdes Bild ohne Erlaubnis geladen (${extRequests - before}×)`);
await p.screenshot({ path: `${O}images-blocked.png` });
await p.getByRole("button", { name: "Bilder anzeigen" }).click();
await p.waitForTimeout(1500);
if (extRequests === before) problems.push("fremdes Bild nach „Bilder anzeigen“ nicht geladen");
if (await note.count()) problems.push("Hinweis bleibt nach „Bilder anzeigen“");
await p.screenshot({ path: `${O}images-shown.png` });
const saved = await p.evaluate(async ({ channel, id }) => (await window.v2store.get(channel, id)).deck.slides[0].ui.components.flatMap((c) => c.elements.map((e) => e.data)).filter((x) => typeof x === "string" && /^https/.test(x)), deck);
if (saved.some((u) => u.includes("#uds-"))) problems.push("Markierung gespeichert: " + saved.join());

// 3) Entwurf: Speichern scheitert, Foliensatz verlassen, wieder öffnen → Änderung ist noch da und wird gespeichert.
await p.evaluate(() => { window.failSave = true; });
await bar.getByRole("button", { name: "Kreis" }).click();
await p.getByText("Speichern fehlgeschlagen").waitFor({ timeout: 10000 }).catch(() => problems.push("kein Fehler bei gescheitertem Speichern"));
if (!(await p.getByRole("button", { name: "Erneut speichern" }).count())) problems.push("kein „Erneut speichern“");
await p.getByRole("button", { name: "Alle Foliensätze" }).click();
await p.waitForTimeout(1500);
await p.evaluate(() => { window.failSave = false; });
await p.evaluate((d) => window.openDeck(d), deck);
await p.waitForTimeout(4000);
const kinds = await p.evaluate(async ({ channel, id }) => (await window.v2store.get(channel, id)).deck.slides[0].ui.components.filter((c) => c.id.startsWith("user_")).map((c) => c.elements[0].name), deck);
if (!kinds.includes("ellipse")) problems.push("Entwurf verloren: " + kinds.join());
await p.screenshot({ path: `${O}images-draft.png` });
console.log(problems.join("\n") || "keine Probleme");
await b.close();

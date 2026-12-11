// Export eines Presenton-Foliensatzes als PowerPoint und PDF (WebKit, echtes Host-CSS + CSP).
// Legt einen FWU-Satz mit mehreren Layouts an, exportiert beide Formate und prüft die Dateien
// (Folienzahl, bearbeitbare Texte, Notizen, PDF-Seiten). Dateien landen in OUT.
// Aufruf: PLAYWRIGHT=<playwright/index.mjs> OUT=<ordner> node test/v2/export.mjs  (Server in test/v2 auf Port 5412)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, acceptDownloads: true });
p.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
await p.goto("http://localhost:5412/index-host.html?mode=light");
await p.waitForFunction(() => window.ready);
await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
await p.getByRole("button", { name: /FWU/ }).first().click();
await p.getByRole("button", { name: "+ Folie" }).waitFor({ timeout: 20000 });
await p.waitForTimeout(1500);
// Drei weitere Layouts: Karten, Kennzahlen, Abschluss (Flex/Grid, Bilder, Logos).
for (const name of [/karten/i, /kennzahlen/i, /abschluss/i]) {
  await p.getByRole("button", { name: "+ Folie" }).click();
  const dlg = p.getByRole("dialog", { name: "Folie hinzufügen" });
  await dlg.waitFor(); await p.waitForTimeout(1500);
  const btn = dlg.getByRole("button", { name }).first();
  if (await btn.count()) await btn.click(); else { problems.push(`Layout ${name} fehlt`); await p.keyboard.press("Escape"); }
  await p.waitForTimeout(800);
}
await p.getByRole("button", { name: "Folie 1" }).click();
await p.getByLabel("Sprechernotizen").fill("Notiz für den Export");
await p.waitForTimeout(600);
const n = await p.getByRole("navigation", { name: "Folien" }).getByRole("button", { name: /^Folie \d+$/ }).count();
check(n === 4, `erwartet 4 Folien, sind ${n}`);

async function run(label, file) {
  const t0 = Date.now();
  const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 60000 }), p.getByRole("button", { name: label }).click()]);
  await p.screenshot({ path: `${O}export-status.png` }).catch(() => {});
  await dl.saveAs(O + file);
  console.log(`${file}: ${((Date.now() - t0) / 1000).toFixed(1)} s, ${dl.suggestedFilename()}`);
  return O + file;
}
const pptx = await run("Als PowerPoint herunterladen", "export.pptx");
const pdf = await run("Als PDF herunterladen", "export.pdf");
await p.getByRole("status").filter({ hasText: "PDF im Ordner „Downloads“ gespeichert: " }).waitFor({ timeout: 5000 }).catch(() => problems.push("keine Erfolgsmeldung mit Ort"));
await p.screenshot({ path: `${O}export-fertig.png` });

// PowerPoint prüfen
const list = execFileSync("unzip", ["-Z1", pptx]).toString().split("\n");
const slideFiles = list.filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f));
check(slideFiles.length === n, `PPTX: ${slideFiles.length} Folien`);
const xml = (f) => execFileSync("unzip", ["-p", pptx, f]).toString();
const s1 = xml("ppt/slides/slide1.xml");
const texts = (s) => [...s.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map((m) => m[1]);
check(texts(s1).join(" ").trim().length > 5, "PPTX Folie 1 ohne Text: " + texts(s1).join("|"));
check(/<p:pic>/.test(s1), "PPTX Folie 1 ohne Folienbild");
check(/Rethink Sans/.test(s1), "PPTX: Schrift Rethink Sans fehlt");
const notes = list.filter((f) => /notesSlide\d+\.xml$/.test(f)).map(xml).join(" ");
check(notes.includes("Notiz für den Export"), "PPTX: Notiz fehlt");
for (const f of slideFiles) console.log(f, "→", texts(xml(f)).slice(0, 8).join(" | "));
// PDF prüfen
const raw = readFileSync(pdf).toString("latin1");
check(raw.startsWith("%PDF-1.4"), "PDF-Kopf fehlt");
check(new RegExp(`/Count ${n}\\b`).test(raw), "PDF: Seitenzahl falsch");
check(/%%EOF\s*$/.test(raw), "PDF: Ende fehlt");
await b.close();
// Vorschau per Quick Look / sips (nur macOS, optional)
try { execFileSync("qlmanage", ["-t", "-s", "1280", "-o", O, pptx], { stdio: "ignore" }); } catch { /* optional */ }
try { execFileSync("sips", ["-s", "format", "png", pdf, "--out", O + "export-pdf-seite1.png"], { stdio: "ignore" }); } catch { /* optional */ }
console.log(problems.length ? "PROBLEME:\n" + problems.join("\n") : "export: alles ok");
process.exit(problems.length ? 1 : 0);

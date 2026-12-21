// UI-Durchlauf uds.tickets auf CollabHub: node run.mjs <chromium|webkit> [dark] [narrow]
import { chromium, webkit } from "@playwright/test";
const [eng = "chromium", ...flags] = process.argv.slice(2);
const dark = flags.includes("dark"), narrow = flags.includes("narrow");
const out = (process.env.SHOTS_DIR ?? "./shots") + `/${eng}_${dark ? "dunkel" : "hell"}${narrow ? "_schmal" : ""}_`;
const b = await (eng === "webkit" ? webkit : chromium).launch();
const p = await b.newPage({ viewport: narrow ? { width: 460, height: 900 } : { width: 1360, height: 860 } });
const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
const R = {};
const TITLE = `Tickets ${eng}${dark ? " dunkel" : ""}${narrow ? " schmal" : ""}`;
await p.goto(`http://localhost:5194/?plugin=tickets${dark ? "&dark=1" : ""}`);
// 1. Verbinden (frischer Shim) oder direkt die Liste
await p.getByText(/Mit KI-CollabHub verbinden|Noch keine Tickets|Tickets /).first().waitFor({ timeout: 30000 });
if (await p.getByText("Mit KI-CollabHub verbinden").isVisible()) {
  await p.screenshot({ path: out + "1-verbinden.png" });
  await p.getByRole("link", { name: /Im Browser verbinden/ }).click();
  const link = await p.evaluate(() => window.__opened.at(-1));
  R.link = /\/nostr\/verbinden\?r=/.test(link);
  await p.evaluate((l) => window.__shim("/confirm", { link: l }), link);
  await p.getByRole("button", { name: "Ich habe verbunden" }).click();
}
await p.getByText(/Noch keine Tickets|Tickets /).first().waitFor({ timeout: 20000 });
await p.screenshot({ path: out + "2-liste.png" });
// 2. Board anlegen
await p.getByRole("button", { name: "Tickets" }).first().click().catch(() => {});
await p.getByRole("listbox", { name: "Kanäle" }).getByRole("option", { name: /infra/ }).first().click();
await p.getByLabel("Titel").fill(TITLE);
await p.getByRole("button", { name: "Anlegen" }).click();
await p.getByText("Live", { exact: true }).waitFor({ timeout: 30000 });
R.storedIn = await p.getByText("Gespeichert in KI-CollabHub").isVisible();
// Board mit den Ticket-Spalten (Felder vom Plugin eingerichtet)
await p.locator('.db-col[data-opt="Abgebrochen"]').waitFor({ timeout: 10000 }).then(() => R.columns = true, () => R.columns = false);
await p.screenshot({ path: out + "2b-board-leer.png" });
// 3. Eintrag im Board anlegen, Titel tippen
await p.locator('.db-col[data-opt="Offen"] [data-act="addin"]').click();
await p.waitForTimeout(300);
await p.keyboard.type("Plakat drucken"); await p.keyboard.press("Enter");
await p.waitForTimeout(500);
// Seitenansicht schließen (schmal liegt sie über dem Board)
await p.locator('.db-detail [data-d="close"]').click().catch(() => {});
await p.waitForTimeout(200);
R.card = await p.locator(".db-card", { hasText: "Plakat drucken" }).count();
R.tag = await p.locator(".db-card", { hasText: "Plakat drucken" }).locator(".db-tag").textContent().catch(() => null);
await p.screenshot({ path: out + "3-board.png" });
// 4. Agent legt per MCP ein Ticket an -> erscheint live
const listed = await p.evaluate(async () => window.__shim("/agent", { name: "list", args: {} }));
const docId = [...(listed.text || "").matchAll(/"id":\s*"([a-f0-9]{16})"[^}]*?"titel":\s*"([^"]*)"/g)].find((x) => x[2] === TITLE)?.[1]
  ?? /([a-f0-9]{16})/.exec(listed.text || "")?.[1];
R.agent = await p.evaluate((did) => window.__shim("/agent", { name: "db_edit", args: { id: did, ops: [{ op: "add", values: { Name: "Vom Agenten", Status: "In Arbeit", "Zuständig": "Pollen" } }] } }), docId);
await p.locator('.db-col[data-opt="In Arbeit"] .db-card', { hasText: "Vom Agenten" }).waitFor({ timeout: 10000 }).then(() => R.live = true, () => R.live = false);
await p.screenshot({ path: out + "4-agent-live.png" });
// 5. Karte öffnen (Seitenansicht), Status ändern
await p.locator(".db-card", { hasText: "Plakat drucken" }).click();
await p.waitForTimeout(300);
await p.screenshot({ path: out + "5-detail.png" });
R.detail = await p.locator(".db-detail:not([hidden])").count();
// 5b. Verknüpfte Assets: Agent legt zwei Assets an, Mensch verknüpft sie im Ticket (Titel + Suche über den Schlüssel)
const stamp = Date.now().toString(36);
for (const [kind, title] of [["sheet", `Budget ${stamp}`], ["text", `Konzept ${stamp}`]]) await p.evaluate((a) => window.__shim("/agent", { name: "create", args: a }), { kind, title });
await p.locator('.db-detail [data-d="pick"]').click();
await p.locator(".db-pick-q").fill(stamp);
await p.locator(".db-pick-hit", { hasText: `Budget ${stamp}` }).click({ timeout: 10000 });
await p.locator(".db-pick-hit", { hasText: `Konzept ${stamp}` }).click({ timeout: 10000 });
await p.locator('.db-detail [data-d="pickclose"]').click();
await p.waitForTimeout(400);
R.refs = await p.locator(".db-detail .db-ref").allTextContents().then((t) => t.map((x) => x.replace(/✕/g, "").trim()));
R.refCount = await p.locator(".db-card", { hasText: "Plakat drucken" }).locator(".db-refcount").textContent().catch(() => null);
await p.screenshot({ path: out + "5b-verweise.png" });
await p.locator(".db-ref a", { hasText: `Budget ${stamp}` }).click();
R.refOpened = await p.evaluate(() => window.__opened.at(-1));
await p.locator(".db-ref", { hasText: `Konzept ${stamp}` }).locator(".db-ref-x").click();
await p.waitForTimeout(300);
R.refsAfterRemove = await p.locator(".db-detail .db-ref").count();
// 5c. Zuständig aus Vorschlägen (Kanalmitglieder), Kommentar zum Ticket, „An Agent“
R.sug = await p.locator(".db-detail .db-sugb").allTextContents();
await p.locator(".db-detail .db-sugb", { hasText: "Pollen" }).click().catch(() => {});
await p.locator(".db-detail .db-sugb", { hasText: "Jan Test" }).click().catch(() => {});
await p.waitForTimeout(300);
R.assigned = await p.locator('.db-card', { hasText: "Plakat drucken" }).textContent().then((t) => /Zuständig:\s*Pollen, Jan Test/.test(t), () => false);
await p.locator('.db-detail [data-d="comments"]').click();
R.cquote = await p.locator("#cquote").textContent();
await p.locator("#ctext").fill("Bitte bis Freitag");
await p.locator("#cform button").click();
await p.waitForTimeout(300);
R.ccount = await p.locator(".db-card", { hasText: "Plakat drucken" }).locator(".db-ccount").textContent().catch(() => null);
R.cbtn = await p.getByRole("button", { name: /^Kommentare/ }).first().textContent();
await p.screenshot({ path: out + "5c-kommentar.png" });
await p.locator("#clist [data-ask]").first().click();
await p.waitForTimeout(400);
R.askAgent = await p.locator("#clist [data-ask]").first().textContent().then((t) => /Kopiert/.test(t), () => false) || await p.locator("#aprompt").inputValue().then((v) => /Bitte bis Freitag/.test(v) && /\/d\/[a-f0-9]{16}/.test(v), () => false);
await p.screenshot({ path: out + "5d-an-agent.png" });
await p.getByRole("button", { name: /^Kommentare/ }).first().click();
await p.locator('.db-detail [data-d="close"]').click().catch(() => {});
// 6. Lösen und Vollbild
await p.getByRole("link", { name: /Lösen/ }).click();
R.detach = await p.evaluate(() => window.__opened.at(-1));
const fsBtn = p.getByRole("button", { name: /Vollbild/ }).first();
if (await fsBtn.isVisible().catch(() => false)) { await fsBtn.click(); await p.waitForTimeout(400); await p.screenshot({ path: out + "6-vollbild.png" }); R.fullscreenExit = await p.getByRole("button", { name: /Vollbild beenden/ }).click().then(() => true, () => false); await p.waitForTimeout(300); }
// 7. Zurück zur Liste
R.back = await p.getByRole("button", { name: /Zurück zu Tickets/ }).click({ timeout: 5000 }).then(() => true, () => false);
await p.waitForTimeout(1500);
await p.getByRole("button", { name: TITLE, exact: true }).first().waitFor({ timeout: 10000 }).then(() => R.listed = true, () => R.listed = false);
await p.screenshot({ path: out + "7-liste.png" });
console.log(JSON.stringify({ R, errs: errs.slice(0, 8) }, null, 1));
await b.close();

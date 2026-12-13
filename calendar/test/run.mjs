import { chromium } from "@playwright/test";
const dark = process.argv[2] === "dark";
const PORT = process.env.PORT ?? 5197;
const out = (process.env.SHOTS ?? process.env.HOME + "/.buzz/OUTBOX") + "/kalender_" + (dark ? "dunkel" : "hell") + "_";
const CH = "11111111-1111-4111-8111-111111111111";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
const q = (extra) => `http://localhost:${PORT}/?${dark ? "dark=1&" : ""}${extra ?? ""}`;
await p.goto(q());
await p.getByRole("button", { name: /Kanal wählen|Alle Kanäle/ }).first().waitFor({ timeout: 30000 });
await p.getByRole("button", { name: /Kanal wählen|Alle Kanäle/ }).first().click();
await p.getByRole("option", { name: /^#infra/ }).click();
await p.waitForTimeout(500);
await p.screenshot({ path: out + "1-monat-leer.png" });
// Anlegen über den Dialog
await p.getByRole("button", { name: "Neuer Termin", exact: true }).click();
await p.getByLabel("Titel", { exact: true }).fill("Infra-Sync: Kalender-Plugin");
const today = new Date(); const d = new Date(today.getFullYear(), today.getMonth(), Math.min(today.getDate() + 2, 27));
const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
await p.getByLabel("Datum", { exact: true }).fill(key);
await p.getByLabel("Beginn", { exact: true }).fill("14:00");
await p.getByLabel("Ende", { exact: true }).fill("15:30");
await p.getByLabel("Ort oder Link").fill("Raum 2.14 / Teams");
await p.getByLabel("Kurzbeschreibung", { exact: true }).fill("Kalender-Plugin vorstellen und testen");
await p.getByRole("checkbox", { name: /Lisa/ }).click();
await p.screenshot({ path: out + "2-anlegen.png" });
await p.getByRole("button", { name: "Anlegen" }).click();
await p.getByRole("button", { name: /Infra-Sync/ }).first().waitFor();
// Ganztägig über Klick auf einen Tag
await p.getByRole("button", { name: /^Neuer Termin am/ }).nth(10).click();
await p.getByLabel("Titel", { exact: true }).fill("Team-Klausur");
await p.getByText("Ganztägig").click();
await p.getByRole("button", { name: "Anlegen" }).click();
await p.waitForTimeout(600);
// Agent legt Termin an (postet Karte), sagt zu
const tools = await p.evaluate(async (ch) => {
  const T = window.__tools, cl = { key: "agent" }, cx = { channel: ch };
  const d = new Date(); d.setDate(d.getDate() + 5);
  const day = d.toISOString().slice(0, 10);
  const made = JSON.parse(await T.calendar_create.call(cl, cx, { title: "Relay-Wartung", start: day + "T09:00", duration_minutes: 30, location: "online", summary: "Kurz offline" }));
  const list = JSON.parse(await T.calendar_list.call(cl, cx, { channel: "here" }));
  const sync = list.find((e) => e.title.startsWith("Infra-Sync"));
  const r = JSON.parse(await T.calendar_rsvp.call(cl, cx, { id: sync.short_id, status: "accepted" }));
  const upd = JSON.parse(await T.calendar_update.call(cl, cx, { id: made.short_id, location: "Jitsi" }));
  const ics = await T.calendar_ics.call(cl, cx, {});
  const signer = window.__events.filter((e) => e.kind === 45010).at(-1).pubkey.slice(0, 4);
  return { made: [made.title, made.start, made.posted], count: list.length, rsvp: r.status, upd: upd.location, ics: (ics.match(/BEGIN:VEVENT/g) || []).length, signer, msgs: window.__messages.length };
}, CH);
await p.getByRole("button", { name: "Aktualisieren" }).click();
await p.waitForTimeout(800);
await p.screenshot({ path: out + "3-monat.png" });
// Detail + Zusage
await p.getByRole("button", { name: /Infra-Sync/ }).first().click();
await p.getByRole("dialog").waitFor();
await p.getByRole("button", { name: /Zusage/ }).first().click();
await p.waitForTimeout(600);
await p.screenshot({ path: out + "4-detail.png" });
await p.getByRole("button", { name: "Schließen" }).click();
// Liste
await p.getByRole("button", { name: "Liste" }).click();
await p.waitForTimeout(400);
await p.screenshot({ path: out + "5-liste.png" });
// Vollbild
await p.getByRole("button", { name: "Vollbild", exact: true }).click();
await p.waitForTimeout(500);
await p.screenshot({ path: out + "6-vollbild.png" });
await p.getByRole("button", { name: "Vollbild beenden" }).click();
// Chat mit Karte: Nachrichten aus diesem Lauf übernehmen
const state = await p.evaluate(() => ({ events: window.__events, messages: window.__messages }));
await p.addInitScript((s) => { window.__seed = s; }, state);
await p.goto(q("chat=1"));
await p.evaluate((s) => { window.__events.push(...s.events.filter((e) => e.kind === 45010)); window.__messages.push(...s.messages); window.__rerender(); }, state);
await p.getByText(/Relay-Wartung/).first().waitFor({ timeout: 10000 });
await p.waitForTimeout(800);
// Termin über den Knopf im Eingabefeld
await p.getByRole("button", { name: "Termin anlegen" }).click();
await p.getByLabel("Titel", { exact: true }).fill("Kaffee mit Lisa");
await p.getByRole("button", { name: "Anlegen" }).click();
await p.waitForTimeout(500);
const draft = await p.locator("#draft").textContent();
// Draft als gesendete Nachricht
await p.evaluate((t) => { window.__messages.push({ id: "msgx", channelId: "11111111-1111-4111-8111-111111111111", content: "Wer kommt mit?\n\n" + t, authorId: "a".repeat(64) }); window.__rerender(); }, draft);
await p.waitForTimeout(800);
await p.getByRole("button", { name: /Vielleicht/ }).last().click();
await p.waitForTimeout(600);
await p.screenshot({ path: out + "7-chat-karten.png", fullPage: true });
await p.getByRole("button", { name: "Im Kalender öffnen" }).first().click();
const opened = await p.evaluate(() => window.__opened);
console.log(JSON.stringify({ tools, draft, opened, errors: errs.slice(0, 10) }, null, 1));
await b.close();

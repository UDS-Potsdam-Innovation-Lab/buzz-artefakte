// „Alle Kanäle“: Tickets aus mehreren Kanälen auf einem Board, Anlegen mit Kanalwahl, „Nur meine“, Agent-Liste ohne Kanal.
import { chromium } from "@playwright/test";
const dark = process.argv[2] === "dark";
const out = (process.env.SHOTS ?? process.env.HOME + "/.buzz/OUTBOX") + "/tickets_alle_" + (dark ? "dunkel" : "hell") + "_";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
await p.goto("http://localhost:5198/" + (dark ? "?dark=1" : ""));
// Standard ohne gespeicherte Wahl: Alle Kanäle
await p.getByRole("button", { name: "Kanal wählen" }).waitFor({ timeout: 30000 });
const startLabel = await p.getByRole("button", { name: "Kanal wählen" }).innerText();
await p.getByRole("button", { name: "Kanal wählen" }).click();
await p.getByRole("dialog").waitFor();
await p.waitForTimeout(400);
const firstOption = await p.getByRole("option").first().innerText();
await p.screenshot({ path: out + "1-auswahl.png" });
await p.getByRole("option", { name: /Alle Kanäle/ }).click();
async function create(title, chan, people = []) {
  await p.getByRole("button", { name: "Neues Ticket", exact: true }).click();
  await p.getByLabel("Kanal", { exact: true }).selectOption({ label: chan });
  await p.getByLabel("Titel").fill(title);
  for (const who of people) await p.getByRole("checkbox", { name: new RegExp(who) }).click();
  if (title.startsWith("Pförtner")) await p.screenshot({ path: out + "2-anlegen.png" });
  await p.getByRole("button", { name: "Anlegen" }).click();
  await p.getByText(title).waitFor();
}
// Anlegen ohne Kanal ist gesperrt
await p.getByRole("button", { name: "Neues Ticket", exact: true }).click();
await p.getByLabel("Titel").fill("x");
const blocked = await p.getByRole("button", { name: "Anlegen" }).isDisabled();
await p.getByRole("button", { name: "Schließen" }).click();
await create("Pförtner ausrollen", "#infra", ["jan", "Infra"]);
await create("Newsletter Dezember", "#allgemein", ["Lisa"]);
await create("Testboard aufräumen", "#whiteboards-test");
// Agent legt in #allgemein an und weist jan zu
const agent = await p.evaluate(async () => {
  const T = window.__tools, cl = { key: "agent" };
  await T.tickets_create.call(cl, {}, { title: "Agent: Raumplan prüfen", channel: "22222222-2222-4222-8222-222222222222", assignees: ["a".repeat(64)] });
  const all = JSON.parse(await T.tickets_list.call(cl, {}, {}));
  const here = JSON.parse(await T.tickets_list.call(cl, { channel: "11111111-1111-4111-8111-111111111111" }, { channel: "here" }));
  const upd = JSON.parse(await T.tickets_update.call(cl, {}, { id: all.find((t) => t.title === "Pförtner ausrollen").id, status: "in_progress" }));
  return { all: all.length, channels: [...new Set(all.map((t) => t.channel_name))].sort(), here: here.length, upd: upd.status };
});
await p.getByRole("button", { name: "Aktualisieren" }).click();
await p.getByText("Agent: Raumplan prüfen").waitFor();
await p.waitForTimeout(500);
// Verschieben über Menü funktioniert kanalübergreifend
await p.getByRole("button", { name: "Status von „Testboard aufräumen“ ändern" }).click();
await p.getByRole("menuitem", { name: "→ Erledigt" }).click();
await p.waitForTimeout(800);
await p.screenshot({ path: out + "3-board.png" });
const chips = await p.locator('span[title="Kanal"]').allInnerTexts();
// Nur meine
await p.getByRole("switch", { name: "Nur meine" }).click();
await p.waitForTimeout(300);
const mine = await p.getByRole("listitem").count();
await p.screenshot({ path: out + "4-nur-meine.png" });
await p.getByRole("switch", { name: "Nur meine" }).click();
// Karte öffnen
await p.getByText("Newsletter Dezember").click();
await p.getByRole("dialog").waitFor();
await p.waitForTimeout(300);
const editHasChannelSelect = await p.getByLabel("Kanal", { exact: true }).count();
await p.screenshot({ path: out + "5-bearbeiten.png" });
await p.getByRole("button", { name: "Schließen" }).click();
// Einzelkanal zeigt nur dessen Tickets; Wahl bleibt gespeichert
await p.getByRole("button", { name: "Kanal wählen" }).click();
await p.getByRole("option", { name: /^#infra/ }).click();
await p.waitForTimeout(600);
const infraOnly = await p.getByRole("listitem").count();
const neben = await p.getByRole("button", { name: "Neben Chat" }).count();
console.log(JSON.stringify({ startLabel, firstOption: firstOption.split("\n")[0], blocked, agent, chips, mine, editHasChannelSelect, infraOnly, neben, errors: errs.slice(0, 10) }));
await b.close();

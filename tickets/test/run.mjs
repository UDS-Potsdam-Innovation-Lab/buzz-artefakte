import { chromium } from "@playwright/test";
const dark = process.argv[2] === "dark";
const out = (process.env.SHOTS ?? process.env.HOME + "/.buzz/OUTBOX") + "/tickets_" + (dark ? "dunkel" : "hell") + "_";
const CH = "11111111-1111-4111-8111-111111111111";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
await p.goto("http://localhost:5198/" + (dark ? "?dark=1" : ""));
await p.getByRole("button", { name: /Kanal wählen/ }).waitFor({ timeout: 30000 });
await p.getByRole("button", { name: /Kanal wählen/ }).click();
await p.getByRole("option", { name: /^#infra/ }).click();
await p.getByText("Keine offenen Tickets.").waitFor();
await p.screenshot({ path: out + "1-leer.png" });
// Anlegen mit Zuständigen (Mensch + Agent)
await p.getByRole("button", { name: "Neues Ticket", exact: true }).click();
await p.getByLabel("Titel").fill("Pförtner auf Coolify ausrollen");
await p.getByLabel("Beschreibung").fill("Login per Buzz-Identität vor privaten Apps.\nPlan: PLANS/COOLIFY_APPS_PLUGIN.md");
await p.getByRole("checkbox", { name: /Lisa/ }).click();
await p.getByRole("checkbox", { name: /Infra/ }).click();
await p.screenshot({ path: out + "2-anlegen.png" });
await p.getByRole("button", { name: "Anlegen" }).click();
await p.getByText("Pförtner auf Coolify ausrollen").waitFor();
for (const t of ["Whiteboard Detach prüfen", "Sheets-Format an nips#1189"]) {
  await p.getByRole("button", { name: "Neues Ticket", exact: true }).click();
  await p.getByLabel("Titel").fill(t);
  await p.getByRole("button", { name: "Anlegen" }).click();
  await p.getByText(t).waitFor();
}
// Verschieben über das Kartenmenü
await p.getByRole("button", { name: "Status von „Pförtner auf Coolify ausrollen“ ändern" }).click();
await p.getByRole("menuitem", { name: "→ In Arbeit" }).click();
await p.waitForTimeout(800);
// Verschieben per Drag & Drop
await p.getByText("Sheets-Format an nips#1189").dragTo(p.getByRole("region", { name: "Erledigt" }));
await p.mouse.move(5, 5); await p.mouse.down(); await p.mouse.up();
await p.waitForTimeout(800);
// Agent-Werkzeug: signiert als Agent, übernimmt ein Ticket
const tools = await p.evaluate(async (ch) => {
  const T = window.__tools, cl = { key: "agent" }, cx = { channel: ch };
  const made = JSON.parse(await T.tickets_create.call(cl, cx, { title: "Agent: Relay-Status prüfen", assignees: ["e".repeat(64)] }));
  const list = JSON.parse(await T.tickets_list.call(cl, cx, {}));
  const wb = list.find((t) => t.title.startsWith("Whiteboard"));
  const upd = JSON.parse(await T.tickets_update.call(cl, cx, { id: wb.id, status: "in_progress", add_assignees: ["e".repeat(64)] }));
  const signer = window.__events.filter((e) => e.kind === 45010).at(-1).pubkey.slice(0, 4);
  const creatorTag = window.__events.find((e) => e.tags.some((t) => t[0] === "d" && t[1] === made.id)).tags.find((t) => t[0] === "creator")[1].slice(0, 4);
  return { made: made.title, count: list.length, upd: [upd.status, upd.assignees.length], signer, creatorTag };
}, CH);
await p.getByRole("button", { name: "Aktualisieren" }).click();
await p.waitForTimeout(800);
await p.screenshot({ path: out + "3-board.png" });
// Bearbeiten-Dialog
await p.getByText("Pförtner auf Coolify ausrollen").click();
await p.getByRole("dialog").waitFor();
await p.waitForTimeout(300);
await p.screenshot({ path: out + "4-bearbeiten.png" });
await p.getByRole("button", { name: "Schließen" }).click();
// Vollbild
await p.getByRole("button", { name: "Vollbild", exact: true }).click();
await p.waitForTimeout(600);
await p.screenshot({ path: out + "5-vollbild.png" });
await p.getByRole("button", { name: "Vollbild beenden" }).click();
// Spalten-Inhalte
const cols = {};
for (const c of ["Offen", "In Arbeit", "Erledigt"]) cols[c] = await p.getByRole("region", { name: c }).getByRole("listitem").count();
const panel = await p.evaluate(() => Boolean(window.__panels?.board?.channelMenu));
console.log(JSON.stringify({ tools, cols, panel, errors: errs.slice(0, 10) }));
await b.close();

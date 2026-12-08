// Kurz-IDs und Untertickets: Anlegen über Kartenmenü, Elternticket im Dialog, Fortschritt am Elternticket,
// Suche nach #ID, Kopieren der ID, Agent-Werkzeuge mit Kurz-ID und parent, Zyklus-Schutz.
// Aufruf: PORT=5198 node run-unter.mjs [dark]; Screenshots tickets_unter_*.png in $SHOTS.
import { chromium } from "@playwright/test";
const dark = process.argv[2] === "dark";
const port = process.env.PORT ?? "5198";
const out = (process.env.SHOTS ?? process.env.HOME + "/.buzz/OUTBOX") + "/tickets_unter_" + (dark ? "dunkel" : "hell") + "_";
const CH = "11111111-1111-4111-8111-111111111111";
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 1280, height: 800 }, permissions: ["clipboard-read", "clipboard-write"] });
const p = await c.newPage();
const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("dialog", (d) => { errs.push("DIALOG " + d.message()); d.dismiss(); });
await p.goto(`http://localhost:${port}/` + (dark ? "?dark=1" : ""));
await p.getByRole("button", { name: /Kanal wählen|Alle Kanäle/ }).first().waitFor({ timeout: 30000 });
await p.getByRole("button", { name: /Kanal wählen|Alle Kanäle/ }).first().click();
await p.getByRole("option", { name: /^#infra/ }).click();
await p.getByText("Keine offenen Tickets.").waitFor();
const make = async (title) => {
  await p.getByRole("button", { name: "Neues Ticket", exact: true }).click();
  await p.getByLabel("Titel").fill(title);
  await p.getByRole("button", { name: "Anlegen" }).click();
  await p.getByText(title, { exact: true }).waitFor();
};
await make("Coolify-Apps-Plugin: eigenes Panel");
// Unterticket über das Kartenmenü
await p.getByRole("button", { name: "Status von „Coolify-Apps-Plugin: eigenes Panel“ ändern" }).click();
await p.getByRole("menuitem", { name: "Unterticket anlegen …" }).click();
await p.getByRole("dialog").waitFor();
const preset = await p.getByLabel("Elternticket").evaluate((s) => s.options[s.selectedIndex].text);
await p.getByLabel("Titel").fill("Vollbild und Detach");
await p.screenshot({ path: out + "1-unterticket-anlegen.png" });
await p.getByRole("button", { name: "Anlegen" }).click();
await p.getByText("Vollbild und Detach", { exact: true }).waitFor();
// Zweites Unterticket über den Dialog des Elterntickets
await p.getByRole("button", { name: "Coolify-Apps-Plugin: eigenes Panel", exact: true }).click();
await p.getByRole("button", { name: "+ Unterticket" }).click();
await p.getByLabel("Titel").fill("UI-Test mit Screenshots");
await p.getByRole("button", { name: "Anlegen" }).click();
await p.getByText("UI-Test mit Screenshots", { exact: true }).waitFor();
// Drittes Ticket normal anlegen und im Dialog umhängen
await make("Übergabe an Lisa");
await p.getByRole("button", { name: "Übergabe an Lisa", exact: true }).click();
const parentOpt = await p.getByLabel("Elternticket").evaluate((s) => [...s.options].find((o) => o.text.includes("eigenes Panel")).value);
await p.getByLabel("Elternticket").selectOption(parentOpt);
await p.getByRole("button", { name: "Speichern" }).click();
await p.waitForTimeout(600);
// Ein Unterticket erledigen
await p.getByRole("button", { name: "Status von „UI-Test mit Screenshots“ ändern" }).click();
await p.getByRole("menuitem", { name: "→ Erledigt" }).click();
await p.waitForTimeout(800);
await p.screenshot({ path: out + "2-board.png" });
const badge = await p.getByText("☑ 1/3").count();
// Dialog des Elterntickets: ID, Untertickets mit Fortschritt
await p.getByRole("button", { name: "Coolify-Apps-Plugin: eigenes Panel", exact: true }).click();
await p.getByRole("dialog").waitFor(); await p.waitForTimeout(300);
await p.screenshot({ path: out + "3-elternticket.png" });
const kids = await p.getByRole("list", { name: "Untertickets" }).getByRole("listitem").count();
// Zyklus-Schutz: Untertickets fehlen in der Elternwahl des Elterntickets
const parentChoices = await p.getByLabel("Elternticket").evaluate((s) => [...s.options].map((o) => o.text));
const cycleFree = !parentChoices.some((t) => /Vollbild|UI-Test|Übergabe/.test(t));
// ID kopieren
const idText = await p.getByRole("dialog").getByRole("button", { name: /^ID #[0-9a-f]{6} kopieren$/ }).textContent();
await p.getByRole("dialog").getByRole("button", { name: /^ID #[0-9a-f]{6} kopieren$/ }).click();
const clip = await p.evaluate(() => navigator.clipboard.readText());
await p.getByRole("button", { name: "Schließen" }).click();
// Suche nach Kurz-ID: Elternticket + seine Untertickets
await p.getByRole("searchbox", { name: "Tickets suchen" }).fill(idText);
await p.waitForTimeout(300);
const found = await p.getByRole("listitem").count();
await p.screenshot({ path: out + "4-suche-id.png" });
await p.getByRole("searchbox", { name: "Tickets suchen" }).fill("");
// Agent-Werkzeuge: Kurz-ID, parent, Zyklus, Lösen
const tools = await p.evaluate(async ([ch, short]) => {
  const T = window.__tools, cl = { key: "agent" }, cx = { channel: ch };
  const sub = JSON.parse(await T.tickets_create.call(cl, {}, { title: "Agent-Unterticket", parent: short }));
  const upd = JSON.parse(await T.tickets_update.call(cl, cx, { id: sub.short_id, status: "in_progress" }));
  let cycle = "";
  try { await T.tickets_update.call(cl, cx, { id: short, parent: sub.short_id }); } catch (e) { cycle = String(e.message); }
  const list = JSON.parse(await T.tickets_list.call(cl, cx, {}));
  const parent = list.find((t) => t.short_id === short);
  const loose = JSON.parse(await T.tickets_update.call(cl, cx, { id: sub.id, parent: "" }));
  const evt = window.__events.filter((e) => e.tags.some((t) => t[0] === "d" && t[1] === sub.id)).at(0);
  return { subParent: sub.parent_short_id, subChannel: sub.channel, updShort: upd.short_id, cycle: cycle.slice(0, 40), subtickets: parent.subtickets?.length, loose: loose.parent ?? null, parentTag: evt.tags.find((t) => t[0] === "parent")?.[1]?.slice(0, 8) };
}, [CH, idText]);
// Fremde Tags/Inhaltsfelder bleiben beim Bearbeiten erhalten
const keep = await p.evaluate(async (ch) => {
  const ev = window.__events, id = "deadbeef-0000-4000-8000-000000000001";
  ev.push({ kind: 45010, pubkey: "f".repeat(64), created_at: Math.floor(Date.now() / 1000) - 5, id: "9".repeat(64),
    content: JSON.stringify({ version: 3, description: "fremd", images: [], due: "2027-01-01" }),
    tags: [["ar", "1"], ["d", id], ["h", ch], ["type", "buzz.task"], ["title", "Fremdes Ticket"], ["op", "create"], ["status", "todo"], ["project", "p-1"]] });
  await window.__tools.tickets_update.call({ key: "agent" }, { channel: ch }, { id: "deadbeef", status: "done" });
  const last = ev.filter((e) => e.tags.some((t) => t[0] === "d" && t[1] === id)).at(-1);
  return { project: last.tags.find((t) => t[0] === "project")?.[1], due: JSON.parse(last.content).due, status: last.tags.find((t) => t[0] === "status")[1] };
}, CH);
await p.getByRole("button", { name: "Aktualisieren" }).click();
await p.waitForTimeout(800);
await p.getByRole("button", { name: "Vollbild", exact: true }).click();
await p.waitForTimeout(600);
await p.screenshot({ path: out + "5-vollbild.png" });
console.log(JSON.stringify({ preset, badge, kids, cycleFree, idText, clip, found, tools, keep, errors: errs.slice(0, 10) }, null, 1));
await b.close();

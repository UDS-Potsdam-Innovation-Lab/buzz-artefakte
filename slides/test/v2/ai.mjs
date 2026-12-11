// „Mit KI“: Auftrag aus dem Editor an den Agenten im Chat-Kanal (WebKit, echtes Host-CSS + CSP).
// Prüft: Nachricht mit Erwähnung + Link, Agent bekommt Bearbeiten-Zugriff, Änderung des Agenten kommt live, Hinweis ohne Agent.
// Aufruf: PLAYWRIGHT=<playwright/index.mjs> OUT=<ordner> node test/v2/ai.mjs  (Server in test/v2 auf Port 5412)
const pw = await import(process.env.PLAYWRIGHT);
const O = (process.env.OUT ?? "/tmp") + "/";
const b = await pw[process.env.ENGINE ?? "webkit"].launch();
const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };
async function page(chat, mode = "light") {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  p.on("pageerror", (e) => problems.push(`${chat} pageerror: ${e.message}`));
  await p.exposeFunction("hostBytes", async (url) => { const r = await fetch(url); return { status: r.status, b64: Buffer.from(await r.arrayBuffer()).toString("base64") }; });
  await p.goto(`http://localhost:5412/index-host.html?mode=${mode}&chat=${chat}`);
  await p.waitForFunction(() => window.ready);
  await p.getByRole("button", { name: "Neuer Foliensatz" }).first().click();
  await p.getByRole("button", { name: /FWU/ }).first().click();
  await p.getByRole("form", { name: "Mit KI ändern" }).waitFor({ timeout: 20000 });
  await p.waitForTimeout(2500);
  return p;
}
{
  const p = await page("agent");
  const form = p.getByRole("form", { name: "Mit KI ändern" });
  await form.getByLabel("Auftrag an die KI").fill("Mach daraus 5 Folien zur Pilotphase");
  await p.screenshot({ path: `${O}ai-eingabe.png` });
  await form.getByRole("button", { name: "An Fizz" }).click();
  await form.getByRole("status").filter({ hasText: "Auftrag an Fizz" }).waitFor({ timeout: 8000 }).catch(() => problems.push("keine Bestätigung"));
  const sent = await p.evaluate(() => window.sent);
  check(sent.length === 1, "keine Nachricht gesendet");
  check(sent[0]?.mentions?.[0] === "c".repeat(64), "Agent nicht erwähnt");
  check(/^@Fizz Mach daraus 5 Folien/.test(sent[0]?.text ?? ""), "Text falsch: " + sent[0]?.text);
  check(/route\.view=p&route\.channel=/.test(sent[0]?.text ?? ""), "Link fehlt");
  const role = await p.evaluate(async () => { const me = window.storeFor("me"); const [d] = await me.list(); return (await me.sharing(d)).roles["c".repeat(64)]; });
  check(role === "member", "Agent hat keinen Bearbeiten-Zugriff: " + role);
  // Der Agent ändert den Satz (wie slides_update): die Änderung muss live erscheinen.
  await p.evaluate(async () => {
    const me = window.storeFor("me"); const [d] = await me.list();
    const agent = window.storeFor("agent"); const cur = await agent.get(d.channel, d.id);
    const deck = structuredClone(cur.deck); deck.slides.push(structuredClone(deck.slides[0])); deck.slides[1].id = "neu12345";
    await agent.save(cur, deck, undefined, "Pilotphase");
  });
  await p.getByRole("button", { name: "Folie 2" }).waitFor({ timeout: 8000 }).catch(() => problems.push("Änderung des Agenten kam nicht live an"));
  await p.getByText("hat den Foliensatz geändert").waitFor({ timeout: 5000 }).catch(() => problems.push("kein Hinweis auf Agenten-Änderung"));
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${O}ai-live.png` });
  // Umfang „Folie“: Text nennt die Folie.
  await form.getByLabel("Umfang").selectOption("slide");
  await form.getByLabel("Auftrag an die KI").fill("kürzer");
  await form.getByRole("button", { name: "An Fizz" }).click();
  await p.waitForFunction(() => window.sent.length === 2, null, { timeout: 5000 }).catch(() => problems.push("zweite Nachricht fehlt"));
  const t2 = await p.evaluate(() => window.sent[1]?.text ?? "");
  check(/Folie \d von 2/.test(t2) && /index \d/.test(t2), "Folien-Auftrag ohne Folie: " + t2);
  await p.close();
}
{
  const p = await page("leer", "dark");
  await p.getByText("In diesem Kanal ist kein Agent").waitFor({ timeout: 5000 }).catch(() => problems.push("kein Hinweis ohne Agent"));
  check(await p.getByRole("form", { name: "Mit KI ändern" }).getByRole("button", { name: "Senden" }).isDisabled(), "Senden ohne Agent nicht gesperrt");
  await p.screenshot({ path: `${O}ai-ohne-agent.png` });
  await p.close();
}
await b.close();
console.log(problems.length ? "PROBLEME:\n" + problems.join("\n") : "ai: alles ok");
process.exit(problems.length ? 1 : 0);

// PDF-Knopf in Tabellen, Tickets und Whiteboards (Buzz-CSP): node pdf.mjs <chromium|webkit> [dark] [narrow]
import { chromium, webkit } from "@playwright/test";
import fs from "node:fs";
const [eng = "chromium", ...flags] = process.argv.slice(2);
const dark = flags.includes("dark"), narrow = flags.includes("narrow");
const dir = process.env.SHOTS_DIR ?? "./shots"; fs.mkdirSync(dir, { recursive: true });
const CSP = ["default-src 'self'", "script-src 'self' blob: 'wasm-unsafe-eval'", "connect-src 'self' ipc: http://ipc.localhost http://localhost:5301 wss: ws:",
  "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob: https: http://localhost:*"].join("; ");
const b = await (eng === "webkit" ? webkit : chromium).launch(eng === "webkit" ? {} : { args: ["--disable-features=LocalNetworkAccessChecks"] });
const R = {}, errs = [];
for (const [plugin, neu] of [["sheets", "Neue Tabelle"], ["tickets", "Tickets"], ["whiteboard", "Neues Whiteboard"]]) {
  const p = await b.newPage({ viewport: narrow ? { width: 460, height: 900 } : { width: 1360, height: 860 } });
  p.on("pageerror", (e) => errs.push(plugin + ": " + e)); p.on("console", (m) => m.type() === "error" && errs.push(plugin + ": " + m.text()));
  await p.route("http://localhost:5194/?*", async (route) => {
    const r = await route.fetch(); const html = await r.text();
    await route.fulfill({ response: r, body: html.replace("</head>", `<meta http-equiv="Content-Security-Policy" content="${CSP}"></head>`) });
  });
  await p.goto(`http://localhost:5194/?plugin=${plugin}${dark ? "&dark=1" : ""}`);
  const verbinden = p.getByRole("link", { name: /Im Browser verbinden/ }), anlegen = p.getByRole("button", { name: neu }).first();
  await verbinden.or(anlegen).first().waitFor({ timeout: 30000 });
  if (await verbinden.isVisible()) {
    await verbinden.click();
    await p.evaluate(() => window.__shim("/confirm", { link: window.__opened.at(-1) }));
    await p.getByRole("button", { name: "Ich habe verbunden" }).click();
  }
  await anlegen.click({ timeout: 20000 });
  await p.getByRole("listbox", { name: "Kanäle" }).getByRole("option", { name: /infra/ }).first().click();
  await p.getByLabel("Titel").fill(`Tickets PDF ${eng} ${flags.join(" ")}`.trim());
  await p.getByRole("button", { name: "Anlegen" }).click();
  await p.getByText("Live", { exact: true }).waitFor({ timeout: 30000 });
  const knopf = p.getByRole("button", { name: "PDF", exact: true });
  const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 60000 }), knopf.click()]);
  await p.getByText(/^PDF gespeichert: /).waitFor({ timeout: 10000 });
  const kopf = fs.readFileSync(await dl.path()).subarray(0, 5).toString();
  await p.screenshot({ path: `${dir}/pdf_${plugin}_${eng}_${flags.join("_")}.png` });
  // Fehler vom Server steht im Kopf, der Knopf geht danach wieder
  await p.route("http://localhost:5301/request", async (route) => (route.request().postData() ?? "").includes("export.pdf")
    ? route.fulfill({ json: { status: 503, headers: {}, body: JSON.stringify({ error: "Der PDF-Dienst fehlt." }) }, headers: { "access-control-allow-origin": "*" } }) : route.continue());
  await knopf.click();
  const fehler = await p.getByText("PDF nicht erstellt: Der PDF-Dienst fehlt.").waitFor({ timeout: 10000 }).then(() => true, () => false);
  R[plugin] = { datei: dl.suggestedFilename(), pdf: kopf === "%PDF-", fehler, wiederFrei: await knopf.isEnabled(), ueberlauf: await p.evaluate(() => document.documentElement.scrollWidth > innerWidth) };
  await p.close();
}
console.log(JSON.stringify({ R, errs: errs.slice(0, 8) }, null, 1));
await b.close();

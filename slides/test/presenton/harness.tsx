// Testseite: rendert alle Layouts einer Presenton-Vorlage mit dem gebündelten Editor (ohne Buzz).
import { mountSlide, bridge } from "../../src/presenton/editor";
import { loadFonts } from "../../src/presenton/assets";
const params = new URLSearchParams(location.search);
const tpl = params.get("t") ?? "general";
const edit = params.get("edit") === "1";
bridge.assetBase = params.get("base") ?? "https://raw.githubusercontent.com/janrenz/buzz-folien-vorlagen/main";
bridge.template = tpl;
(async () => {
  const t = await (await fetch(`${bridge.assetBase}/${tpl}/template.json`)).json();
  await loadFonts(Object.keys(t.fonts ?? {})); // wie im Plugin: Schriften aus fonts.json
  const root = document.getElementById("root")!;
  const only = params.get("i");
  t.layouts.forEach((layout: any, i: number) => {
    if (only != null && String(i) !== only) return;
    const box = document.createElement("div");
    box.className = "card"; box.dataset.layout = layout.id;
    const label = document.createElement("p"); label.textContent = `${i}: ${layout.id}`;
    const host = document.createElement("div");
    box.append(label, host); root.append(box);
    mountSlide(host, { layout, edit, scale: Number(params.get("s") ?? 0.5), slideId: `s${i}`, index: i, fonts: t.fonts, onChange: (l) => ((window as any).lastChange = l) });
  });
  (window as any).ready = true;
})().catch((e) => { document.body.textContent = String(e?.stack ?? e); (window as any).ready = true; });

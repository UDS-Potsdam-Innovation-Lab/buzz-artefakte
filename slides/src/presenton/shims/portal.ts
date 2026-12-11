// Gemeinsamer Container für Presentons Overlays (Werkzeugleisten, Menüs, Dialoge), damit der
// auf .uds-presenton begrenzte Tailwind-Stil auch für Portale gilt.
let root: HTMLElement | null = null;
export function udsPortalRoot(): HTMLElement {
  if (root && root.isConnected) return root;
  root = document.createElement("div");
  root.className = "uds-presenton";
  root.dataset.plugin = "uds.slides";
  // Buzz stylt alle <button>, h1 … außerhalb von [data-buzz-ui] (dunkle Fläche im Dunkelmodus). Presenton bringt eigene Stile mit.
  root.dataset.buzzUi = "";
  root.style.cssText = "position:absolute;top:0;left:0;width:0;height:0;z-index:2147483000";
  document.body.appendChild(root);
  return root;
}

// Eigener React-Baum für Excalidraw, unabhängig vom React der Buzz-App.
// Wird erst beim ersten Öffnen geladen (lazy require im Plugin).
import React from "react";
import { createRoot } from "react-dom/client";
import { Excalidraw, convertToExcalidrawElements, restoreElements } from "@excalidraw/excalidraw";
import css from "@excalidraw/excalidraw/index.css";

let styleRefs = 0;
let styleEl = null;
function addStyle() {
  if (styleRefs++ === 0) {
    styleEl = document.createElement("style");
    styleEl.dataset.plugin = "uds.whiteboard";
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }
}
function removeStyle() {
  if (--styleRefs === 0 && styleEl) {
    styleEl.remove();
    styleEl = null;
  }
}

// mount(container, {scene, dark, onChange}) -> {update(scene), destroy()}
export function mount(container, { scene, dark, onChange, loadFiles }) {
  addStyle();
  const root = createRoot(container);
  let api = null;
  let lastSig = "";
  const loaded = new Set();
  const known = new Set(Object.keys(scene?.files ?? {}));
  let setTheme = null;
  async function load(refs) {
    const missing = Object.entries(refs ?? {}).filter(([id]) => !loaded.has(id));
    if (!missing.length || !loadFiles) return;
    missing.forEach(([id]) => loaded.add(id));
    const files = await loadFiles(Object.fromEntries(missing));
    if (files.length) api?.addFiles(files);
  }
  const sig = (elements) => elements.reduce((s, e) => s + e.id + ":" + e.version + ",", "");

  function Board() {
    const [isDark, setDark] = React.useState(dark);
    setTheme = setDark;
    return (
      <div style={{ position: "absolute", inset: 0 }}>
        <Excalidraw
          excalidrawAPI={(a) => { api = a; void load(scene?.files); }}
          initialData={{ elements: restoreElements(scene?.elements ?? [], null), appState: { ...(scene?.appState ?? {}), collaborators: new Map() }, scrollToContent: true }}
          theme={isDark ? "dark" : "light"}
          langCode="de-DE"
          UIOptions={{ canvasActions: { loadScene: false, saveToActiveFile: false, export: { saveFileToDisk: true } } }}
          onChange={(elements, appState, files) => {
            const fresh = {};
            for (const [id, f] of Object.entries(files ?? {})) if (!known.has(id) && f?.dataURL) fresh[id] = f;
            const s = sig(elements);
            if (s === lastSig && !Object.keys(fresh).length) return;
            lastSig = s;
            Object.keys(fresh).forEach((id) => { known.add(id); loaded.add(id); });
            onChange?.({ elements: elements.map((e) => ({ ...e })), appState: { viewBackgroundColor: appState.viewBackgroundColor } }, fresh);
          }}
        />
      </div>
    );
  }
  lastSig = sig(scene?.elements ?? []);
  root.render(<Board />);

  return {
    // Fremde Änderungen übernehmen, ohne eigene laufende Bearbeitung zu stören.
    update(next) {
      if (!api) return;
      const els = restoreElements(next?.elements ?? [], null);
      lastSig = sig(els);
      api.updateScene({ elements: els, appState: next?.appState?.viewBackgroundColor ? { viewBackgroundColor: next.appState.viewBackgroundColor } : undefined });
      Object.keys(next?.files ?? {}).forEach((id) => known.add(id));
      void load(next?.files);
    },
    // Buzz-Thema umgeschaltet
    setDark(d) { setTheme?.(!!d); },
    destroy() {
      root.unmount();
      removeStyle();
    },
  };
}

// Für Agents: vereinfachte Element-Beschreibungen in echte Excalidraw-Elemente umwandeln.
export function toElements(skeleton) {
  return convertToExcalidrawElements(skeleton, { regenerateIds: false });
}

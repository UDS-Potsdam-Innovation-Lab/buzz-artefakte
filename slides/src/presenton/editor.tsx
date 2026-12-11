// Eigener React-Baum für Presentons Folien-Editor (Konva), unabhängig vom React der Buzz-App.
// Quelle des Editors: vendor/presenton (Apache 2.0). Hier nur das Einhängen.
import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { TemplateV2KonvaSlide } from "@/components/slide-editor/surface/TemplateV2KonvaSlide";
import { bridge } from "./shims/bridge";
import css from "./editor.generated.css";

export { bridge };
export const SLIDE_W = 1280, SLIDE_H = 720;

let styleRefs = 0;
let styleEl: HTMLStyleElement | null = null;
function addStyle() {
  if (styleRefs++ === 0) {
    styleEl = document.createElement("style");
    styleEl.dataset.plugin = "uds.slides";
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }
}
function removeStyle() {
  if (--styleRefs === 0 && styleEl) { styleEl.remove(); styleEl = null; }
}

export type SlideProps = {
  layout: unknown;
  edit: boolean;
  scale: number;
  slideId: string;
  index: number;
  fonts?: unknown;
  /** Vorlage der Folie. Ihre /static/-Pfade werden pro Folie aufgelöst, nicht über das globale bridge.template:
   *  Mehrere Folien verschiedener Vorlagen (Vorlagen-Kacheln, Sammlung) rendern gleichzeitig, React rendert asynchron,
   *  und sonst gewinnt die zuletzt gesetzte Vorlage – Bilder kommen aus der falschen Vorlage oder fehlen. */
  template?: string;
  onChange?: (layout: unknown) => void;
};

// /static/x und static/x (ohne icons/, images/: die liegen in _shared) → absolute Adresse der Vorlage.
const OWN_STATIC = /^\/?static\/(?!icons\/|images\/)(.+)$/;
function mapStrings(v: unknown, f: (s: string) => string): unknown {
  if (typeof v === "string") return f(v);
  if (Array.isArray(v)) return v.map((x) => mapStrings(x, f));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, mapStrings(x, f)]));
  return v;
}
export function resolveTemplatePaths(layout: unknown, template?: string): unknown {
  if (!template || !bridge.assetBase) return layout;
  const base = `${bridge.assetBase}/${template}/static/`;
  return mapStrings(layout, (s) => { const m = s.match(OWN_STATIC); return m ? base + m[1] : s; });
}
export function unresolveTemplatePaths(layout: unknown, template?: string): unknown {
  if (!template || !bridge.assetBase) return layout;
  const base = `${bridge.assetBase}/${template}/static/`;
  return mapStrings(layout, (s) => (s.startsWith(base) ? "/static/" + s.slice(base.length) : s));
}

function Slide(p: SlideProps) {
  return (
    <div className="uds-presenton" data-buzz-ui="" style={{ width: SLIDE_W * p.scale, height: SLIDE_H * p.scale, position: "relative", overflow: "visible" }}>
      <div style={{ width: SLIDE_W, height: SLIDE_H, position: "relative", transform: `scale(${p.scale})`, transformOrigin: "top left" }}>
      <TemplateV2KonvaSlide
        layout={p.layout as any}
        isEditMode={p.edit}
        slideId={p.slideId}
        slideIndex={p.index}
        fonts={p.fonts}
        displayScale={p.scale}
        onLayoutChange={p.onChange as any}
      />
      </div>
    </div>
  );
}

/** Hängt eine Folie in container ein. update() rendert neu, destroy() räumt auf. */
export function mountSlide(container: HTMLElement, props: SlideProps) {
  addStyle();
  const root = createRoot(container);
  const render = (p: SlideProps) => {
    const layout = resolveTemplatePaths(p.layout, p.template);
    const onChange = p.onChange && ((l: unknown) => p.onChange?.(unresolveTemplatePaths(l, p.template)));
    root.render(<Provider store={store}><Slide {...p} layout={layout} onChange={onChange} /></Provider>);
  };
  render(props);
  return {
    update(next: SlideProps) { render(next); },
    destroy() { root.unmount(); removeStyle(); },
  };
}

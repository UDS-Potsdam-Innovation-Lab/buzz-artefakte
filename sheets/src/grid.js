// Tabellen-Raster mit jspreadsheet CE (MIT). Wird erst beim Öffnen geladen.
import jspreadsheet from "jspreadsheet-ce";
import css from "jspreadsheet-ce/dist/jspreadsheet.css";
import themes from "jspreadsheet-ce/dist/jspreadsheet.themes.css";
import jcss from "jsuites/dist/jsuites.css";
import { parseRef, ref } from "./store.js";

const DE = {
  "Copy": "Kopieren", "Paste": "Einfügen",
  "Insert a new column before": "Spalte links einfügen", "Insert a new column after": "Spalte rechts einfügen",
  "Insert a new row before": "Zeile oberhalb einfügen", "Insert a new row after": "Zeile unterhalb einfügen",
  "Delete selected columns": "Ausgewählte Spalten löschen", "Delete selected rows": "Ausgewählte Zeilen löschen",
  "Order ascending": "Aufsteigend sortieren", "Order descending": "Absteigend sortieren",
  "No records found": "Keine Einträge", "Search": "Suchen",
};

// Buzz-Farben für das Raster (hell und dunkel über die Buzz-Tokens).
const THEME = `
.uds-sheet { --border_color: var(--border-standard, #d0d0d0); --border_color_highlighted: var(--border-focus, #3b82f6);
  --header_background: var(--surface-inset, #f3f3f3); --header_color: var(--text-secondary, #444);
  --header_background_highlighted: var(--surface-control-selected, #dcdcdc); --header_color_highlighted: var(--text-primary, #000);
  --content_background: var(--surface-panel, #fff); --content_color: var(--text-primary, #000);
  --content_background_highlighted: rgba(59,130,246,.14); --content_color_highlighted: var(--text-primary, #000);
  --menu_background: var(--surface-popover, #fff); --menu_color: var(--text-primary, #000);
  --menu_background_highlighted: var(--surface-control-selected, #eee); --menu_color_highlighted: var(--text-primary, #000);
  --menu_box_shadow: 0 4px 16px rgba(0,0,0,.18); --selection: rgba(59,130,246,.12); --cursor: rgba(59,130,246,.22);
  font: inherit; color: var(--text-primary, inherit); }
.uds-sheet { --jss-border-color: var(--border-focus, #3b82f6); }
.uds-sheet .jss_spreadsheet, .uds-sheet .jss_worksheet { background-color: transparent; }
.uds-sheet .jss_worksheet { border-right-color: var(--border-standard, #ccc); border-bottom-color: var(--border-standard, #ccc); }
.uds-sheet .jss_worksheet > thead > tr > td { text-align: center !important; }
.uds-sheet .jss_container { max-width: 100%; }
.uds-sheet .jss_content { max-height: none; }
.uds-sheet .jtabs .jtabs-headers > div:not(.jtabs-border) { background-color: transparent; color: var(--text-secondary, #555);
  border-radius: var(--radius-control, 8px) var(--radius-control, 8px) 0 0; padding: 6px 16px; }
.uds-sheet .jtabs .jtabs-headers > div.jtabs-selected { background-color: var(--surface-inset, #e8e8e8); color: var(--text-primary, #000); }
.uds-sheet .jtabs .jtabs-headers > div > div { color: inherit; }
.uds-sheet .jtabs-add { display: none !important; }
.jcontextmenu { background: var(--surface-popover, #fff) !important; color: var(--text-primary, #000) !important; border: 1px solid var(--border-standard, #ddd); border-radius: 10px; }
.jcontextmenu > div { font: inherit !important; font-size: 13px !important; }
.jcontextmenu > div:hover { background: var(--surface-control-selected, #eee) !important; }
`;

let styleRefs = 0;
let styleEl = null;
function addStyle() {
  if (styleRefs++ === 0) {
    styleEl = document.createElement("style");
    styleEl.dataset.plugin = "uds.sheets";
    styleEl.textContent = jcss + "\n" + css + "\n" + themes + "\n" + THEME;
    document.head.appendChild(styleEl);
  }
}
function removeStyle() {
  if (--styleRefs === 0 && styleEl) { styleEl.remove(); styleEl = null; }
}

let ready = false;
function setup() {
  if (ready) return;
  ready = true;
  jspreadsheet.setDictionary(DE);
}

function toData(sheet) {
  let rows = 30, cols = 10;
  for (const k of Object.keys(sheet.cells ?? {})) {
    const p = parseRef(k);
    if (p) { cols = Math.max(cols, p[0] + 2); rows = Math.max(rows, p[1] + 5); }
  }
  const data = Array.from({ length: rows }, () => Array(cols).fill(""));
  for (const [k, v] of Object.entries(sheet.cells ?? {})) {
    const p = parseRef(k);
    if (p) data[p[1]][p[0]] = v;
  }
  return { data, cols };
}
function worksheetOptions(sheet) {
  const { data, cols } = toData(sheet);
  return {
    worksheetName: sheet.name,
    data,
    minDimensions: [cols, data.length],
    columns: Array.from({ length: cols }, (_, i) => ({ width: Number(sheet.widths?.[i]) || 110, align: "left" })),
    style: { ...(sheet.styles ?? {}) },
    allowComments: false,
  };
}

function readBook(el) {
  const sheets = [];
  for (const ws of el.spreadsheet?.worksheets ?? []) {
    const cells = {};
    const data = ws.getData(false, false) ?? [];
    data.forEach((row, r) => row.forEach((v, c) => { if (v !== "" && v != null) cells[ref(c, r)] = String(v); }));
    const styles = {};
    for (const [k, v] of Object.entries(ws.getStyle() ?? {})) if (v && v.trim()) styles[k] = v;
    const widths = {};
    const w = ws.getWidth();
    (Array.isArray(w) ? w : []).forEach((x, i) => { if (Number(x) && Number(x) !== 110) widths[i] = Number(x); });
    sheets.push({ name: ws.options.worksheetName, cells, styles, widths });
  }
  return { sheets };
}

// Unterschiede zwischen zwei Ständen als einzelne Änderungen (für das Zusammenführen).
export function diffBooks(a, b) {
  const edits = [];
  const names = new Set([...(a?.sheets ?? []).map((s) => s.name), ...(b?.sheets ?? []).map((s) => s.name)]);
  for (const name of names) {
    const sa = a?.sheets?.find((s) => s.name === name);
    const sb = b?.sheets?.find((s) => s.name === name);
    if (!sb) { edits.push({ kind: "dropsheet", sheet: name }); continue; }
    for (const field of ["cells", "styles", "widths"]) {
      const kind = field === "cells" ? "cell" : field === "styles" ? "style" : "width";
      const x = sa?.[field] ?? {}, y = sb[field] ?? {};
      for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) if (x[k] !== y[k]) edits.push({ kind, sheet: name, key: k, value: y[k] ?? "" });
    }
    if (!sa) edits.push({ kind: "cell", sheet: name, key: "__new", value: "" });
  }
  return edits;
}

// mount(container, {book, onChange}) -> {update(book), exec(cmd), destroy()}
export function mount(container, { book, onChange }) {
  setup();
  addStyle();
  // jspreadsheet setzt eigene Klassen auf el; das Thema hängt am Wrapper.
  const wrap = document.createElement("div");
  wrap.className = "uds-sheet";
  const el = document.createElement("div");
  wrap.appendChild(el);
  container.appendChild(wrap);
  let quiet = false;
  let last = book;
  let timer = 0;
  let lastSel = null; // Auswahl bleibt für die Symbolleiste erhalten
  const changed = () => {
    if (quiet) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const next = readBook(el);
      const edits = diffBooks(last, next).filter((e) => e.key !== "__new");
      if (!edits.length && next.sheets.length === last.sheets.length) return;
      last = next;
      onChange?.(next, edits);
    }, 150);
  };
  const EVENTS = new Set(["onafterchanges", "onchangestyle", "onresizecolumn", "oninsertrow", "ondeleterow", "oninsertcolumn", "ondeletecolumn", "oncreateworksheet", "ondeleteworksheet", "onrenameworksheet", "onmoverow", "onmovecolumn", "onsort", "onundo", "onredo", "onpaste"]);

  function build(b) {
    el.innerHTML = "";
    jspreadsheet(el, {
      tabs: true,
      toolbar: false,
      worksheets: (b.sheets?.length ? b.sheets : [{ name: "Tabelle1", cells: {} }]).map(worksheetOptions),
      contextMenu: (ws, x, y, _e, items, role) => {
        const T = (s) => DE[s] ?? s;
        if (role === "tabs") return [];
        const out = [];
        if (y != null || role === "cell" || role === "row") {
          out.push({ title: T("Insert a new row before"), onclick: () => ws.insertRow(1, Number(y ?? 0), true) });
          out.push({ title: T("Insert a new row after"), onclick: () => ws.insertRow(1, Number(y ?? 0)) });
        }
        if (x != null) {
          out.push({ title: T("Insert a new column before"), onclick: () => ws.insertColumn(1, Number(x), true) });
          out.push({ title: T("Insert a new column after"), onclick: () => ws.insertColumn(1, Number(x)) });
        }
        if (out.length) out.push({ type: "line" });
        if (y != null) out.push({ title: T("Delete selected rows"), onclick: () => { const rows = ws.getSelectedRows(); ws.deleteRow(Math.min(...(rows.length ? rows : [Number(y)])), Math.max(1, rows.length)); } });
        if (x != null) out.push({ title: T("Delete selected columns"), onclick: () => { const cols = ws.getSelectedColumns(); ws.deleteColumn(Math.min(...(cols.length ? cols : [Number(x)])), Math.max(1, cols.length)); } });
        if (x != null && role === "header") {
          out.push({ type: "line" });
          out.push({ title: T("Order ascending"), onclick: () => ws.orderBy(Number(x), 0) });
          out.push({ title: T("Order descending"), onclick: () => ws.orderBy(Number(x), 1) });
        }
        return out;
      },
      onevent: (name, ws, x1, y1, x2, y2) => {
        if (name === "onselection") lastSel = { ws, x1: Math.min(x1, x2), y1: Math.min(y1, y2), x2: Math.max(x1, x2), y2: Math.max(y1, y2) };
        if (EVENTS.has(name)) changed();
      },
    });
  }
  build(book);

  const current = () => {
    const ws = el.spreadsheet?.worksheets ?? [];
    const idx = el.spreadsheet?.getWorksheetActive?.() ?? 0;
    return ws[idx] ?? ws[0];
  };
  // Stil auf die letzte Auswahl anwenden (ein Klick auf die Symbolleiste hebt
  // die sichtbare Auswahl auf). Ein/Aus wie in Tabellenkalkulationen.
  function styleSelection(prop, value, toggle) {
    const sel = lastSel;
    if (!sel || !el.spreadsheet?.worksheets?.includes(sel.ws)) return;
    const ws = sel.ws;
    const first = ws.getStyle([sel.x1, sel.y1], prop);
    const v = toggle && first === value ? "" : value;
    const changes = {};
    for (let y = sel.y1; y <= sel.y2; y++) for (let x = sel.x1; x <= sel.x2; x++) {
      const k = ref(x, y);
      const rest = String(ws.getStyle(k) ?? "").split(";").map((t) => t.trim()).filter((t) => t && !t.startsWith(prop + ":"));
      if (v) rest.push(`${prop}: ${v}`);
      changes[k] = rest.join("; ");
    }
    ws.resetStyle(Object.fromEntries(Object.keys(changes).map((k) => [k, ""])), true);
    ws.setStyle(changes, null, null, true);
    ws.updateSelectionFromCoords?.(sel.x1, sel.y1, sel.x2, sel.y2);
    changed();
  }

  return {
    exec(cmd, arg) {
      const ws = current();
      if (!ws) return;
      if (cmd === "bold") styleSelection("font-weight", "bold", true);
      else if (cmd === "italic") styleSelection("font-style", "italic", true);
      else if (cmd === "align") styleSelection("text-align", arg);
      else if (cmd === "addRow") ws.insertRow(1);
      else if (cmd === "addColumn") ws.insertColumn(1);
      else if (cmd === "addSheet") {
        const names = new Set((el.spreadsheet.worksheets ?? []).map((w) => w.options.worksheetName));
        let n = names.size + 1;
        while (names.has("Tabelle" + n)) n++;
        ws.createWorksheet(worksheetOptions({ name: "Tabelle" + n, cells: {} }));
        changed();
      } else if (cmd === "renameSheet" && arg) {
        const idx = el.spreadsheet.getWorksheetActive();
        const taken = (el.spreadsheet.worksheets ?? []).some((w, i) => i !== idx && w.options.worksheetName === arg);
        if (taken) return false;
        ws.options.worksheetName = arg;
        const tab = el.querySelector(".jtabs-headers")?.children?.[idx];
        if (tab) tab.textContent = arg;
        changed();
      } else if (cmd === "deleteSheet") {
        if ((el.spreadsheet.worksheets ?? []).length > 1) { ws.deleteWorksheet(el.spreadsheet.getWorksheetActive()); changed(); }
      }
    },
    activeSheetName: () => current()?.options?.worksheetName ?? "",
    sheetCount: () => (el.spreadsheet?.worksheets ?? []).length,
    // Fremde Änderungen übernehmen: Zellen einzeln, Blattwechsel neu aufbauen.
    update(next) {
      const worksheets = el.spreadsheet?.worksheets ?? [];
      const sameSheets = worksheets.length === next.sheets.length && next.sheets.every((s, i) => worksheets[i]?.options.worksheetName === s.name);
      quiet = true;
      try {
        if (!sameSheets) { const active = el.spreadsheet?.getWorksheetActive?.() ?? 0; build(next); el.spreadsheet?.openWorksheet?.(Math.min(active, next.sheets.length - 1)); }
        else {
          for (const edit of diffBooks(last, next)) {
            const ws = worksheets[next.sheets.findIndex((s) => s.name === edit.sheet)];
            if (!ws) continue;
            if (edit.kind === "cell") {
              const p = parseRef(edit.key);
              if (!p) continue;
              while (ws.options.data.length <= p[1]) ws.insertRow(1);
              while ((ws.options.data[0]?.length ?? 0) <= p[0]) ws.insertColumn(1);
              ws.setValueFromCoords(p[0], p[1], edit.value ?? "", true);
            } else if (edit.kind === "style") { ws.resetStyle({ [edit.key]: "" }, true); if (edit.value) ws.setStyle({ [edit.key]: edit.value }, null, null, true); }
            else if (edit.kind === "width") ws.setWidth(Number(edit.key), Number(edit.value) || 110);
          }
        }
      } finally {
        quiet = false;
      }
      last = next;
    },
    destroy() {
      clearTimeout(timer);
      try { jspreadsheet.destroy(el); } catch { /* schon weg */ }
      wrap.remove();
      removeStyle();
    },
  };
}

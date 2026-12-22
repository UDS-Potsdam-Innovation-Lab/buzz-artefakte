// Tabellen auf CollabHub: Die Daten liegen in CollabHub (nicht mehr auf dem Relay), gebunden an
// einen Buzz-Kanal. Bearbeitet wird mit dem Tabellen-Editor von CollabHub, live über die Brücke.
import { hubPlugin, STORED_IN } from "../../shared/hub-plugin.js";
import { mount as mountSheet } from "collabhub-web/kinds/sheet.js";

export const inject = ["react", "pages", "panels", "agents", "relay", "host"];

const KIND = "sheet";
const ICON = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20%3E%20%3Cpath%20stroke%3D%22none%22%20d%3D%22M0%200h24v24H0z%22%20fill%3D%22none%22%20/%3E%20%3Cpath%20d%3D%22M3%205a2%202%200%200%201%202%20-2h14a2%202%200%200%201%202%202v14a2%202%200%200%201%20-2%202h-14a2%202%200%200%201%20-2%20-2v-14%22%20/%3E%20%3Cpath%20d%3D%22M3%2010h18%22%20/%3E%20%3Cpath%20d%3D%22M10%203v18%22%20/%3E%20%3C/svg%3E";

export function apply(ctx) {
  const { asAgent, need, reply, targetOf, open } = hubPlugin(ctx, {
    toolPrefix: "sheet",
    kind: KIND, title: "Tabellen", noun: "Tabelle", icon: ICON, placeholder: "Neue Tabelle",
    intro: `Tabellen gehören zu einem Kanal: Wer im Kanal ist, kann sie live bearbeiten, auch Agents. ${STORED_IN}.`,
    mount: mountSheet,
  });
  const rowsToCells = (rows, start = "A1") => {
    const m = /^([A-Z]+)(\d+)$/i.exec(start) ?? [, "A", "1"];
    const c0 = [...m[1].toUpperCase()].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1, r0 = Number(m[2]) - 1;
    const col = (n) => { let s = ""; n++; while (n) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; };
    const cells = {};
    (rows ?? []).forEach((row, r) => (Array.isArray(row) ? row : [row]).forEach((v, c) => { if (v !== "" && v != null) cells[col(c0 + c) + (r0 + r + 1)] = String(v); }));
    return cells;
  };

  ctx.agents.addInstructions({
    id: "usage",
    text: `Tabellen (wie Excel) gehören zu einem Kanal und liegen in CollabHub. Werkzeuge sheet_*: anlegen, lesen, Zellen setzen (Werte oder Formeln wie =SUMME(A1:A5)), Auswahl-Spalten mit festen Werten festlegen (sheet_select, z. B. Status oder Priorität), Zellen oder Zeilen je nach Wert einfärben (sheet_format, z. B. überfällig rot), neben dem Chat öffnen. Nach dem Anlegen den Titel nennen und sheet_open aufrufen. Beim ersten Mal kann ein Werkzeug einen Link zum Verbinden liefern: gib ihn deiner Person.`,
  });
  ctx.agents.addTool({
    name: "sheet_list",
    description: "Tabellen eines Kanals (Standard: diese Unterhaltung) mit id, Titel, letzter Änderung und Link.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) =>
      reply((await hub.list(signer, channel, KIND)).docs.map((d) => ({ id: d.id, title: d.title, updated: d.updated, url: d.url })))),
  });
  ctx.agents.addTool({
    name: "sheet_create",
    description: "Lege eine Tabelle im Kanal an (Standard: diese Unterhaltung). Optional rows: Zeilen ab A1, z. B. [[\"Name\",\"Betrag\"],[\"Miete\",\"900\"],[\"Summe\",\"=SUMME(B2:B2)\"]]. Optional auswahl: Spalten mit festen Werten ab Zeile 2, z. B. {\"C\":[\"Offen\",\"In Arbeit\",\"Erledigt\"]}. Liefert id und Link.",
    inputSchema: { type: "object", properties: { title: { type: "string" }, channel: { type: "string" }, rows: { type: "array", items: { type: "array", items: {} } }, auswahl: { type: "object", additionalProperties: { type: "array", items: { type: "string" } } } }, required: ["title"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer, channel) => {
      const d = await hub.create(signer, channel, KIND, need(args, "title"));
      if (args.rows?.length) await hub.tool(signer, "sheet_set", { id: d.id, cells: rowsToCells(args.rows) });
      // Nach den Zellen: unpassende Werte bleiben dann stehen und werden gemeldet, statt das Anlegen abzubrechen
      const hinweise = [];
      for (const [column, options] of Object.entries(args.auswahl ?? {})) {
        try { const r = JSON.parse(await hub.tool(signer, "sheet_select", { id: d.id, column, options })); if (r.hinweis) hinweise.push(r.hinweis); }
        catch (e) { hinweise.push(`Auswahl in Spalte ${column} nicht angelegt: ${e?.message ?? e}`); }
      }
      return reply({ id: d.id, title: d.title, channel, url: d.url, target: targetOf(channel, d.id), ...(hinweise.length ? { hinweise } : {}) });
    }),
  });
  ctx.agents.addTool({
    name: "sheet_get",
    description: "Lies eine Tabelle (Werte und Formeln).",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, (hub, signer) => hub.tool(signer, "read", { id: need(args, "id") })),
  });
  ctx.agents.addTool({
    name: "sheet_set_cells",
    description: "Setze Zellen einer Tabelle: cells {\"A1\":\"Wert\",\"B3\":\"=A1*2\"} oder rows (Zeilen) ab start (Standard A1). Leerer Wert löscht die Zelle. In Auswahl-Spalten (sheet_get: auswahl_spalten) gehen nur die festgelegten Werte. Erscheint live bei allen, die die Tabelle offen haben.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" }, cells: { type: "object", additionalProperties: { type: "string" } }, rows: { type: "array", items: { type: "array", items: {} } }, start: { type: "string" } }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, async (hub, signer) => {
      const cells = { ...rowsToCells(args.rows, args.start || "A1"), ...(args.cells ?? {}) };
      if (!Object.keys(cells).length) throw new Error("Keine Zellen angegeben.");
      return hub.tool(signer, "sheet_set", { id: need(args, "id"), cells });
    }),
  });
  ctx.agents.addTool({
    name: "sheet_select",
    description: "Auswahl-Spalte einer Tabelle: feste Werte festlegen, aus denen Menschen in der Spalte wählen (Status, Priorität …). options ersetzt die ganze Liste; rename benennt Werte um und zieht die Zellen mit; remove hebt die Auswahl auf (Zellen bleiben). Ohne options, rename, first_row und remove: zeigt die Auswahl-Spalten.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" }, column: { type: "string", description: "Spalte wie C" }, options: { type: "array", items: { type: "string" } }, first_row: { type: "integer", minimum: 1, description: "Erste Zeile mit Auswahl, Standard 2" }, rename: { type: "object", additionalProperties: { type: "string" } }, remove: { type: "boolean" } }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, (hub, signer) => {
      const { channel: _channel, ...rest } = args;
      return hub.tool(signer, "sheet_select", { ...rest, id: need(args, "id") });
    }),
  });
  const text = { type: "string" };
  ctx.agents.addTool({
    name: "sheet_format",
    description: "Bedingte Formatierung einer Tabelle: färbt Zellen je nach Wert ein (z. B. überfällige Termine rot) oder mit whole_row_by die ganze Zeile. Die erste passende Regel gilt. Ohne range, condition, rule_id und remove: zeigt die Regeln mit ihren IDs.",
    inputSchema: { type: "object", properties: {
      id: text, channel: text,
      rule_id: { ...text, description: "ändern/entfernen: ID einer bestehenden Regel" }, remove: { type: "boolean" },
      range: { ...text, description: "ohne Kopfzeile, z. B. B2:B20; B2:B gilt bis zum Ende und wächst mit; A2:D mit whole_row_by" },
      condition: { ...text, enum: ["gt", "ge", "lt", "le", "between", "eq", "ne", "contains", "lacks", "starts", "before", "after", "empty", "filled", "duplicate", "formula"], description: "gt größer, ge größer/gleich, lt kleiner, le kleiner/gleich, between zwischen, eq gleich, ne ungleich, contains enthält, lacks enthält nicht, starts beginnt mit, before/after Datum vor/nach, empty leer, filled nicht leer, duplicate mehrfach, formula eigene Formel" },
      value: { ...text, description: "Zahl, Text, Datum (31.01.2027, heute, heute+7) oder Formel wie =$D$1; bei formula die Formel für die erste Zelle des Bereichs, z. B. =B2>C2" },
      value2: { ...text, description: "between: zweiter Wert" },
      whole_row_by: { ...text, description: "Spalte wie C: ihr Wert färbt die ganze Zeile von range" },
      color: { ...text, enum: ["grün", "blau", "orange", "violett", "grau", "gelb", "türkis", "rot"] }, bold: { type: "boolean" },
      position: { type: "integer", minimum: 1, description: "Platz in der Reihenfolge, 1 = zuerst" },
    }, required: ["id"], additionalProperties: false },
    call: (client, context, args) => asAgent(client, context, args, (hub, signer) => {
      const { channel: _channel, ...rest } = args;
      return hub.tool(signer, "sheet_format", { ...rest, id: need(args, "id") });
    }),
  });
  ctx.agents.addTool({
    name: "sheet_open",
    description: "Öffne eine Tabelle neben dieser Unterhaltung in Buzz, wenn der Besitzer sie gerade ansieht.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    async call(_client, context, args) { return open(context, args, need(args, "id")); },
  });
}

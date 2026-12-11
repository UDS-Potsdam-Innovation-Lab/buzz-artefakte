// „Mit KI“: Auftrag an den Agenten im Chat-Kanal. Die Oberfläche schreibt eine normale Nachricht mit
// Erwähnung und Foliensatz-Link; der Agent ändert den Satz mit slides_update, das Ergebnis kommt live.
const PUBKEY = /^[0-9a-f]{64}$/;

/** Agenten unter den Mitgliedern eines Kanals (ohne mich), nach Name sortiert. */
export function agentsIn(members, profiles, viewer) {
  const out = [];
  for (const pk of new Set(members ?? [])) {
    if (!PUBKEY.test(pk ?? "") || pk === viewer) continue;
    const p = profiles?.get?.(pk);
    if (!p || !(p.isAgent || p.bot)) continue;
    out.push({ pubkey: pk, name: p.displayName || p.name || pk.slice(0, 8) });
  }
  return out.sort((a, b) => a.name.localeCompare(b.name, "de"));
}

const md = (s) => String(s ?? "").replace(/[\\[\]]/g, "\\$&");

/** Text der Auftrags-Nachricht. scope: "deck" | "slide". */
export function aiMessage({ agent, title, link, scope, slideNo, slideCount, prompt }) {
  const what = scope === "slide" ? `Folie ${slideNo} von ${slideCount}` : `den ganzen Foliensatz (${slideCount} Folien)`;
  return [
    `@${agent.name} ${String(prompt ?? "").trim()}`,
    "",
    `Betrifft ${what} in [🖼 ${md(title)}](${link}).`,
    scope === "slide"
      ? `Ändere nur Folie ${slideNo} (index ${slideNo - 1}) mit slides_get und slides_update; die anderen Folien bleiben, wie sie sind.`
      : "Lies ihn mit slides_get und ändere ihn mit slides_update (Folien ergänzen, umbauen oder umschreiben). Lege keinen neuen Foliensatz an.",
  ].join("\n");
}

/**
 * Auftrag „Mit KI umstellen“: Die Oberfläche hat Folie slideNo schon mechanisch auf das Layout to umgestellt;
 * der Agent verteilt den bisherigen Inhalt (before, Layout from) sinnvoll neu.
 */
export function relayoutMessage({ agent, title, link, slideNo, slideCount, from, to, before, notes }) {
  const json = JSON.stringify(before ?? {}, null, 1);
  return [
    `@${agent.name} Bitte stelle Folie ${slideNo} auf das Layout „${to}“ um und nimm dabei alle Inhalte mit.`,
    "",
    `Betrifft Folie ${slideNo} von ${slideCount} in [🖼 ${md(title)}](${link}).`,
    `Ich habe sie schon vom Layout „${from}“ auf „${to}“ umgestellt; das Plugin hat die Inhalte nur mechanisch zugeordnet. Verteile den bisherigen Inhalt jetzt sinnvoll mit slides_update {op:"set", index: ${slideNo - 1}, content} (Felder: slides_templates mit Vorlage und Layout „${to}“): Titel bleibt Titel, Punkte werden zu Karten oder Spalten und umgekehrt, kürze auf die Grenzen des Layouts, erfinde nichts dazu. Was keinen Platz hat, kommt in notes. Andere Folien bleiben, wie sie sind.`,
    "",
    "Bisheriger Inhalt:",
    "```json",
    json.length > 12000 ? json.slice(0, 12000) + "\n…" : json,
    "```",
    ...(notes ? ["", "Bisherige Notizen:", String(notes).slice(0, 2000)] : []),
  ].join("\n");
}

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

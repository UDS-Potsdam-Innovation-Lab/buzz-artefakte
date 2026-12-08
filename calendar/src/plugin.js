// UDS Kalender: Termine pro Kanal (NIP-52-Felder auf NIP-AR-Artefakten), Karten im Chat,
// Monats- und Listenansicht, Zusagen, .ics-Export und „In Outlook übernehmen“.
// Menschen und Agents sind gleichwertig: Agents signieren mit ihrem eigenen Schlüssel.
import { createStore, RSVP, RSVP_LABEL, shortId, findEvent, span, onDay, dayKey, dayDate, addDays, localZone } from "./store.js";
import { toIcs, downloadIcs } from "./ics.js";
import { buzzKit } from "../../shared/buzz-kit.js";

export const inject = ["react", "pages", "panels", "agents", "relay", "conversation"];

const PLUGIN = "uds.calendar";
const TARGET = /^uds-calendar:([0-9a-f-]{36})(?::([0-9a-f-]{36}))?$/;
const targetOf = (channel, id) => `uds-calendar:${channel}${id ? ":" + id : ""}`;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
// Link auf einen Termin; im Chat zeichnet der Kalender daraus eine Karte.
export const eventLink = (ev) => `buzz://plugin?id=${PLUGIN}&page=main&route.view=event&route.channel=${ev.channel}&route.id=${ev.id}`;
const LINK = /buzz:\/\/plugin\/?\?id=uds\.calendar&page=main&route\.view=event&route\.channel=([0-9a-f-]{36})&route\.id=([0-9a-f-]{36})/;
const LINK_MD = /\[([^\]]*)\]\((buzz:\/\/plugin\/?\?id=uds\.calendar&page=main&route\.view=event&route\.channel=[0-9a-f-]{36}&route\.id=[0-9a-f-]{36})\)/g;
// Tabler "calendar-event" (currentColor, Strich 2) wie die Buzz-Icons.
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 5m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M16 3l0 4"/><path d="M8 3l0 4"/><path d="M4 11l16 0"/><path d="M8 15h2v2h-2z"/></svg>';
const ICON = "data:image/svg+xml," + encodeURIComponent(SVG);
const LAST = "uds.calendar.channel";
const VIEW = "uds.calendar.view";
const ALL = "*";
const ALL_ENTRY = { id: ALL, special: true, name: "Alle Kanäle", hint: "Termine aus allen deinen Kanälen", type: "all", dm: false, last: 0 };
const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

// ---------- Formatierung ----------
const fDay = (d, opts = {}) => d.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short", ...(d.getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}), ...opts });
const fTime = (d) => d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
export function whenText(ev) {
  const { start, end } = span(ev);
  if (ev.allDay) {
    const last = new Date(+end - 86400000);
    return dayKey(start) === dayKey(last) ? `${fDay(start)} · ganztägig` : `${fDay(start)} – ${fDay(last)} · ganztägig`;
  }
  const same = dayKey(start) === dayKey(end) || (+end - +start <= 86400000 && end.getHours() === 0 && end.getMinutes() === 0 && dayKey(new Date(+end - 1)) === dayKey(start));
  return same ? `${fDay(start)} · ${fTime(start)}–${fTime(end)} Uhr` : `${fDay(start)}, ${fTime(start)} – ${fDay(end)}, ${fTime(end)} Uhr`;
}
const pad = (n) => String(n).padStart(2, "0");
const hhmm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
function toUnix(day, time) {
  const [y, m, d] = day.split("-").map(Number);
  const [hh, mm] = (time || "00:00").split(":").map(Number);
  return Math.floor(new Date(y, m - 1, d, hh, mm).getTime() / 1000);
}
function outlookUrl(ev) {
  const { start, end } = span(ev);
  const p = new URLSearchParams({ path: "/calendar/action/compose", rru: "addevent", subject: ev.title,
    startdt: ev.allDay ? ev.start : start.toISOString(), enddt: ev.allDay ? dayKey(end) : end.toISOString(),
    allday: ev.allDay ? "true" : "false", body: [ev.summary, ev.description].filter(Boolean).join("\n\n"), location: (ev.locations ?? []).join(", ") });
  return "https://outlook.office.com/calendar/deeplink/compose?" + p.toString();
}

export function apply(ctx) {
  const React = ctx.react;
  const kit = buzzKit(ctx);
  const { h, ui, Btn, TextInput, FieldBox, muted } = kit;
  const session = () => ctx.relay.snapshot()?.session;
  const store = createStore(session);
  // Agent-Werkzeuge lesen und signieren als der Agent selbst (client.query/client.publish).
  // ctx.agents.relay(key) ist die Verbindung des Besitzers und würde mit dessen Schlüssel signieren.
  const agentSession = (client) => {
    if (!client?.publish || !client?.query) return (ctx.agents.relay?.(client?.key)?.snapshot() ?? ctx.relay.snapshot())?.session;
    const owner = ctx.relay.snapshot()?.session;
    const post = (channel, text, root) => client.publish({ kind: 9, created_at: Math.floor(Date.now() / 1000), content: text,
      tags: [["h", channel], ...(root ? [["e", root, "", "reply"]] : [])] });
    return {
      viewer: client.pubkey,
      channels: owner?.channels,
      profiles: owner?.profiles,
      snapshotRead: (filters) => client.query(filters),
      configArtifactWriter: { sign: async (t) => t, publish: (t) => client.publish(t) },
      messages: { send: (c, text) => post(c, text), reply: (c, root, text) => post(c, text, root) },
    };
  };
  const agentStore = (client) => createStore(() => agentSession(client));
  const Markdown = ctx.conversation?.ui?.Markdown;

  async function members(channel) {
    const s = session();
    const row = s?.channels?.list?.()?.channels?.find((c) => c.id === channel);
    const keys = [...new Set(row?.members ?? [])];
    if (keys.length && s.profiles?.ensure) { try { await s.profiles.ensure(keys); } catch { /* Namen optional */ } }
    const prof = s?.profiles?.snapshot?.() ?? new Map();
    return keys.map((pk) => ({ pubkey: pk, name: prof.get(pk)?.name || pk.slice(0, 8), agent: Boolean(prof.get(pk)?.isAgent) }))
      .sort((a, b) => (a.agent - b.agent) || a.name.localeCompare(b.name, "de"));
  }
  const nameOf = (pk) => session()?.profiles?.snapshot?.()?.get(pk)?.name || pk.slice(0, 8);
  const ensureNames = async (keys) => { const s = session(); if (keys.length && s?.profiles?.ensure) { try { await s.profiles.ensure(keys); } catch { /* optional */ } } };
  const channelName = (id) => session()?.channels?.list?.()?.channels?.find((c) => c.id === id)?.name;
  const errText = (e) => String(e?.message ?? e);

  const inputStyle = { width: "100%", boxSizing: "border-box", font: "inherit", color: "inherit", padding: "7px 10px", colorScheme: "light dark",
    background: "var(--surface-input, transparent)", border: "1px solid var(--border-standard, rgba(127,127,127,.3))", borderRadius: "var(--radius-control, 8px)" };
  const sw = (label, checked, set) => ui?.Switch ? h(ui.Switch, { label, checked, onCheckedChange: set })
    : h("label", { style: { display: "inline-flex", gap: 6, alignItems: "center" } }, h("input", { type: "checkbox", checked, onChange: (e) => set(e.target.checked) }), label);

  // ---------- Kalenderblatt (Monat + Tag) ----------
  function DateBlock({ ev, size = 52 }) {
    const { start } = span(ev);
    return h("div", { "aria-hidden": "true", style: { flex: "none", width: size, borderRadius: 10, overflow: "hidden", textAlign: "center",
      border: "1px solid var(--border-standard, rgba(127,127,127,.3))", background: "var(--surface-panel, transparent)" } },
      h("div", { style: { background: "var(--affordance-accent-prominent, #6366f1)", color: "var(--text-on-accent, #fff)", fontSize: 11, fontWeight: 600, lineHeight: "18px", textTransform: "uppercase", letterSpacing: ".04em" } },
        start.toLocaleDateString("de-DE", { month: "short" }).replace(".", "")),
      h("div", { style: { fontSize: size > 44 ? 22 : 17, fontWeight: 700, lineHeight: size > 44 ? "30px" : "24px" } }, start.getDate()));
  }

  // ---------- Zusagen ----------
  function RsvpBar({ ev, rsvps, onChanged, compact }) {
    const me = session()?.viewer;
    const mine = rsvps.find((r) => r.pubkey === me)?.status;
    const [busy, setBusy] = React.useState("");
    const [error, setError] = React.useState("");
    const by = (s) => rsvps.filter((r) => r.status === s);
    async function set(s) {
      setBusy(s); setError("");
      try { const r = await store.rsvp(ev, s); onChanged?.(r); } catch (e) { setError(errText(e)); } finally { setBusy(""); }
    }
    const icon = { accepted: "✓", tentative: "?", declined: "✕" };
    return h("div", { style: { display: "grid", gap: 6 } },
      h("div", { role: "group", "aria-label": "Deine Antwort", style: { display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" } },
        ...RSVP.map((s) => {
          const n = by(s).length;
          const on = mine === s;
          return h("button", { key: s, type: "button", "aria-pressed": on, disabled: Boolean(busy), onClick: () => set(s),
            title: n ? by(s).map((r) => nameOf(r.pubkey)).join(", ") : RSVP_LABEL[s],
            style: { display: "inline-flex", alignItems: "center", gap: 6, padding: compact ? "3px 10px" : "5px 12px", borderRadius: 999, font: "inherit", fontSize: "var(--text-body-sm, 13px)",
              cursor: busy ? "progress" : "pointer", color: "inherit",
              border: "1px solid " + (on ? "var(--border-focus, #6366f1)" : "var(--border-standard, rgba(127,127,127,.3))"),
              background: on ? "var(--accent-overlay-soft, rgba(99,102,241,.16))" : "transparent", fontWeight: on ? 600 : 400 } },
            h("span", { "aria-hidden": "true" }, busy === s ? "…" : icon[s]), h("span", null, RSVP_LABEL[s]), n ? h("span", { style: { opacity: 0.75, fontVariantNumeric: "tabular-nums" } }, n) : null);
        })),
      error ? h("span", { role: "alert", className: "uds-error text-body-sm" }, error) : null);
  }

  // ---------- Karte (Chat und Detail) ----------
  function EventCard({ ev, rsvps = [], onRsvp, actions, chat }) {
    const going = rsvps.filter((r) => r.status === "accepted");
    return h("article", { "aria-label": "Termin: " + ev.title, style: { display: "grid", gap: 10, padding: "12px 14px", maxWidth: chat ? 460 : "none",
      borderRadius: "var(--radius-card, 12px)", border: "1px solid var(--border-standard, rgba(127,127,127,.3))", background: "var(--surface-card, var(--surface-panel, transparent))" } },
      h("div", { style: { display: "flex", gap: 12, alignItems: "flex-start" } },
        h(DateBlock, { ev }),
        h("div", { style: { minWidth: 0, display: "grid", gap: 3 } },
          h("strong", { className: "text-card-title", style: { overflowWrap: "anywhere", lineHeight: 1.3 } }, ev.title),
          h("span", { className: "text-body-sm", style: muted }, "🕒 " + whenText(ev)),
          ev.locations.length ? h("span", { className: "text-body-sm", style: { ...muted, overflowWrap: "anywhere" } }, "📍 " + ev.locations.join(" · ")) : null,
          ev.summary ? h("span", { className: "text-body-sm", style: { overflowWrap: "anywhere" } }, ev.summary) : null,
          going.length ? h("span", { className: "text-caption", style: muted, title: going.map((r) => nameOf(r.pubkey)).join(", ") },
            `${going.length} ${going.length === 1 ? "Zusage" : "Zusagen"}: ` + going.slice(0, 4).map((r) => nameOf(r.pubkey)).join(", ") + (going.length > 4 ? " …" : "")) : null)),
      onRsvp ? h(RsvpBar, { ev, rsvps, onChanged: onRsvp, compact: chat }) : null,
      actions ? h("div", { style: { display: "flex", flexWrap: "wrap", gap: 6 } }, actions) : null);
  }

  function exportActions(ev) {
    return [
      h(Btn, { key: "ics", variant: "ghost", size: "sm", onClick: () => downloadIcs(toIcs([ev], { link: eventLink }), `${ev.title}.ics`), title: "Als .ics-Datei für Outlook, Apple oder Google" }, ".ics"),
      h("a", { key: "ol", href: outlookUrl(ev), target: "_blank", rel: "noopener noreferrer", className: "text-body-sm",
        style: { alignSelf: "center", color: "var(--text-message-link, inherit)", padding: "0 6px" }, title: "Öffnet Outlook (Microsoft 365) mit diesem Termin" }, "In Outlook übernehmen"),
    ];
  }

  // ---------- Formular ----------
  function EventDialog({ open, ev, channel: fixed, channelChoices, initialDay, onClose, onSave, onDelete, postOption }) {
    const [chan, setChan] = React.useState("");
    const [people, setPeople] = React.useState([]);
    const [title, setTitle] = React.useState("");
    const [allDay, setAllDay] = React.useState(false);
    const [day, setDay] = React.useState("");
    const [endDay, setEndDay] = React.useState("");
    const [from, setFrom] = React.useState("10:00");
    const [to, setTo] = React.useState("11:00");
    const [location, setLocation] = React.useState("");
    const [summary, setSummary] = React.useState("");
    const [desc, setDesc] = React.useState("");
    const [participants, setParticipants] = React.useState([]);
    const [post, setPost] = React.useState(true);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    const formId = React.useId();
    React.useEffect(() => {
      if (!open) return;
      setError(""); setBusy(false); setPost(true);
      setChan(ev?.channel ?? (fixed && fixed !== ALL ? fixed : ""));
      setTitle(ev?.title ?? ""); setAllDay(ev?.allDay ?? false);
      setLocation(ev?.locations?.join(", ") ?? ""); setSummary(ev?.summary ?? ""); setDesc(ev?.description ?? ""); setParticipants(ev?.participants ?? []);
      if (ev) {
        const { start, end } = span(ev);
        setDay(dayKey(start));
        setEndDay(ev.allDay ? dayKey(new Date(+end - 86400000)) : dayKey(end));
        setFrom(ev.allDay ? "10:00" : hhmm(start)); setTo(ev.allDay ? "11:00" : hhmm(end));
      } else {
        const d = initialDay ?? dayKey(new Date());
        setDay(d); setEndDay(d);
        const now = new Date(); const next = Math.min(23, now.getHours() + 1);
        const f = initialDay && initialDay !== dayKey(now) ? "10:00" : `${pad(next)}:00`;
        setFrom(f); setTo(`${pad(Math.min(23, Number(f.slice(0, 2)) + 1))}:${f.slice(3)}`);
      }
    }, [open, ev?.revision, initialDay]);
    React.useEffect(() => {
      if (!open || !chan) { setPeople([]); return; }
      let live = true;
      void members(chan).then((p) => { if (live) setPeople(p); }).catch(() => { if (live) setPeople([]); });
      return () => { live = false; };
    }, [open, chan]);
    const changeDay = (d) => { if (!endDay || endDay < d || endDay === day) setEndDay(d); setDay(d); };
    const changeFrom = (t) => {
      // Dauer beibehalten
      if (from && to && day === endDay) {
        const dur = toUnix(day, to) - toUnix(day, from);
        if (dur > 0) { const e = new Date((toUnix(day, t) + dur) * 1000); if (dayKey(e) === day) setTo(hhmm(e)); }
      }
      setFrom(t);
    };
    function fields() {
      if (!day) throw new Error("Bitte ein Datum wählen.");
      const base = { title, summary, description: desc, participants, locations: location.trim() ? [location.trim()] : [], allDay, tz: localZone() };
      if (allDay) {
        const last = endDay && endDay >= day ? endDay : day;
        return { ...base, start: day, end: last > day ? addDays(last, 1) : undefined };
      }
      const s = toUnix(day, from);
      let e = toUnix(endDay || day, to);
      if (e < s && (endDay || day) === day) e += 86400; // über Mitternacht
      if (e < s) throw new Error("Das Ende liegt vor dem Beginn.");
      return { ...base, start: s, end: e };
    }
    async function submit(event) {
      event?.preventDefault?.();
      setBusy(true); setError("");
      try { await onSave(fields(), chan, { post: postOption && post }); onClose(); }
      catch (e) { setError(errText(e)); } finally { setBusy(false); }
    }
    const toggle = (pk) => setParticipants((a) => a.includes(pk) ? a.filter((x) => x !== pk) : [...a, pk]);
    const choosing = !ev && channelChoices?.length;
    const row = (...children) => h("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8 } }, ...children);
    const body = h("form", { id: formId, onSubmit: submit, style: { display: "grid", gap: "var(--space-3, 12px)" } },
      choosing ? h(FieldBox, { label: "Kanal" }, h("select", { value: chan, onChange: (e) => { setChan(e.target.value); setParticipants([]); }, "aria-label": "Kanal", style: inputStyle },
        h("option", { value: "" }, "Kanal wählen …"), ...channelChoices.map((c) => h("option", { key: c.id, value: c.id }, kit.label(c))))) : null,
      h(FieldBox, { label: "Titel" }, h(TextInput, { value: title, onValueChange: setTitle, maxLength: 200, placeholder: "Worum geht es?", "aria-label": "Titel", autoFocus: true })),
      sw("Ganztägig", allDay, setAllDay),
      allDay
        ? row(h(FieldBox, { label: "Von" }, h("input", { type: "date", value: day, onChange: (e) => changeDay(e.target.value), required: true, "aria-label": "Erster Tag", style: inputStyle })),
          h(FieldBox, { label: "Bis" }, h("input", { type: "date", value: endDay, min: day, onChange: (e) => setEndDay(e.target.value), "aria-label": "Letzter Tag", style: inputStyle })))
        : row(h(FieldBox, { label: "Datum" }, h("input", { type: "date", value: day, onChange: (e) => changeDay(e.target.value), required: true, "aria-label": "Datum", style: inputStyle })),
          h(FieldBox, { label: "Beginn" }, h("input", { type: "time", value: from, onChange: (e) => changeFrom(e.target.value), required: true, step: 300, "aria-label": "Beginn", style: inputStyle })),
          h(FieldBox, { label: "Ende" }, h("input", { type: "time", value: to, onChange: (e) => setTo(e.target.value), required: true, step: 300, "aria-label": "Ende", style: inputStyle })),
          endDay !== day ? h(FieldBox, { label: "Ende am" }, h("input", { type: "date", value: endDay, min: day, onChange: (e) => setEndDay(e.target.value), "aria-label": "Ende am", style: inputStyle })) : null),
      h(FieldBox, { label: "Ort oder Link" }, h(TextInput, { value: location, onValueChange: setLocation, maxLength: 300, placeholder: "Raum, Adresse oder Videolink", "aria-label": "Ort" })),
      h(FieldBox, { label: "Kurzbeschreibung" }, h(TextInput, { value: summary, onValueChange: setSummary, maxLength: 300, placeholder: "Ein Satz für die Karte im Chat", "aria-label": "Kurzbeschreibung" })),
      h(FieldBox, { label: "Beschreibung" }, h("textarea", { value: desc, onChange: (e) => setDesc(e.target.value), rows: 3, "aria-label": "Beschreibung", placeholder: "Agenda, Unterlagen, Links …", style: { ...inputStyle, resize: "vertical" } })),
      h("div", { style: { display: "grid", gap: 6 } },
        h("span", { className: "text-label", style: muted }, "Eingeladen (aus dem Kanal)"),
        people.length
          ? h("div", { role: "group", "aria-label": "Eingeladen", style: { display: "flex", flexWrap: "wrap", gap: 6 } }, ...people.map((p) => {
            const on = participants.includes(p.pubkey);
            return h("button", { key: p.pubkey, type: "button", role: "checkbox", "aria-checked": on, onClick: () => toggle(p.pubkey),
              style: { display: "inline-flex", gap: 6, padding: "3px 10px", borderRadius: 999, font: "inherit", fontSize: "var(--text-body-sm, 13px)", cursor: "pointer", color: "inherit",
                border: "1px solid " + (on ? "var(--border-focus, #6366f1)" : "var(--border-standard, rgba(127,127,127,.3))"), background: on ? "var(--accent-overlay-soft, rgba(99,102,241,.16))" : "transparent" } },
              on ? "✓" : "", (p.agent ? "🤖 " : "") + p.name);
          }))
          : h("span", { className: "text-body-sm", style: muted }, chan ? "Mitgliederliste dieses Kanals ist nicht verfügbar." : "Erst den Kanal wählen.")),
      !ev && postOption ? sw("Als Karte in den Chat posten", post, setPost) : null,
      ev ? h("span", { className: "text-caption", style: muted }, `#${shortId(ev.id)} · angelegt von ${ev.creator ? nameOf(ev.creator) : "unbekannt"}${ev.via ? " über " + nameOf(ev.via) : ""} · zuletzt ${nameOf(ev.editor)}, ${new Date(ev.updatedAt * 1000).toLocaleString("de-DE")}`) : null,
      error ? h("p", { role: "alert", className: "uds-error", style: { margin: 0 } }, error) : null);
    const actions = h(React.Fragment, null,
      ev && onDelete ? h(Btn, { variant: "ghost", disabled: busy, onClick: async () => { setBusy(true); try { await onDelete(); onClose(); } catch (e) { setError(errText(e)); setBusy(false); } } }, "Termin absagen") : null,
      h(Btn, { variant: "subtle", onClick: onClose, disabled: busy }, "Abbrechen"),
      h(Btn, { variant: "prominent", type: "submit", form: formId, loading: busy, disabled: !title.trim() || !chan || !day }, ev ? "Speichern" : "Anlegen"));
    if (!ui?.Dialog) return open ? h("div", { role: "dialog", "aria-label": ev ? "Termin bearbeiten" : "Neuer Termin", style: { ...kit.card, cursor: "default" } }, body, h("div", { style: { display: "flex", gap: 8 } }, actions)) : null;
    return h(ui.Dialog, { open, onOpenChange: (o) => { if (!o && !busy) onClose(); }, title: ev ? "Termin bearbeiten" : "Neuer Termin", actions, dismissOnOutsideClick: false, preventClose: busy }, open ? body : null);
  }

  // ---------- Detail ----------
  function DetailDialog({ ev, rsvps, onClose, onEdit, onRsvp, showChannel }) {
    if (!ev) return null;
    const invited = ev.participants;
    const answer = (pk) => rsvps.find((r) => r.pubkey === pk)?.status;
    const others = rsvps.filter((r) => !invited.includes(r.pubkey));
    const body = h("div", { style: { display: "grid", gap: "var(--space-3, 12px)" } },
      h(EventCard, { ev, rsvps, onRsvp }),
      showChannel ? h("span", { className: "text-body-sm", style: muted }, "Kanal: #" + (channelName(ev.channel) ?? ev.channel.slice(0, 8))) : null,
      ev.description ? (Markdown ? h("div", { className: "text-body" }, h(Markdown, { content: ev.description, session: session() })) : h("p", { style: { whiteSpace: "pre-wrap", margin: 0 } }, ev.description)) : null,
      invited.length || others.length ? h("div", { style: { display: "grid", gap: 4 } },
        h("span", { className: "text-label", style: muted }, "Teilnehmende"),
        h("ul", { style: { margin: 0, paddingLeft: 18, display: "grid", gap: 2 } },
          ...[...invited.map((pk) => [pk, answer(pk)]), ...others.map((r) => [r.pubkey, r.status])].map(([pk, s]) =>
            h("li", { key: pk, className: "text-body-sm" }, nameOf(pk), " — ", h("span", { style: muted }, s ? RSVP_LABEL[s] : "noch keine Antwort"))))) : null,
      ev.links.length ? h("div", { className: "text-body-sm", style: { display: "grid", gap: 2 } }, ...ev.links.map((u) => h("a", { key: u, href: u, target: "_blank", rel: "noopener noreferrer" }, u))) : null,
      h("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" } }, ...exportActions(ev)),
      ev.tz && ev.tz !== localZone() ? h("span", { className: "text-caption", style: muted }, `Angelegt in Zeitzone ${ev.tz}; Zeiten hier in deiner Ortszeit.`) : null);
    const actions = h(React.Fragment, null,
      h(Btn, { variant: "subtle", onClick: onClose }, "Schließen"),
      h(Btn, { variant: "prominent", onClick: onEdit }, "Bearbeiten"));
    if (!ui?.Dialog) return h("div", { role: "dialog", "aria-label": ev.title, style: { ...kit.card, cursor: "default" } }, body, actions);
    return h(ui.Dialog, { open: true, onOpenChange: (o) => { if (!o) onClose(); }, title: "Termin", actions }, body);
  }

  // ---------- Daten ----------
  function useCalendar(scope, interval = 10_000) {
    const key = scope.join(",");
    const [events, setEvents] = React.useState([]);
    const [rsvps, setRsvps] = React.useState([]);
    const [status, setStatus] = React.useState("Lädt …");
    const [error, setError] = React.useState("");
    const reload = React.useCallback(async (signal) => {
      try {
        if (!scope.length) { setEvents([]); setRsvps([]); setStatus(""); return; }
        const [ev, rs] = await Promise.all([store.list(scope, signal), store.rsvps(scope, signal).catch(() => [])]);
        setEvents(ev); setRsvps(rs); setStatus(""); setError("");
        void ensureNames([...new Set([...ev.flatMap((e) => [e.creator, e.editor, ...e.participants]), ...rs.map((r) => r.pubkey)].filter(Boolean))]);
      } catch (e) { if (!signal?.aborted) { setError(errText(e)); setStatus(""); } }
    }, [key]);
    React.useEffect(() => {
      const ac = new AbortController();
      setStatus("Lädt …");
      void reload(ac.signal);
      const t = setInterval(() => { if (!document.hidden) void reload(ac.signal); }, interval);
      return () => { ac.abort(); clearInterval(t); };
    }, [reload]);
    const upsert = (ev) => setEvents((all) => [...all.filter((x) => x.id !== ev.id), ev].sort((a, b) => +span(a).start - +span(b).start));
    const drop = (id) => setEvents((all) => all.filter((x) => x.id !== id));
    const upsertRsvp = (r) => r && setRsvps((all) => [...all.filter((x) => x.id !== r.id), r]);
    return { events, rsvps, status, error, setError, reload, upsert, drop, upsertRsvp };
  }

  // ---------- Monatsansicht ----------
  function MonthGrid({ month, events, onDay: pickDay, onEvent, chanColor }) {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const startKey = dayKey(new Date(first.getFullYear(), first.getMonth(), 1 - offset));
    const weeks = Math.ceil((offset + new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()) / 7);
    const today = dayKey(new Date());
    const cells = [];
    for (let i = 0; i < weeks * 7; i++) cells.push(addDays(startKey, i));
    return h("div", { role: "grid", "aria-label": first.toLocaleDateString("de-DE", { month: "long", year: "numeric" }),
      style: { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gridTemplateRows: `auto repeat(${weeks}, minmax(92px, 1fr))`, flex: 1, minHeight: 0,
        border: "1px solid var(--border-standard, rgba(127,127,127,.25))", borderRadius: "var(--radius-card, 10px)", overflow: "hidden" } },
      ...WEEKDAYS.map((w) => h("div", { key: w, role: "columnheader", className: "text-caption", style: { ...muted, padding: "4px 8px", borderBottom: "1px solid var(--border-standard, rgba(127,127,127,.25))" } }, w)),
      ...cells.map((key, i) => {
        const d = dayDate(key);
        const inMonth = d.getMonth() === month.getMonth();
        const list = events.filter((ev) => onDay(ev, key));
        return h("div", { key, role: "gridcell", "aria-label": fDay(d) + (list.length ? `, ${list.length} Termine` : ""),
          onDoubleClick: () => pickDay(key),
          style: { minWidth: 0, display: "flex", flexDirection: "column", gap: 2, padding: 4, overflow: "hidden",
            borderRight: (i % 7) < 6 ? "1px solid var(--border-standard, rgba(127,127,127,.18))" : "none",
            borderBottom: i < (weeks - 1) * 7 ? "1px solid var(--border-standard, rgba(127,127,127,.18))" : "none",
            background: inMonth ? "transparent" : "var(--affordance-subtle, rgba(127,127,127,.05))" } },
          h("button", { type: "button", onClick: () => pickDay(key), title: "Neuer Termin am " + fDay(d), "aria-label": "Neuer Termin am " + fDay(d),
            style: { all: "unset", cursor: "pointer", alignSelf: "flex-start", minWidth: 22, height: 22, lineHeight: "22px", textAlign: "center", borderRadius: 999, fontSize: 12, padding: "0 4px",
              fontWeight: key === today ? 700 : 400, color: key === today ? "var(--text-on-accent, #fff)" : inMonth ? "inherit" : "var(--text-metadata, var(--text-secondary))",
              background: key === today ? "var(--affordance-accent-prominent, #6366f1)" : "transparent" } }, d.getDate()),
          ...list.slice(0, 3).map((ev) => h("button", { key: ev.id, type: "button", onClick: () => onEvent(ev), title: `${ev.title} — ${whenText(ev)}`,
            style: { all: "unset", cursor: "pointer", display: "block", fontSize: 12, lineHeight: "18px", padding: "0 6px", borderRadius: 6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              background: ev.allDay ? chanColor(ev.channel, 0.22) : "transparent", borderLeft: "3px solid " + chanColor(ev.channel, 1) } },
            ev.allDay ? ev.title : h(React.Fragment, null, h("span", { style: { fontVariantNumeric: "tabular-nums", opacity: 0.75 } }, fTime(span(ev).start) + " "), ev.title))),
          list.length > 3 ? h("span", { className: "text-caption", style: { ...muted, padding: "0 6px" } }, `+ ${list.length - 3} weitere`) : null);
      }));
  }

  // ---------- Liste ----------
  function Agenda({ events, onEvent, rsvps, chanLabel, from }) {
    const upcoming = events.filter((ev) => span(ev).end >= from);
    if (!upcoming.length) return h(kit.EmptyState, { icon: ICON, title: "Keine anstehenden Termine", description: "Lege einen Termin an; er erscheint hier und auf Wunsch als Karte im Chat." });
    const groups = new Map();
    for (const ev of upcoming) { const k = dayKey(span(ev).start < from ? from : span(ev).start); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(ev); }
    const me = session()?.viewer;
    return h("div", { style: { display: "grid", gap: "var(--space-4, 16px)", alignContent: "start" } },
      ...[...groups.entries()].map(([k, list]) => h("section", { key: k, "aria-label": fDay(dayDate(k)), style: { display: "grid", gap: 6 } },
        h("h3", { className: "text-label", style: { margin: 0, ...muted } }, dayDate(k).toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })),
        ...list.map((ev) => {
          const mine = rsvps.find((r) => r.event === ev.id && r.pubkey === me)?.status;
          const yes = rsvps.filter((r) => r.event === ev.id && r.status === "accepted").length;
          return h("button", { key: ev.id, type: "button", onClick: () => onEvent(ev),
            style: { all: "unset", cursor: "pointer", display: "flex", gap: 12, alignItems: "center", padding: "8px 12px", borderRadius: "var(--radius-card, 10px)",
              border: "1px solid var(--border-standard, rgba(127,127,127,.25))" } },
            h(DateBlock, { ev, size: 40 }),
            h("span", { style: { display: "grid", gap: 2, minWidth: 0, flex: 1 } },
              h("strong", { style: { overflowWrap: "anywhere" } }, ev.title),
              h("span", { className: "text-body-sm", style: muted }, [whenText(ev), ev.locations[0]].filter(Boolean).join(" · "))),
            h("span", { style: { display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "flex-end" } },
              chanLabel ? h(kit.Badge, { title: "Kanal" }, chanLabel(ev.channel)) : null,
              yes ? h(kit.Badge, { title: "Zusagen", tone: "success" }, "✓ " + yes) : null,
              mine ? h(kit.Badge, { title: "Deine Antwort" }, RSVP_LABEL[mine]) : null));
        }))));
  }

  // Kanalfarbe für „Alle Kanäle“
  const hue = (id) => { let x = 0; for (const c of id) x = (x * 31 + c.charCodeAt(0)) % 360; return x; };

  // ---------- Kalender (Seite und neben dem Chat) ----------
  function Calendar({ channel, channels = [], toolbar, page = false, note, focus, onPost }) {
    const all = channel === ALL;
    const scope = all ? channels.map((c) => c.id) : [channel];
    const data = useCalendar(scope);
    const [view, setView] = React.useState(() => { try { return localStorage.getItem(VIEW) || "month"; } catch { return "month"; } });
    const [month, setMonth] = React.useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
    const [edit, setEdit] = React.useState(null); // {ev} | {day}
    const [detail, setDetail] = React.useState(null); // id
    const [query, setQuery] = React.useState("");
    const frame = React.useRef(null);
    const fs = kit.useFullscreen(frame, frame);
    React.useEffect(() => {
      if (!focus) return;
      setDetail(focus.id);
      const ev = data.events.find((x) => x.id === focus.id);
      if (ev) { const s = span(ev).start; setMonth(new Date(s.getFullYear(), s.getMonth(), 1)); }
    }, [focus?.id, Boolean(data.events.find((x) => x.id === focus?.id))]);
    const chooseView = (v) => { setView(v); try { localStorage.setItem(VIEW, v); } catch { /* egal */ } };
    const chanLabel = (id) => { const c = channels.find((x) => x.id === id); return c ? kit.label(c) : "#" + (channelName(id) ?? id.slice(0, 8)); };
    const chanColor = (id, a) => all ? `hsla(${hue(id)}, 65%, 52%, ${a})` : `color-mix(in srgb, var(--affordance-accent-prominent, #6366f1) ${Math.round(a * 100)}%, transparent)`;
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const q = query.trim().replace(/^#/, "");
    const visible = data.events.filter((ev) => !words.length || ev.shortId.startsWith(q.toLowerCase()) || words.every((w) => (ev.title + " " + ev.locations.join(" ") + " " + ev.summary).toLowerCase().includes(w)));
    const detailEv = detail ? data.events.find((x) => x.id === detail) : null;
    async function save(f, chan, opts) {
      const target = edit?.ev;
      const ev = target ? await store.update(target, f) : await store.create(chan, f);
      data.upsert(ev);
      if (!target && opts?.post) await postCard(session(), ev).catch((e) => data.setError("Termin gespeichert, Karte nicht gepostet: " + errText(e)));
      if (!target) onPost?.(ev);
      return ev;
    }
    const shift = (n) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));
    const exportAll = () => {
      const list = view === "month" ? visible.filter((ev) => { const { start, end } = span(ev); return end >= month && start < new Date(month.getFullYear(), month.getMonth() + 1, 1); }) : visible.filter((ev) => span(ev).end >= new Date());
      downloadIcs(toIcs(list, { name: all ? "Buzz: alle Kanäle" : "Buzz: #" + (channelName(channel) ?? "Kanal"), link: eventLink }), `kalender-${all ? "alle" : channelName(channel) ?? "kanal"}.ics`);
    };
    const actions = h(React.Fragment, null,
      h(kit.IconBtn, { icon: "refresh", label: "Aktualisieren", onClick: () => data.reload() }), fs.button);
    const headed = page || fs.full;
    const seg = (v, label) => h(Btn, { key: v, size: "sm", variant: view === v ? "subtle" : "ghost", "aria-pressed": view === v, onClick: () => chooseView(v) }, label);
    return h(page ? kit.Panel : kit.Plain, { ref: frame, label: "Kalender", full: fs.full },
      headed ? h(kit.Header, { title: "Kalender", icon: ICON, status: data.status, actions }) : null,
      h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", alignItems: "center", flexWrap: "wrap", padding: "var(--space-3, 12px) var(--space-4, 16px)" } },
        toolbar ?? null,
        h(Btn, { variant: "prominent", size: "sm", onClick: () => setEdit({ day: undefined }) }, "Neuer Termin"),
        h("div", { role: "group", "aria-label": "Ansicht", style: { display: "inline-flex", gap: 2 } }, seg("month", "Monat"), seg("list", "Liste")),
        view === "month" ? h("div", { style: { display: "inline-flex", alignItems: "center", gap: 2 } },
          h(Btn, { size: "sm", variant: "ghost", onClick: () => shift(-1), "aria-label": "Voriger Monat", title: "Voriger Monat" }, "‹"),
          h(Btn, { size: "sm", variant: "ghost", onClick: () => { const d = new Date(); setMonth(new Date(d.getFullYear(), d.getMonth(), 1)); } }, "Heute"),
          h(Btn, { size: "sm", variant: "ghost", onClick: () => shift(1), "aria-label": "Nächster Monat", title: "Nächster Monat" }, "›"),
          h("strong", { className: "text-label", style: { marginLeft: 6, minWidth: 120 } }, month.toLocaleDateString("de-DE", { month: "long", year: "numeric" }))) : null,
        h("div", { style: { flex: "0 1 220px", minWidth: "140px" } }, h(kit.Search, { value: query, onValueChange: setQuery, placeholder: "Titel, Ort oder #ID", label: "Termine suchen" })),
        h(Btn, { size: "sm", variant: "ghost", onClick: exportAll, title: "Sichtbare Termine als .ics (Outlook, Apple, Google)" }, ".ics"),
        headed ? null : h("span", { className: "text-caption", style: { marginLeft: "auto", color: "var(--text-metadata)" } }, data.status),
        headed ? null : actions),
      note ? h("p", { role: "status", className: "text-body-sm text-subtle", style: { margin: "0 var(--space-4, 16px) var(--space-2, 8px)" } }, note) : null,
      data.error ? h("p", { role: "alert", className: "uds-error", style: { margin: "0 var(--space-4, 16px) var(--space-2, 8px)" } }, data.error) : null,
      h("div", { style: { flex: 1, minHeight: page ? 0 : 420, display: "flex", flexDirection: "column", overflow: "auto", padding: "0 var(--space-4, 16px) var(--space-4, 16px)" } },
        view === "month"
          ? h(MonthGrid, { month, events: visible, onDay: (day) => setEdit({ day }), onEvent: (ev) => setDetail(ev.id), chanColor })
          : h(Agenda, { events: visible, rsvps: data.rsvps, onEvent: (ev) => setDetail(ev.id), chanLabel: all ? chanLabel : null, from: new Date(new Date().setHours(0, 0, 0, 0)) })),
      detailEv ? h(DetailDialog, { ev: detailEv, rsvps: data.rsvps.filter((r) => r.event === detailEv.id), showChannel: all, onClose: () => setDetail(null),
        onEdit: () => { setEdit({ ev: detailEv }); setDetail(null); }, onRsvp: data.upsertRsvp }) : null,
      h(EventDialog, {
        open: Boolean(edit), ev: edit?.ev, initialDay: edit?.day, channel, channelChoices: all ? channels : null, postOption: true,
        onClose: () => setEdit(null), onSave: save,
        onDelete: edit?.ev ? async () => { await store.remove(edit.ev); data.drop(edit.ev.id); } : undefined,
      }));
  }

  // Karte posten: eine normale Chat-Nachricht mit dem Termin-Link; der Kalender zeichnet sie als Karte.
  async function postCard(s, ev, opts = {}) {
    if (!s?.messages) throw new Error("Nachrichten senden ist auf dieser Verbindung nicht möglich.");
    const text = `${opts.text ? opts.text.trim() + "\n\n" : ""}[📅 ${ev.title.replace(/[\\[\]]/g, "\\$&")} — ${whenText(ev)}](${eventLink(ev)})`;
    return opts.root ? s.messages.reply(ev.channel, opts.root, text, [], [], undefined, [], undefined, undefined) : s.messages.send(ev.channel, text, [], [], undefined, [], undefined, undefined);
  }

  // ---------- Seite im App-Dock ----------
  const routeOf = (params) => params && typeof params === "object" && params.view === "event" && UUID.test(params.channel ?? "") && UUID.test(params.id ?? "") ? params : null;
  function Page({ navigation }) {
    const route = routeOf(navigation?.target?.route?.params);
    const [chans, setChans] = React.useState([]);
    const [channel, setChannel] = React.useState(() => route?.channel ?? (() => { try { return localStorage.getItem(LAST) || ALL; } catch { return ALL; } })());
    const [note, setNote] = React.useState("");
    const [error, setError] = React.useState("");
    React.useEffect(() => { if (route) setChannel(route.channel); }, [route?.id]);
    React.useEffect(() => { kit.channels().then((cs) => setChans(cs.filter((c) => !c.dm))).catch((e) => setError(errText(e))); }, []);
    React.useEffect(() => { if (chans.length && channel !== ALL && !chans.some((c) => c.id === channel) && channel !== route?.channel) setChannel(ALL); }, [chans]);
    const choose = (id) => { setChannel(id); setNote(""); try { localStorage.setItem(LAST, id); } catch { /* egal */ } };
    const beside = () => {
      const ok = ctx.panels.requestOpen({ target: targetOf(channel), channelId: channel });
      setNote(ok ? "Neben dem Chat geöffnet." : "Öffne zuerst den Kanal; dann über Kanal-Menü → Kalender neben dem Chat.");
    };
    const picker = h(kit.ChannelPicker, { channels: chans.length ? [ALL_ENTRY, ...chans] : [], value: channel, onChange: choose, size: "sm" });
    const toolbar = h(React.Fragment, null, picker, channel === ALL ? null : h(Btn, { variant: "ghost", size: "sm", onClick: beside, title: "Kalender neben dem Chat dieses Kanals öffnen" }, "Neben Chat"));
    return h(Calendar, { key: channel, channel, channels: chans, page: true, toolbar, note: error || note, focus: route && route.channel === channel ? route : null });
  }
  ctx.pages.register({ id: "main", title: "Kalender", primary: true, layout: "workspace", placement: "dock", icon: ICON, component: Page,
    route: { version: 1, validate: (params) => Boolean(routeOf(params)) } });

  // ---------- Neben dem Chat ----------
  ctx.panels.register({
    id: "calendar",
    title: "Kalender",
    inline: false,
    keepOpen: true,
    matches: (target) => typeof target === "string" && TARGET.test(target),
    channelMenu: {
      label: "Kalender",
      eligible: (c, s) => !c.cached && !c.readOnly && c.channelType !== "dm" && (!c.viewerMembership || c.viewerMembership.joined) && (!c.members || c.members.includes(s?.viewer)),
    },
    component: ({ target, channelContext }) => {
      ctx.panels.useTabTitle?.("Kalender");
      const m = typeof target === "string" ? TARGET.exec(target) : null;
      const channel = m?.[1] || channelContext?.channelId;
      if (!channel) return h("p", { role: "status", style: { padding: 16 } }, "Kein Kanal.");
      return h(Calendar, { channel, focus: m?.[2] ? { id: m[2], channel } : null });
    },
  });

  // ---------- Karte im Chat ----------
  function ChatCard({ channel, id, open, text }) {
    const [ev, setEv] = React.useState(undefined);
    const [rsvps, setRsvps] = React.useState([]);
    const load = React.useCallback(async (signal) => {
      try {
        const [e, r] = await Promise.all([store.get(channel, id, signal), store.rsvpsFor(channel, id, signal).catch(() => [])]);
        setEv(e); setRsvps(r);
        void ensureNames([...new Set(r.map((x) => x.pubkey))]);
      } catch { if (!signal?.aborted) setEv((cur) => cur ?? null); }
    }, [channel, id]);
    React.useEffect(() => {
      const ac = new AbortController();
      void load(ac.signal);
      const t = setInterval(() => { if (!document.hidden) void load(ac.signal); }, 30_000);
      return () => { ac.abort(); clearInterval(t); };
    }, [load]);
    const prose = text ? (Markdown ? h(Markdown, { content: text, session: session() }) : h("p", { style: { margin: 0, whiteSpace: "pre-wrap" } }, text)) : null;
    if (ev === undefined) return h("div", { style: { display: "grid", gap: 6 } }, prose, h("span", { className: "text-body-sm", style: muted, role: "status" }, "📅 Termin lädt …"));
    if (ev === null) return h("div", { style: { display: "grid", gap: 6 } }, prose, h("span", { className: "text-body-sm", style: muted }, "📅 Dieser Termin wurde abgesagt oder ist nicht sichtbar."));
    const openCal = () => open?.(targetOf(channel, id)) || open?.(eventLink(ev));
    return h("div", { style: { display: "grid", gap: 8 } }, prose,
      h(EventCard, { ev, rsvps, chat: true, onRsvp: (r) => r && setRsvps((all) => [...all.filter((x) => x.id !== r.id), r]),
        actions: [h(Btn, { key: "open", variant: "ghost", size: "sm", onClick: openCal }, "Im Kalender öffnen"), ...exportActions(ev)] }));
  }
  if (ctx.conversation?.registerMessage) {
    ctx.conversation.registerMessage({
      id: "event-card",
      title: "Termin-Karten",
      matches: (message) => typeof message?.content === "string" && LINK.test(message.content),
      component: ({ message, open }) => {
        const m = LINK.exec(message.content);
        const rest = message.content.replace(LINK_MD, "").replace(LINK, "").trim();
        return h(ChatCard, { channel: m[1], id: m[2], open, text: rest });
      },
    });
  }

  // ---------- Knopf „Termin“ im Eingabefeld ----------
  if (ctx.conversation?.registerTool) {
    ctx.conversation.registerTool({
      id: "event",
      title: "Termin",
      order: 40,
      component: function TerminTool({ channelId, disabled, insertResource }) {
        const [open, setOpen] = React.useState(false);
        const [error, setError] = React.useState("");
        if (!UUID.test(channelId ?? "")) return null;
        return h(React.Fragment, null,
          h(kit.IconBtn, { icon: "calendar", label: "Termin anlegen", onClick: () => { setError(""); setOpen(true); }, disabled }),
          error ? h("span", { role: "alert", className: "uds-error text-caption" }, error) : null,
          h(EventDialog, { open, channel: channelId, postOption: false, onClose: () => setOpen(false),
            onSave: async (f) => {
              const ev = await store.create(channelId, f);
              const ok = insertResource?.({ uri: eventLink(ev), label: `📅 ${ev.title} — ${whenText(ev)}` });
              if (ok !== true) await postCard(session(), ev).catch((e) => setError(errText(e)));
            } }));
      },
    });
  }

  // ---------- Agent-Werkzeuge ----------
  const reply = (v) => JSON.stringify(v, null, 2);
  const chan = (args, context) => {
    const c = (typeof args?.channel === "string" && args.channel.trim() && args.channel.trim() !== "here" ? args.channel.trim() : "") || context?.channel;
    if (!c) throw new Error("Kein Kanal: channel angeben oder in einer Unterhaltung aufrufen.");
    return c;
  };
  const need = (args, k) => { const v = args?.[k]; if (typeof v !== "string" || !v.trim()) throw new Error(`${k} fehlt`); return v.trim(); };
  async function agentChannels(client) {
    const own = agentSession(client), owner = session();
    const me = own?.viewer;
    for (const s of [own, owner]) {
      const q = s?.channels;
      if (!q?.list) continue;
      q.ensureList?.();
      let l = q.list();
      for (let i = 0; i < 30 && l.status !== "ready" && l.status !== "error"; i++) { await new Promise((r) => setTimeout(r, 100)); l = q.list(); }
      const rows = (l.channels ?? []).filter((c) => !c.archived && !c.huddle && c.channelType !== "system" && c.channelType !== "dm" && (!c.members || !me || c.members.includes(me)));
      if (rows.length) return [...new Map(rows.map((c) => [c.id, { id: c.id, name: c.name }])).values()];
    }
    return [];
  }
  async function resolve(client, context, args, ref) {
    const st = agentStore(client);
    const explicit = typeof args?.channel === "string" && args.channel.trim() && args.channel.trim() !== "here";
    const scopes = [];
    if (explicit || context?.channel) scopes.push(async () => st.list([chan(args, context)], client?.signal));
    if (!explicit) scopes.push(async () => st.list((await agentChannels(client)).map((c) => c.id), client?.signal));
    for (const scope of scopes) {
      const list = await scope().catch(() => []);
      const r = findEvent(list, ref);
      if (r.error) throw new Error(r.error);
      if (r.event) return r.event;
    }
    throw new Error(`Termin ${ref} nicht gefunden oder kein Zugriff.`);
  }
  // Zeitangaben der Agents: ISO 8601 mit Uhrzeit (Zeitzone im String oder timezone, sonst Europe/Berlin) oder YYYY-MM-DD bei all_day.
  function zonedToUnix(iso, tz) {
    if (/[zZ]|[+-]\d{2}:?\d{2}$/.test(iso)) { const t = Date.parse(iso); if (Number.isNaN(t)) throw new Error("Zeit ungültig: " + iso); return Math.floor(t / 1000); }
    const m = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(iso.trim());
    if (!m) throw new Error("Zeit als ISO 8601 angeben, z. B. 2026-12-14T10:00 (oder mit +01:00): " + iso);
    const guess = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] ?? 0));
    const off = (t) => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(t)).map((x) => [x.type, x.value]));
      return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - t; };
    let t = guess - off(guess); t = guess - off(t);
    return Math.floor(t / 1000);
  }
  function agentFields(args, base) {
    const allDay = typeof args.all_day === "boolean" ? args.all_day : base?.allDay ?? false;
    const tz = args.timezone || base?.tz || "Europe/Berlin";
    const out = {};
    if (args.start !== undefined || args.all_day !== undefined) {
      const startArg = args.start ?? (base ? (base.allDay ? base.start : new Date(base.start * 1000).toISOString()) : undefined);
      if (!startArg) throw new Error("start fehlt");
      if (allDay) {
        const s = String(startArg).slice(0, 10), e = args.end ? String(args.end).slice(0, 10) : undefined;
        out.allDay = true; out.start = s; out.end = e && e >= s ? addDays(e, 1) : undefined;
      } else {
        out.allDay = false; out.start = zonedToUnix(String(startArg), tz);
        out.end = args.end ? zonedToUnix(String(args.end), tz) : out.start + 60 * Number(args.duration_minutes ?? 60);
      }
      out.tz = tz;
    } else if (args.end !== undefined && base) {
      out.end = base.allDay ? addDays(String(args.end).slice(0, 10), 1) : zonedToUnix(String(args.end), tz);
    }
    if (typeof args.title === "string") out.title = args.title;
    if (typeof args.summary === "string") out.summary = args.summary;
    if (typeof args.description === "string") out.description = args.description;
    if (typeof args.location === "string") out.locations = args.location.trim() ? [args.location.trim()] : [];
    if (Array.isArray(args.participants)) out.participants = args.participants.map((p) => String(p).trim().toLowerCase());
    if (Array.isArray(args.links)) out.links = args.links;
    if (Array.isArray(args.hashtags)) out.hashtags = args.hashtags;
    return out;
  }
  const view = (ev, rsvps = []) => {
    const { start, end } = span(ev);
    return { id: ev.id, short_id: "#" + shortId(ev.id), title: ev.title, all_day: ev.allDay,
      start: ev.allDay ? ev.start : start.toISOString(), end: ev.allDay ? dayKey(new Date(+end - 86400000)) : end.toISOString(), timezone: ev.tz, when: whenText(ev),
      ...(ev.locations.length ? { location: ev.locations.join(", ") } : {}), ...(ev.summary ? { summary: ev.summary } : {}), ...(ev.description ? { description: ev.description } : {}),
      participants: ev.participants, creator: ev.creator, link: eventLink(ev),
      ...(rsvps.length ? { rsvps: rsvps.map((r) => ({ pubkey: r.pubkey, status: r.status })) } : {}) };
  };
  const timeProps = {
    start: { type: "string", description: "Beginn, ISO 8601 (2026-12-14T10:00, mit oder ohne Offset; ohne gilt timezone). Bei all_day: YYYY-MM-DD" },
    end: { type: "string", description: "Ende, wie start. Bei all_day: letzter Tag (inklusiv). Ohne end: duration_minutes (Standard 60)" },
    duration_minutes: { type: "number" },
    all_day: { type: "boolean" },
    timezone: { type: "string", description: "IANA-Zeitzone, Standard Europe/Berlin" },
    title: { type: "string" }, summary: { type: "string", description: "Ein Satz für die Karte" }, description: { type: "string", description: "Markdown" },
    location: { type: "string" }, participants: { type: "array", items: { type: "string" }, description: "Pubkeys (hex) eingeladener Kanalmitglieder" },
    links: { type: "array", items: { type: "string" } }, hashtags: { type: "array", items: { type: "string" } },
    channel: { type: "string", description: "Kanal-ID; Standard diese Unterhaltung" },
  };

  ctx.agents.addInstructions({
    id: "usage",
    text: "Kalender: Termine gehören zu einem Kanal (Felder nach NIP-52). Werkzeuge calendar_*: auflisten, anlegen (postet standardmäßig eine Termin-Karte in den Chat, auf die alle zusagen können), ändern, absagen, zusagen, .ics erzeugen, neben dem Chat öffnen. Jeder Termin hat eine Kurz-ID (#a1b2c3). Zeiten in Europe/Berlin, wenn nichts anderes gesagt ist. Microsoft 365 bleibt vorerst der Hauptkalender; die Karte hat „In Outlook übernehmen“ und .ics.",
  });

  ctx.agents.addTool({
    name: "calendar_list",
    description: "Termine auflisten. Ohne channel: alle Kanäle, in denen du Mitglied bist; channel \"here\" = diese Unterhaltung. from/to (YYYY-MM-DD) begrenzen den Zeitraum, Standard: ab heute 60 Tage.",
    inputSchema: { type: "object", properties: { channel: { type: "string" }, from: { type: "string" }, to: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      const arg = typeof args?.channel === "string" ? args.channel.trim() : "";
      const one = arg === "here" ? context?.channel : arg;
      if (arg === "here" && !one) throw new Error("Keine Unterhaltung: channel angeben oder weglassen.");
      const chans = one ? [{ id: one }] : await agentChannels(client);
      const names = new Map(chans.map((c) => [c.id, c.name]));
      const st = agentStore(client);
      const ids = chans.map((c) => c.id);
      const [list, rs] = await Promise.all([st.list(ids, client?.signal), st.rsvps(ids, client?.signal).catch(() => [])]);
      const from = dayDate(args?.from || dayKey(new Date()));
      const to = dayDate(args?.to || addDays(dayKey(new Date()), 60));
      return reply(list.filter((ev) => { const { start, end } = span(ev); return end >= from && start < new Date(+to + 86400000); })
        .map((ev) => ({ ...view(ev, rs.filter((r) => r.event === ev.id)), channel: ev.channel, ...(names.get(ev.channel) ? { channel_name: names.get(ev.channel) } : {}) })));
    },
  });

  ctx.agents.addTool({
    name: "calendar_create",
    description: "Termin im Kanal anlegen (Standard: diese Unterhaltung). post (Standard true) postet die Termin-Karte in den Chat, in den Thread dieser Unterhaltung, wenn es einen gibt; text ist optionaler Begleittext.",
    inputSchema: { type: "object", properties: { ...timeProps, post: { type: "boolean" }, text: { type: "string" } }, required: ["title", "start"], additionalProperties: false },
    async call(client, context, args) {
      need(args, "title");
      const channel = chan(args, context);
      const ev = await agentStore(client).create(channel, agentFields(args), client?.signal);
      let posted = null;
      if (args.post !== false) {
        const root = channel === context?.channel ? context?.root : undefined;
        posted = await postCard(agentSession(client), ev, { text: args.text, root }).then(() => true).catch((e) => "Karte nicht gepostet: " + errText(e));
      }
      return reply({ ...view(ev), channel: ev.channel, posted });
    },
  });

  ctx.agents.addTool({
    name: "calendar_update",
    description: "Termin ändern. id: volle ID oder Kurz-ID (#a1b2c3). Nur angegebene Felder ändern sich; participants ersetzt die Liste. Gleichzeitige Änderungen anderer bleiben erhalten.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, ...timeProps }, required: ["id"], additionalProperties: false },
    async call(client, context, args) {
      const ev = await resolve(client, context, args, need(args, "id"));
      const patch = agentFields(args, ev);
      if (!Object.keys(patch).length) throw new Error("Nichts zu ändern angegeben.");
      return reply(view(await agentStore(client).update(ev, patch, client?.signal)));
    },
  });

  ctx.agents.addTool({
    name: "calendar_cancel",
    description: "Termin absagen (entfernt ihn aus dem Kalender; Karten im Chat zeigen „abgesagt“). id: volle ID oder Kurz-ID.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, required: ["id"], additionalProperties: false },
    async call(client, context, args) {
      const ev = await resolve(client, context, args, need(args, "id"));
      await agentStore(client).remove(ev, client?.signal);
      return reply({ cancelled: true, id: ev.id, title: ev.title });
    },
  });

  ctx.agents.addTool({
    name: "calendar_rsvp",
    description: "Auf einen Termin antworten (mit deinem eigenen Schlüssel): status accepted, tentative oder declined.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" }, status: { type: "string", enum: RSVP } }, required: ["id", "status"], additionalProperties: false },
    async call(client, context, args) {
      const ev = await resolve(client, context, args, need(args, "id"));
      const r = await agentStore(client).rsvp(ev, args.status, client?.signal);
      return reply({ id: ev.id, title: ev.title, status: r?.status });
    },
  });

  ctx.agents.addTool({
    name: "calendar_ics",
    description: "iCalendar-Text (.ics) für einen Termin (id) oder alle kommenden Termine eines Kanals, z. B. zum Import in Outlook.",
    inputSchema: { type: "object", properties: { id: { type: "string" }, channel: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      if (typeof args?.id === "string" && args.id.trim()) return toIcs([await resolve(client, context, args, args.id.trim())], { link: eventLink });
      const list = await agentStore(client).list([chan(args, context)], client?.signal);
      return toIcs(list.filter((ev) => span(ev).end >= new Date()), { link: eventLink });
    },
  });

  ctx.agents.addTool({
    name: "calendar_open",
    description: "Öffne den Kalender eines Kanals (optional bei einem Termin) neben dieser Unterhaltung, wenn der Besitzer sie gerade ansieht.",
    inputSchema: { type: "object", properties: { channel: { type: "string" }, id: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      if (!context?.channel) throw new Error("Keine Unterhaltung, neben der der Kalender aufgehen kann");
      const channel = chan(args, context);
      const id = typeof args?.id === "string" && args.id.trim() ? (await resolve(client, context, args, args.id.trim())).id : undefined;
      const opened = ctx.panels.requestOpen({ target: targetOf(channel, id), channelId: context.channel, ...(context.root ? { rootId: context.root } : {}) });
      return opened ? "Neben der Unterhaltung geöffnet." : "Nicht geöffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App.";
    },
  });
}

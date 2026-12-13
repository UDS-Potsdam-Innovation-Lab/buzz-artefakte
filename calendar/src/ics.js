// iCalendar (RFC 5545) aus Terminen, zum Import in Outlook/Microsoft 365, Apple oder Google.
import { span } from "./store.js";

const esc = (s) => String(s ?? "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, (c) => "\\" + c);
const utc = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const day = (k) => k.replace(/-/g, "");
// Zeilen auf 75 Oktette falten.
function fold(line) {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const out = [];
  let cur = "", len = 0;
  for (const ch of line) {
    const n = new TextEncoder().encode(ch).length;
    if (len + n > (out.length ? 74 : 75)) { out.push(cur); cur = ""; len = 0; }
    cur += ch; len += n;
  }
  out.push(cur);
  return out.join("\r\n ");
}

export function toIcs(events, { name, link } = {}) {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//UDS//Buzz Kalender//DE", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  if (name) lines.push("X-WR-CALNAME:" + esc(name));
  for (const ev of events) {
    const { start, end } = span(ev);
    lines.push("BEGIN:VEVENT", `UID:${ev.id}@buzz-calendar`, `DTSTAMP:${utc(new Date((ev.updatedAt ?? Date.now() / 1000) * 1000))}`);
    if (ev.allDay) {
      lines.push(`DTSTART;VALUE=DATE:${day(ev.start)}`);
      lines.push(`DTEND;VALUE=DATE:${day(ev.end ?? new Date(+end).toISOString().slice(0, 10))}`);
    } else {
      lines.push(`DTSTART:${utc(start)}`, `DTEND:${utc(end)}`);
    }
    lines.push("SUMMARY:" + esc(ev.title));
    const desc = [ev.summary, ev.description, link ? link(ev) : ""].filter(Boolean).join("\n\n");
    if (desc) lines.push("DESCRIPTION:" + esc(desc));
    if (ev.locations?.length) lines.push("LOCATION:" + esc(ev.locations.join(", ")));
    const url = ev.links?.[0];
    if (url) lines.push("URL:" + url);
    if (ev.hashtags?.length) lines.push("CATEGORIES:" + ev.hashtags.map(esc).join(","));
    lines.push(`SEQUENCE:${Math.max(0, Math.floor((ev.updatedAt ?? 0) / 60) % 100000)}`, "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function downloadIcs(text, filename) {
  const blob = new Blob([text], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename.replace(/[^\w.\- äöüÄÖÜß]/g, "_");
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

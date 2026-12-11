// Nachbau der Metadaten-Prüfung des Relays (buzz crates/buzz-media/src/validation.rs
// validate_jpeg/png_metadata_free), damit Tests dieselben Bilder ablehnen wie der Relay.
// Liefert "" wenn ok, sonst den Grund.
export function relayMetadataProblem(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return jpeg(bytes);
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return png(bytes);
  return "";
}
function jpeg(b) {
  let i = 2, scan = false;
  while (i < b.length) {
    if (b[i] !== 0xff) { if (scan) { i++; continue; } return "invalid"; }
    while (i < b.length && b[i] === 0xff) i++;
    const m = b[i++];
    if (scan && m === 0) continue;
    if ((m >= 0xd0 && m <= 0xd7) || m === 1) continue;
    if (m === 0xd9) return i === b.length ? "" : "Daten nach EOI";
    const len = (b[i] << 8) | b[i + 1], end = i + len;
    const p = b.subarray(i + 2, end);
    if (m === 0xe0) {
      const ok = p.length >= 14 && String.fromCharCode(...p.subarray(0, 5)) === "JFIF\0" && p.length === 14 + 3 * p[12] * p[13];
      if (!ok) return "APP0 nicht kanonisch";
    } else if (m === 0xee) {
      if (p.length !== 12 || String.fromCharCode(...p.subarray(0, 5)) !== "Adobe") return "APP14 nicht kanonisch";
    } else if ((m >= 0xe1 && m <= 0xed) || m === 0xef || m === 0xfe) return `JPEG-Segment ${m.toString(16)}`;
    i = end; scan = m === 0xda;
  }
  return "invalid";
}
const RENDER = new Set(["cHRM", "gAMA", "sBIT", "sRGB", "bKGD", "hIST", "tRNS", "sPLT", "acTL", "fcTL", "fdAT"]);
function png(b) {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  let i = 8;
  while (i < b.length) {
    const len = v.getUint32(i), kind = String.fromCharCode(...b.subarray(i + 4, i + 8)), end = i + 12 + len;
    if (["tEXt", "eXIf", "zTXt", "iTXt", "iCCP"].includes(kind)) return `PNG-Block ${kind}`;
    if ((b[i + 4] & 0x20) && !RENDER.has(kind)) return `PNG-Block ${kind}`;
    i = end;
    if (kind === "IEND") return i === b.length ? "" : "Daten nach IEND";
  }
  return "kein IEND";
}

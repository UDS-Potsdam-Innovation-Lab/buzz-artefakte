// Große PowerPoint-Datei für Tests: Folienmaster mit Logo und Titelbild aus dem CollabHub-Testbau, dazu Ballast (Video, Foto, Schrift),
// wie ihn echte Dateien haben. COLLABHUB_SRC=<checkout>
import crypto from "node:crypto";
const SRC = process.env.COLLABHUB_SRC;
const { pptx, kreis, png } = await import(SRC + "/test/pptxbau.mjs");
const { unzipSync, zipSync } = await import(SRC + "/node_modules/fflate/esm/index.mjs");
export const datei = ({ rauschen = 900 } = {}) => {
  const zufall = crypto.randomBytes(rauschen * rauschen * 3); // lässt sich nicht packen: wie ein Foto als PNG
  const foto = png(rauschen, rauschen, (x, y) => { const i = (y * rauschen + x) * 3; return [20 + zufall[i] % 60, 80 + zufall[i + 1] % 60, 160 + zufall[i + 2] % 60, 255]; });
  const z = unzipSync(pptx({ bilder: { logo: kreis([194, 24, 91]), titel: foto } }));
  z["ppt/media/film.mp4"] = crypto.randomBytes(3_000_000);
  z["ppt/fonts/font1.fntdata"] = crypto.randomBytes(500_000);
  return Buffer.from(zipSync(z, { level: 0 }));
};

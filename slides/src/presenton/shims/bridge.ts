// Verbindung zwischen Presentons Editor-Code und dem Buzz-Plugin. Das Plugin setzt die Werte beim Einhängen.
export const bridge: {
  /** Lädt eine Datei in die Ablage und gibt die https-Adresse zurück. */
  upload: ((file: File) => Promise<string>) | null;
  /** Basis-Adresse der Vorlagen (öffentliches Repo), z. B. https://raw.githubusercontent.com/<user>/<repo>/main */
  assetBase: string;
  /** Vorlage des gerade gerenderten Decks, für /static/…-Pfade. */
  template: string;
  notify: (msg: string) => void;
} = { upload: null, assetBase: "", template: "", notify: () => {} };

// Tailwind nur für Presentons Editor-Bedienelemente: ohne Preflight, begrenzt auf .uds-presenton.
import base from "./vendor/presenton/tailwind.config";
export default {
  ...base,
  important: ".uds-presenton",
  corePlugins: { preflight: false },
  content: ["./vendor/presenton/**/*.{ts,tsx}", "./src/presenton/**/*.{ts,tsx}"],
};

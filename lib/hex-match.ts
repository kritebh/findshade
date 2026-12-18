import { rankShades } from "./color";
import { shadesByBrand } from "./catalog";

// Kept apart from server-match.ts so /hex pages don't bundle data/matches.json (7 MB).
export function matchHex(hex: string, limit = 4) {
  return {
    "asian-paints": rankShades(hex, shadesByBrand["asian-paints"], limit),
    "birla-opus": rankShades(hex, shadesByBrand["birla-opus"], limit),
  };
}

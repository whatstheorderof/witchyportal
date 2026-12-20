import { YULE_NIGHTS } from "@/lib/astro/text/stars/yule";

/** Night slugs are night-1 … night-12 (20–31 December). */
export const nightSlug = (i: number) => `night-${i + 1}`;
export const nightIndex = (slug: string) => {
  const m = /^night-(\d{1,2})$/.exec(slug);
  const i = m ? Number(m[1]) - 1 : -1;
  return i >= 0 && i < YULE_NIGHTS.length ? i : -1;
};

/** Where we are in the season for a UK calendar date (YYYY-MM-DD). */
export function yuleState(ukDate: string): { phase: "before" | "during" | "after"; index: number; daysTo: number } {
  const [y, m, d] = ukDate.split("-").map(Number);
  if (m === 12 && d >= 20) return { phase: "during", index: d - 20, daysTo: 0 };
  const daysTo = Math.round((Date.UTC(y, 11, 20) - Date.UTC(y, m - 1, d)) / 86400000);
  // December before the 20th counts down; the rest of the year, Yule "returns".
  return { phase: m === 12 ? "before" : "after", index: -1, daysTo };
}

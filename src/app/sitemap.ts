import type { MetadataRoute } from "next";
import { NUM_KEYS, numSlug } from "@/lib/numerology";
import { WITCH_TYPES } from "@/lib/astro/text/stars/quizzes";
import { DREAMS } from "@/lib/astro/text/stars/dreams";
import { CORRESPONDENCES } from "@/lib/astro/text/stars/correspondences";
import { siteUrl } from "@/lib/env";
import { listPosts, listRetreats } from "@/lib/queries";
import { SIGNS } from "@/lib/astro/types";
import { CALCS, CALC_KINDS } from "@/lib/astro/calc-meta";
import { ANIMALS } from "@/lib/astro/chinese-rules";
import { CHINESE_YEARS } from "@/lib/astro/chinese-years";
import { yearlyYears } from "@/lib/astro/yearly";

type Entry = MetadataRoute.Sitemap[number];

// [path, how often it changes, priority]
const STATIC: [string, Entry["changeFrequency"], number][] = [
  ["", "daily", 1],
  ["/retreats", "weekly", 0.9],
  ["/services", "monthly", 0.8],
  ["/about", "monthly", 0.8],
  ["/gallery", "monthly", 0.6],
  ["/press", "monthly", 0.6],
  ["/yule", "weekly", 0.7],
  ...Array.from({ length: 12 }, (_, i) => [`/yule/night-${i + 1}`, "yearly", 0.6] as [string, Entry["changeFrequency"], number]),
  ["/tarot", "daily", 0.8],
  ["/moon", "daily", 0.8],
  ["/birth-chart", "monthly", 0.9],
  ["/zodiac", "monthly", 0.7],
  ["/horoscope", "daily", 0.9],
  ...SIGNS.map((s) => [`/horoscope/${s.toLowerCase()}`, "daily", 0.8] as [string, Entry["changeFrequency"], number]),
  ...SIGNS.map((s) => [`/horoscope/${s.toLowerCase()}/monthly`, "weekly", 0.6] as [string, Entry["changeFrequency"], number]),
  ["/this-week-in-astrology", "daily", 0.8],
  ["/today", "daily", 0.6],
  ["/compatibility", "monthly", 0.8],
  ["/compatibility/love", "monthly", 0.7],
  ["/compatibility/birth-chart", "monthly", 0.7],
  ...SIGNS.flatMap((a, i) => SIGNS.slice(i).map((b) => [`/compatibility/${a.toLowerCase()}-and-${b.toLowerCase()}`, "monthly", 0.5] as [string, Entry["changeFrequency"], number])),
  ["/moon/phases", "daily", 0.7],
  ["/calculators", "monthly", 0.7],
  ...CALC_KINDS.map((k) => [CALCS[k].path, "monthly", 0.8] as [string, Entry["changeFrequency"], number]),
  ["/mercury-retrograde", "weekly", 0.8],
  ["/eclipses", "monthly", 0.7],
  ...yearlyYears().flatMap((y) => SIGNS.map((s) => [`/horoscope/${s.toLowerCase()}/${y}`, "monthly", 0.7] as [string, Entry["changeFrequency"], number])),
  ["/chinese-zodiac", "monthly", 0.7],
  ["/dream-dictionary", "monthly", 0.7],
  ["/correspondences", "monthly", 0.7],
  ["/numerology", "monthly", 0.7],
  ["/quizzes", "monthly", 0.6],
  ["/quizzes/which-witch", "monthly", 0.6],
  ["/quizzes/feral-goddess-rising", "monthly", 0.6],
  ...WITCH_TYPES.map((w) => [`/quizzes/which-witch/${w}`, "monthly", 0.5] as [string, Entry["changeFrequency"], number]),
  ...NUM_KEYS.map((n) => [`/numerology/${numSlug(n)}`, "monthly", 0.6] as [string, Entry["changeFrequency"], number]),
  ...Object.keys(CORRESPONDENCES).map((c) => [`/correspondences/${c}`, "monthly", 0.6] as [string, Entry["changeFrequency"], number]),
  ...Object.keys(DREAMS).map((d) => [`/dream-dictionary/${d}`, "monthly", 0.6] as [string, Entry["changeFrequency"], number]),
  ...Object.keys(CHINESE_YEARS).map((y) => [`/chinese-zodiac/${y}`, "monthly", 0.7] as [string, Entry["changeFrequency"], number]),
  ...ANIMALS.map((a) => [`/chinese-zodiac/${a.toLowerCase()}`, "monthly", 0.6] as [string, Entry["changeFrequency"], number]),
  ...SIGNS.map((s) => [`/zodiac/${s.toLowerCase()}`, "monthly", 0.6] as [string, Entry["changeFrequency"], number]),
  ["/ask-a-witch", "weekly", 0.7],
  ["/watch", "weekly", 0.6],
  ["/discover", "weekly", 0.6],
  ["/tips", "weekly", 0.6],
  ["/articles", "weekly", 0.6],
  ["/astrology", "weekly", 0.6],
  ["/testimonials", "monthly", 0.5],
  ["/contact", "yearly", 0.5],
  ["/socials", "yearly", 0.3],
  ["/policies/booking-terms", "yearly", 0.2],
  ["/policies/privacy", "yearly", 0.2],
  ["/policies/terms", "yearly", 0.2],
  ["/policies/cookies", "yearly", 0.2],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const abs = (u: string) => (/^https?:\/\//.test(u) ? u : base + u);
  const statics: MetadataRoute.Sitemap = STATIC.map(([p, changeFrequency, priority]) => ({ url: base + p, changeFrequency, priority }));
  try {
    const [retreats, articles, astro, tips, affs, mots] = await Promise.all([listRetreats(), listPosts("article"), listPosts("astrology"), listPosts("tip"), listPosts("affirmation"), listPosts("motivation")]);
    const post = (path: string) => (a: (typeof articles)[number]): Entry => ({
      url: `${base}${path}/${a.slug}`,
      lastModified: a.updatedAt,
      changeFrequency: "monthly",
      priority: 0.5,
      ...(a.cover?.url ? { images: [abs(a.cover.url)] } : {}),
    });
    return [
      ...statics,
      ...retreats.map((r): Entry => ({
        url: `${base}/retreats/${r.slug}`,
        lastModified: r.updatedAt,
        changeFrequency: "weekly",
        priority: 0.9,
        ...(r.hero?.url ? { images: [abs(r.hero.url)] } : {}),
      })),
      ...articles.map(post("/articles")),
      ...astro.map(post("/astrology")),
      ...[...tips, ...affs, ...mots].map(post("/tips")),
    ];
  } catch {
    return statics;
  }
}

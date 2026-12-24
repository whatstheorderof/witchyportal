/**
 * Press coverage for /press. Newest first. Summaries are written for this site
 * (the full articles belong to their publications); quotes are Yulia's own words
 * as printed in the feature. Add a `url` when there is a link to the article.
 */

export interface PressItem {
  slug: string;
  publication: string;
  date: string; // YYYY-MM
  title: string;
  headline: string;
  image: { src: string; alt: string; width: number; height: number };
  url?: string;
  summary: string[];
  quotes: string[];
  highlights: string[];
}

export const press: PressItem[] = [
  {
    slug: "pink-pr-divine-feminine-award-2026",
    publication: "PINK PR Magazine",
    date: "2026-12",
    title: "The Divine Feminine Award 2026",
    headline: "Discovering the Fierce Power Within",
    image: {
      src: "/images/press/pink-pr-divine-feminine-award-2026.jpg",
      alt: "PINK PR Magazine cover: Yulia in a red jewelled crown, holding The Divine Feminine Award 2026",
      width: 1080,
      height: 1250,
    },
    summary: [
      "Yulia Moon, whose full name is Yulia Romanova, received The Divine Feminine Award 2026 and was profiled by PINK PR Magazine. The feature explores what the Divine Feminine means to her: not only softness and grace, but a fierce, decisive energy that she believes lives in every woman, and in every person, and that helps us recognise our potential instead of letting fear or other people's expectations shape our lives.",
      "It follows her path from a childhood fascination with crystals and astrology, to a move to London in search of belonging, to a difficult time when a close friend encouraged her to explore spirituality more deeply. That personal search grew into a wish to share what she had learned, first through her own social media, then through her YouTube show Ask a Witch, and now through Witchy Portal, which she describes as a portal of knowledge.",
      "The article also looks at her creative life beyond spirituality: modelling, acting, dance and award-winning films, her win at Miss Generation 2025, her work choreographing contestants for Miss Generation 2027, and her role as an ambassador and mentor with the charity AndJustBe. It closes with her retreat Feral Goddess Rising, created to help women reconnect with themselves and their inner strength.",
    ],
    quotes: [
      "The beauty lies in your energy, not your body.",
      "When you are free to be who you are, achieving your goals comes naturally.",
    ],
    highlights: [
      "The Divine Feminine Award 2026 (UK)",
      "Miss Generation 2025",
      "Ambassador and mentor with AndJustBe",
      "Host of Ask a Witch on YouTube",
    ],
  },
];

import Link from "@/i18n/client";
import { getI18n } from "@/i18n/server";
import { localeMeta } from "@/i18n/meta";
import { PageHero } from "@/components/Section";
import { PhotoGrid, type GridPhoto } from "@/components/PhotoGrid";
import { FALLBACK_IMAGES } from "@/components/MediaImage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";
import { eventPhotos } from "@content/gallery";
import { craft } from "@content/craft";

export async function generateMetadata() {
  const { t } = await getI18n();
  return localeMeta({
    title: t("Gallery"),
    description: t("Photos of Yulia Moon: reading tarot at live events, her Miss Generation 2025 crowning, rituals by the sea and the altars behind Witchy Portal."),
    path: "/gallery",
  });
}

const SEA = ["sea", "golden", "dance", "wade", "horizon", "red", "crownPortrait", "hornsPortrait", "wings", "veilWings", "veiledSea", "veil", "horns", "cape", "crown"] as const;
const ALTAR = ["redCandles", "candleWindow", "redSmoke"] as const;

export default async function GalleryPage() {
  const { t, tc } = await getI18n();
  const fb = (k: keyof typeof FALLBACK_IMAGES): GridPhoto => {
    const f = FALLBACK_IMAGES[k];
    return { src: f.url, alt: tc(f.alt), width: f.width, height: f.height };
  };
  const sections: { id: string; eyebrow: string; title: string; text: string; photos: GridPhoto[] }[] = [
    {
      id: "live-events", eyebrow: t("Live events"), title: t("Readings at Yulia’s last live event"),
      text: t("Cards, candles and crystals: Yulia reading tarot for guests at her stall."),
      photos: eventPhotos.map((p) => ({ ...p, alt: tc(p.alt) })),
    },
    {
      id: "miss-generation", eyebrow: t("Miss Generation 2025"), title: t("Crowned Miss Generation 2025"), text: "",
      photos: [
        { src: "/images/miss-generation-sash.jpg", alt: t("Yulia smiling in her jewelled crown and Miss Generation 2025 sash, hands raised to the crown"), width: 1200, height: 1600 },
        { src: "/images/miss-generation-bouquet.jpg", alt: t("Yulia laughing on stage in her crown and Miss Generation sash, raising a bouquet of flowers"), width: 1200, height: 1600 },
        { src: "/images/miss-generation-crowning.jpg", alt: t("Yulia on stage in a red feathered gown and Miss Generation sash, holding the jewelled crown on her head"), width: 1200, height: 1600 },
      ],
    },
    { id: "sea", eyebrow: t("By the sea"), title: t("Rituals by the sea"), text: "", photos: SEA.map(fb) },
    {
      id: "altar", eyebrow: t("My craft"), title: t("At Yulia’s altar"), text: "",
      photos: [...craft.map((c) => ({ src: c.src, alt: tc(c.alt), width: 1024, height: 1024 })), ...ALTAR.map(fb)],
    },
  ];
  return (
    <>
      <JsonLd data={breadcrumbLd([[t("Gallery"), "/gallery"]])} />
      <PageHero image="eventTwirl" eyebrow={t("Gallery")} title={t("Moments of magic")} intro={t("Yulia at live events, on stage, by the sea and at her altar. Tap a photo to see it full size.")}>
        <nav aria-label={t("Gallery sections")} className="mt-6 flex flex-wrap gap-2">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`} className="chip">{s.eyebrow}</a>)}
        </nav>
      </PageHero>
      <div className="container-page grid gap-16 py-14 lg:gap-24 lg:py-20">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24" aria-labelledby={`${s.id}-title`}>
            <p className="eyebrow">{s.eyebrow}</p>
            <h2 id={`${s.id}-title`} className="display-md mt-2">{s.title}</h2>
            {s.text && <p className="mt-3 max-w-2xl text-ink/80">{s.text}</p>}
            <div className="mt-8"><PhotoGrid photos={s.photos} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" /></div>
          </section>
        ))}
        <div className="flex flex-wrap gap-3">
          <Link href="/services#events" className="btn-primary">{t("Book Yulia for your event")}</Link>
          <Link href="/about" className="btn-outline">{t("About Yulia")}</Link>
        </div>
      </div>
    </>
  );
}

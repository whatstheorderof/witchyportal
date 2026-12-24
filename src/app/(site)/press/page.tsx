import Image from "next/image";
import Link from "@/i18n/client";
import { getI18n } from "@/i18n/server";
import { localeMeta } from "@/i18n/meta";
import { PageHero } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd } from "@/lib/seo";
import { ArrowRight, ExternalIcon } from "@/components/Icons";
import { press } from "@content/press";

export async function generateMetadata() {
  const { t } = await getI18n();
  return localeMeta({
    title: t("Press"),
    description: t("Yulia Moon in the press: The Divine Feminine Award 2026 and her feature in PINK PR Magazine, Miss Generation 2025, and more."),
    path: "/press",
  });
}

export default async function PressPage() {
  const { t, tc, info } = await getI18n();
  const monthFmt = new Intl.DateTimeFormat(info.intl, { month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <JsonLd data={[
        breadcrumbLd([[t("Press"), "/press"]]),
        ...press.map((p) => ({
          "@context": "https://schema.org", "@type": "NewsArticle", headline: `${tc(p.title)}: ${tc(p.headline)}`,
          publisher: { "@type": "Organization", name: p.publication }, datePublished: p.date, image: absoluteUrl(p.image.src),
          about: { "@id": absoluteUrl("/about#yulia") }, ...(p.url ? { url: p.url } : {}),
        })),
      ]} />
      <PageHero image="eventTarot" eyebrow={t("Press")} title={t("In the press")} intro={t("Awards, features and interviews with Yulia Moon.")} />
      <div className="container-page grid gap-16 py-14 lg:gap-24 lg:py-20">
        {press.map((p) => (
          <article key={p.slug} id={p.slug} className="scroll-mt-24 grid items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16" aria-labelledby={`${p.slug}-title`}>
            <figure className="lg:sticky lg:top-28">
              <div className="relative aspect-[1080/1250] overflow-hidden rounded-[2rem] rounded-ss-[6rem] shadow-[0_30px_60px_-30px_rgb(74_31_64/0.45)]">
                <Image src={p.image.src} alt={tc(p.image.alt)} fill sizes="(min-width:1024px) 36vw, 92vw" className="object-cover" priority />
              </div>
              <figcaption className="mt-3 text-sm text-muted">{p.publication} · {monthFmt.format(new Date(`${p.date}-01T12:00:00Z`))}</figcaption>
            </figure>
            <div>
              <p className="eyebrow">{p.publication}</p>
              <h2 id={`${p.slug}-title`} className="display-md mt-2">{tc(p.title)}</h2>
              <p className="mt-2 font-display text-2xl italic text-plum-soft">{tc(p.headline)}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={t("Highlights")}>
                {p.highlights.map((h) => <li key={h} className="chip">{tc(h)}</li>)}
              </ul>
              <div className="mt-8 grid gap-4 text-lg leading-relaxed text-ink/85">
                {p.summary.map((s) => <p key={s.slice(0, 24)}>{tc(s)}</p>)}
              </div>
              <div className="mt-10 grid gap-4">
                {p.quotes.map((q) => (
                  <blockquote key={q} lang="en" className="rounded-[2rem] bg-blush/50 p-6 sm:p-8">
                    <p className="font-display text-2xl italic text-plum sm:text-3xl">“{q}”</p>
                    <footer className="mt-3 text-sm text-muted">— Yulia Moon, {p.publication}</footer>
                  </blockquote>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-primary">{t("Read the full feature")} <ExternalIcon /></a>}
                <Link href="/about" className="btn-outline">{t("About Yulia")} <ArrowRight /></Link>
                <Link href="/retreats" className="btn-outline">{t("Feral Goddess Rising")}</Link>
              </div>
            </div>
          </article>
        ))}
        <section className="rounded-[2rem] bg-plum-deep p-6 text-ivory sm:p-10" aria-labelledby="press-enquiries">
          <h2 id="press-enquiries" className="font-display text-3xl text-ivory">{t("Press and media enquiries")}</h2>
          <p className="mt-2 max-w-2xl text-ivory/80">{t("For interviews, features, events and collaborations, get in touch with Yulia directly.")}</p>
          <Link href="/contact" className="btn-light mt-6 inline-flex">{t("Contact Yulia")}</Link>
        </section>
      </div>
    </>
  );
}

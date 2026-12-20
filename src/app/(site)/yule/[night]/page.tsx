import Link from "@/i18n/client";
import { notFound } from "next/navigation";
import { getReadings } from "@/i18n/readings";
import { localeMeta } from "@/i18n/meta";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/stars/Faqs";
import { absoluteUrl, breadcrumbLd } from "@/lib/seo";
import { nightIndex, nightSlug } from "@/lib/yule";
import { YULE_NIGHTS, YULE_NOTE } from "@/lib/astro/text/stars/yule";
import { CORRESPONDENCES, KIND_LABEL } from "@/lib/astro/text/stars/correspondences";

type Props = { params: Promise<{ night: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => YULE_NIGHTS.map((_, i) => ({ night: nightSlug(i) }));

export async function generateMetadata({ params }: Props) {
  const i = nightIndex((await params).night);
  if (i < 0) return { title: "Not found" };
  const rx = await getReadings();
  const n = rx.deep(YULE_NIGHTS[i]);
  return localeMeta({
    title: rx.t("Yule night {n}: {title}", { n: i + 1, title: n.title }),
    description: n.summary,
    path: `/yule/${nightSlug(i)}`,
  });
}

export default async function YuleNightPage({ params }: Props) {
  const i = nightIndex((await params).night);
  if (i < 0) notFound();
  const rx = await getReadings();
  const { t } = rx, L = rx.lang;
  const n = rx.deep(YULE_NIGHTS[i]);
  const date = new Intl.DateTimeFormat(rx.intl, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 11, n.day)));
  const path = `/yule/${nightSlug(i)}`;
  const prev = i > 0 ? i - 1 : null, next = i < YULE_NIGHTS.length - 1 ? i + 1 : null;
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Article", headline: `${t("Yule night {n}", { n: i + 1 })}: ${n.title}`, description: n.summary, inLanguage: L, author: { "@id": absoluteUrl("/about#yulia") }, publisher: { "@id": absoluteUrl("/#organization") }, url: absoluteUrl(path) },
        breadcrumbLd([[t("Yule"), "/yule"], [n.title, path]]),
      ]} />
      <section className="bg-plum-deep pt-24 pb-14 text-ivory lg:pt-32">
        <div className="container-page max-w-3xl">
          <nav aria-label={t("Breadcrumb")} className="text-sm text-ivory/70"><Link href="/yule" className="hover:text-ivory">{t("The twelve nights of Yule")}</Link></nav>
          <p className="eyebrow mt-6 text-blush">{t("Night {n} of 12", { n: i + 1 })} · {date}</p>
          <h1 lang={L} className="display-lg mt-2 text-ivory">{n.title}</h1>
          <p lang={L} className="mt-3 text-sm uppercase tracking-[0.15em] text-blush">{n.keywords.join(" · ")}</p>
          <p lang={L} className="mt-5 max-w-2xl text-lg text-ivory/85">{n.summary}</p>
        </div>
      </section>
      <div className="container-page grid max-w-3xl gap-6 py-12">
        <section className="card p-6 sm:p-8"><h2 className="font-display text-2xl text-plum sm:text-3xl">{t("The magic of this night")}</h2><Prose text={n.meaning} className="mt-3" lang={L} /></section>
        <section className="rounded-[2rem] bg-blush/50 p-6 sm:p-8">
          <p className="eyebrow">{t("Yulia’s ritual")}</p>
          <Prose text={n.ritual} className="mt-2" lang={L} />
          <h2 className="mt-6 font-display text-2xl text-plum">{t("Only have five minutes?")}</h2>
          <Prose text={n.quick} className="mt-2" lang={L} />
        </section>
        <section className="card p-6 sm:p-8">
          <p className="eyebrow">{t("Journal prompt")}</p>
          <p lang={L} className="mt-2 font-display text-2xl italic text-plum sm:text-3xl">{n.prompt}</p>
          <Link href={`/journal?add=note&title=${encodeURIComponent(`${t("Yule night {n}", { n: i + 1 })}: ${n.title}`)}`} className="btn-outline mt-5 inline-flex">{t("Write it in my journal")}</Link>
        </section>
        <section aria-labelledby="yule-kit">
          <h2 id="yule-kit" className="font-display text-2xl text-plum sm:text-3xl">{t("Tonight’s little kit")}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {YULE_NIGHTS[i].kit.map((slug) => {
              const c = CORRESPONDENCES[slug];
              return (
                <li key={slug}>
                  <Link href={`/correspondences/${slug}`} className="card block h-full p-5 transition hover:-translate-y-0.5">
                    <span className="block text-xs uppercase tracking-[0.15em] text-plum-soft">{t(KIND_LABEL[c.kind].one)}</span>
                    <span className="mt-1 block font-display text-2xl text-plum">{t(c.name)}</span>
                    <span lang={L} className="mt-1 block text-sm text-ink/80">{rx(c.summary)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        <nav aria-label={t("More nights of Yule")} className="flex flex-wrap gap-3">
          {prev !== null && <Link href={`/yule/${nightSlug(prev)}`} className="btn-outline">← {t("Night {n}", { n: prev + 1 })}</Link>}
          {next !== null && <Link href={`/yule/${nightSlug(next)}`} className="btn-primary">{t("Night {n}", { n: next + 1 })} →</Link>}
          <Link href="/yule" className="btn-outline">{t("All twelve nights")}</Link>
        </nav>
        <p lang={L} className="text-xs text-muted">{rx(YULE_NOTE)}</p>
      </div>
    </>
  );
}

import Link from "@/i18n/client";
import { getReadings } from "@/i18n/readings";
import { localeMeta } from "@/i18n/meta";
import { PageHero } from "@/components/Section";
import { Prose } from "@/components/stars/Faqs";
import { JsonLd } from "@/components/JsonLd";
import { YuleTonight } from "@/components/yule/YuleTonight";
import { breadcrumbLd } from "@/lib/seo";
import { nightSlug } from "@/lib/yule";
import { YULE_INTRO, YULE_NIGHTS, YULE_NOTE } from "@/lib/astro/text/stars/yule";

export async function generateMetadata() {
  const { t } = await getReadings();
  return localeMeta({
    title: t("The twelve nights of Yule: a ritual for every night"),
    description: t("Yule from 20 to 31 December with Yulia Moon: the meaning of each of the twelve nights, a simple ritual for every night and a journal prompt, from Mothers' Night to New Year's Eve."),
    path: "/yule",
  });
}

export default async function YulePage() {
  const rx = await getReadings();
  const { t } = rx, L = rx.lang;
  const nights = rx.deep(YULE_NIGHTS);
  const dateFmt = new Intl.DateTimeFormat(rx.intl, { day: "numeric", month: "long", timeZone: "UTC" });
  const dateOf = (day: number) => dateFmt.format(new Date(Date.UTC(2026, 11, day)));
  return (
    <>
      <JsonLd data={breadcrumbLd([[t("Yule"), "/yule"]])} />
      <PageHero image="eventCandle" eyebrow={t("Yule · 20–31 December")} title={t("The twelve nights of Yule")} intro={t("A ritual for every night of midwinter, from Mothers' Night to the last night of the year.")} />
      <div className="container-page py-14 lg:py-20">
        <YuleTonight nights={nights.map((n) => ({ title: n.title, summary: n.summary, day: n.day }))} />
        <div className="mt-12 max-w-3xl"><Prose text={rx(YULE_INTRO)} lang={L} /></div>
        <section className="mt-14" aria-labelledby="yule-nights">
          <h2 id="yule-nights" className="display-md">{t("Night by night")}</h2>
          <ol lang={L} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nights.map((n, i) => (
              <li key={n.day}>
                <Link href={`/yule/${nightSlug(i)}`} className="card flex h-full gap-4 p-5 transition hover:-translate-y-0.5">
                  <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lavender/60 font-display text-2xl text-plum">{i + 1}</span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.15em] text-plum-soft">{t("Night {n}", { n: i + 1 })} · {dateOf(n.day)}</span>
                    <span className="mt-1 block font-display text-2xl text-plum">{n.title}</span>
                    <span className="mt-1 block text-[0.95rem] text-ink/80">{n.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
        <div className="mt-14 grid gap-4 rounded-[2rem] bg-blush/50 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="font-display text-3xl text-plum">{t("Celebrate Yule with me")}</p>
            <p className="mt-2 text-ink/80">{t("I share each night's magic on Instagram. Follow along, keep your notes in your journal, and book a reading for the year ahead.")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/socials" className="btn-primary">{t("Follow on Instagram")}</Link>
            <Link href="/services" className="btn-outline">{t("Book a reading")}</Link>
          </div>
        </div>
        <p lang={L} className="mt-8 max-w-3xl text-xs text-muted">{rx(YULE_NOTE)}</p>
      </div>
    </>
  );
}

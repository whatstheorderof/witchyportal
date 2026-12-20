"use client";

import { useEffect, useState } from "react";
import Link, { useI18n } from "@/i18n/client";
import { ukToday } from "@/lib/daily-ritual";
import { nightSlug, yuleState } from "@/lib/yule";

type Night = { title: string; summary: string; day: number };

/**
 * Today's night of Yule, worked out in the visitor's browser on the UK date, so a page
 * served from the CDN cache never shows yesterday's night after midnight.
 */
export function YuleTonight({ nights, variant = "card" }: { nights: Night[]; variant?: "card" | "banner" }) {
  const { t, rlang } = useI18n();
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(ukToday()), []);
  if (!today) return variant === "card" ? <div className="min-h-40" aria-hidden /> : null;
  const s = yuleState(today);

  if (variant === "banner") {
    if (!(s.phase === "during" || (s.phase === "before" && s.daysTo <= 10))) return null;
    const n = s.phase === "during" ? nights[s.index] : null;
    return (
      <Link href={n ? `/yule/${nightSlug(s.index)}` : "/yule"} className="group flex flex-wrap items-center justify-between gap-3 rounded-[2rem] bg-plum-deep p-5 text-ivory sm:p-6">
        <span>
          <span className="eyebrow block text-blush">{n ? t("Yule · night {n} of 12", { n: s.index + 1 }) : t("Yule begins in {n} days", { n: s.daysTo })}</span>
          <span lang={rlang} className="mt-1 block font-display text-2xl sm:text-3xl">{n ? n.title : t("The twelve nights of Yule")}</span>
        </span>
        <span className="btn-light">{n ? t("Tonight’s ritual") : t("See the twelve nights")}</span>
      </Link>
    );
  }

  if (s.phase === "during") {
    const n = nights[s.index];
    return (
      <div className="rounded-[2rem] bg-plum-deep p-6 text-ivory sm:p-10">
        <p className="eyebrow text-blush">{t("Tonight · night {n} of 12", { n: s.index + 1 })}</p>
        <p lang={rlang} className="mt-2 font-display text-4xl sm:text-5xl">{n.title}</p>
        <p lang={rlang} className="mt-3 max-w-2xl text-ivory/85">{n.summary}</p>
        <Link href={`/yule/${nightSlug(s.index)}`} className="btn-light mt-6 inline-flex">{t("Tonight’s ritual")}</Link>
      </div>
    );
  }
  return (
    <div className="rounded-[2rem] bg-plum-deep p-6 text-ivory sm:p-10">
      <p className="eyebrow text-blush">{s.phase === "before" ? t("Yule begins in {n} days", { n: s.daysTo }) : t("Yule returns on 20 December")}</p>
      <p className="mt-2 font-display text-4xl sm:text-5xl">{t("The twelve nights of Yule")}</p>
      <p className="mt-3 max-w-2xl text-ivory/85">{t("Read every night below and prepare your candles, evergreens and journal.")}</p>
    </div>
  );
}

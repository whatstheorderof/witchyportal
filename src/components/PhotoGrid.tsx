"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useI18n } from "@/i18n/client";

export type GridPhoto = { src: string; alt: string; width: number; height: number };

/**
 * A grid of photos; tapping one opens it full size in a native <dialog>
 * (Esc or the close button shuts it, arrow keys / buttons move between photos).
 */
export function PhotoGrid({ photos, className = "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3", tileClass = "aspect-[4/5]", sizes = "(min-width:1024px) 30vw, 46vw" }: { photos: GridPhoto[]; className?: string; tileClass?: string; sizes?: string }) {
  const { t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (n: number) => setOpen((i) => (i === null ? i : (i + n + photos.length) % photos.length));
  const p = open !== null ? photos[open] : null;

  return (
    <>
      <ul className={className}>
        {photos.map((ph, i) => (
          <li key={ph.src} className={`relative overflow-hidden rounded-2xl ${tileClass}`}>
            <button type="button" onClick={() => setOpen(i)} className="group absolute inset-0 focus-visible:outline-offset-[-3px]" aria-label={t("Open photo: {alt}", { alt: ph.alt })}>
              <Image src={ph.src} alt="" fill sizes={sizes} className="object-cover object-[center_30%] transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}
        aria-label={p?.alt}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/95"
      >
        {p && (
          <figure className="flex h-[100svh] w-screen bg-black/90 flex-col items-center justify-center gap-3 p-4 sm:p-8">
            <div className="relative min-h-0 w-full flex-1">
              <Image src={p.src} alt={p.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="max-w-2xl text-center text-sm text-ivory/85">{p.alt}</figcaption>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => step(-1)} className="btn-outline min-h-11 border-ivory/40 text-ivory hover:bg-ivory/10">{t("Previous")}</button>
              <span className="text-sm text-ivory/70">{t("{n} of {total}", { n: (open ?? 0) + 1, total: photos.length })}</span>
              <button type="button" onClick={() => step(1)} className="btn-outline min-h-11 border-ivory/40 text-ivory hover:bg-ivory/10">{t("Next")}</button>
              <button type="button" onClick={() => setOpen(null)} className="btn-light min-h-11" autoFocus>{t("Close")}</button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}

import Image from "next/image";
import type { Shot } from "@/lib/services";

type Props = {
  shot: Shot;
  className?: string;
  /** Tailwind aspect classes, e.g. "aspect-[4/3] md:aspect-[4/5]" */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "stone" | "ink";
};

/**
 * Renders a real client photo when `shot.src` exists. Otherwise it shows an
 * art-directed placeholder carrying the photography brief, so a stock image is
 * never presented as MAA Digital's own work.
 */
export function Figure({ shot, className = "", ratio = "aspect-[4/3]", sizes = "100vw", priority, tone = "stone" }: Props) {
  if (shot.src) {
    return (
      <figure className={className}>
        <div className={`relative overflow-hidden bg-stone ${ratio}`}>
          <Image src={shot.src} alt={shot.alt} fill sizes={sizes} priority={priority} className="object-cover" />
        </div>
        {shot.caption && <figcaption className="mt-3 text-sm text-grey">{shot.caption}</figcaption>}
      </figure>
    );
  }

  const dark = tone === "ink";
  return (
    <figure className={className}>
      <div
        role="img"
        aria-label={`Photo coming soon: ${shot.alt}`}
        className={`crop-marks relative flex flex-col justify-end overflow-hidden p-5 sm:p-6 ${ratio} ${
          dark ? "bg-[#2a2b2f] text-ink-soft" : "bg-stone text-grey"
        }`}
      >
        <div aria-hidden className={`halftone absolute inset-0 opacity-60 ${dark ? "text-paper" : "text-ink"}`} />
        <div className="relative max-w-[28ch]">
          <p className={`label mb-2 ${dark ? "text-paper" : "text-ink"}`}>Photo to come</p>
          <p className="text-sm leading-snug">{shot.brief}</p>
        </div>
      </div>
    </figure>
  );
}

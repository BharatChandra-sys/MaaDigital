import Link from "next/link";
import { directionsUrl, formatPhone, site, telLink, whatsappLink } from "@/lib/site";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 px-5 text-[0.95rem] font-semibold transition-colors duration-200";

export const btn = {
  primary: `${base} bg-vermilion text-paper hover:bg-vermilion-deep`,
  dark: `${base} bg-ink text-paper hover:bg-black`,
  ghost: `${base} border border-ink/80 text-ink hover:bg-ink hover:text-paper`,
  ghostOnInk: `${base} border border-paper/60 text-paper hover:bg-paper hover:text-ink`,
  primaryOnInk: `${base} bg-paper text-ink hover:bg-stone`,
};

function WhatsAppIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-[1.1em]" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.77 4.89-1.28A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-2.9.76.78-2.83-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.55.12-.17.25-.64.8-.78.96-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.11-.23-.17-.47-.29Z" />
    </svg>
  );
}

type Props = {
  whatsappMessage?: string;
  onInk?: boolean;
  /** Include the secondary "see our work" link (hero only). */
  showWork?: boolean;
};

/**
 * Renders only the contact routes that actually exist in `site.ts`.
 * Before the client supplies phone/WhatsApp, the primary action falls back to
 * directions so no CTA is ever a dead link.
 */
export function ContactActions({ whatsappMessage = "Hi MAA Digital, I'd like a quote.", onInk, showWork }: Props) {
  const wa = whatsappLink(whatsappMessage);
  return (
    <div className="flex flex-wrap gap-3">
      {wa ? (
        <a href={wa} className={btn.primary} target="_blank" rel="noopener">
          <WhatsAppIcon /> Get a quote on WhatsApp
        </a>
      ) : (
        <a href={directionsUrl} className={btn.primary} target="_blank" rel="noopener">
          Get directions to the shop
        </a>
      )}
      {telLink && site.phone && (
        <a href={telLink} className={onInk ? btn.ghostOnInk : btn.ghost}>
          Call {formatPhone(site.phone)}
        </a>
      )}
      {showWork && (
        <Link href="/work" className={onInk ? btn.ghostOnInk : btn.ghost}>
          See our work
        </Link>
      )}
    </div>
  );
}

export function WhatsAppFab() {
  const wa = whatsappLink("Hi MAA Digital, I'd like a quote.");
  if (!wa) return null;
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener"
      aria-label="Chat with MAA Digital on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#1f7a4a] text-paper shadow-lg shadow-ink/20 transition-transform hover:scale-105 md:hidden"
    >
      <span className="text-2xl">
        <WhatsAppIcon />
      </span>
    </a>
  );
}

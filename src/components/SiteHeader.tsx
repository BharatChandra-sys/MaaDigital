import Link from "next/link";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { btn } from "./ContactActions";
import { whatsappLink } from "@/lib/site";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const wa = whatsappLink("Hi MAA Digital, I'd like a quote.");
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <a
        href="#main"
        className="label sr-only bg-ink px-4 py-3 text-paper focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.95rem] font-medium text-ink/80 transition-colors hover:text-vermilion"
            >
              {item.label}
            </Link>
          ))}
          {wa ? (
            <a href={wa} target="_blank" rel="noopener" className={`${btn.dark} min-h-10 px-5 text-sm`}>
              WhatsApp us
            </a>
          ) : (
            <Link href="/contact" className={`${btn.dark} min-h-10 px-5 text-sm`}>
              Visit the shop
            </Link>
          )}
        </nav>
        <MobileNav items={nav} />
      </div>
    </header>
  );
}

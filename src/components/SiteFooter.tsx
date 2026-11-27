import Link from "next/link";
import { groups } from "@/lib/services";
import { directionsUrl, formatPhone, mailLink, site, telLink } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-site grid gap-8 py-10 md:grid-cols-12 md:py-14">
        <div className="md:col-span-5">
          <Logo tone="paper" />
          <p className="mt-3 max-w-sm text-ink-soft">
            Digital printing, signage and precision cutting from our shop opposite Ashoka One Mall, Balanagar, Hyderabad.
          </p>
        </div>

        <nav aria-label="Services" className="md:col-span-3">
          <h2 className="label mb-3 text-ink-soft">Services</h2>
          <ul className="space-y-1">
            {groups.map((g) => (
              <li key={g.slug}>
                <Link href={`/services/${g.slug}`} className="inline-block py-1.5 underline decoration-transparent underline-offset-4 transition-colors hover:decoration-paper">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="label mb-3 text-ink-soft">Visit</h2>
          <address className="not-italic leading-relaxed">
            {site.name}
            <br />
            {site.address.street}
            <br />
            {site.address.locality}, {site.address.city}
            {site.address.postalCode ? ` ${site.address.postalCode}` : ""}
            <br />
            {site.address.region}, India
          </address>
          <ul className="mt-3 space-y-1">
            {telLink && site.phone && (
              <li>
                <a href={telLink} className="inline-block py-1.5 underline decoration-paper/30 underline-offset-4 hover:decoration-paper">
                  {formatPhone(site.phone)}
                </a>
              </li>
            )}
            {mailLink && (
              <li>
                <a href={mailLink} className="inline-block py-1.5 underline decoration-paper/30 underline-offset-4 hover:decoration-paper">
                  {site.email}
                </a>
              </li>
            )}
            <li>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener"
                className="inline-block py-1.5 underline decoration-paper/30 underline-offset-4 hover:decoration-paper"
              >
                Get directions ↗
              </a>
            </li>
          </ul>
          {site.hours && (
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm text-ink-soft">
              {site.hours.map((h) => (
                <div key={h.label} className="contents">
                  <dt>{h.label}</dt>
                  <dd>
                    {h.opens}–{h.closes}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-ink-soft sm:flex-row sm:justify-between">
          <p>© {site.name}</p>
          <p>Balanagar · Kukatpally Y-Junction · Hyderabad</p>
        </div>
      </div>
    </footer>
  );
}

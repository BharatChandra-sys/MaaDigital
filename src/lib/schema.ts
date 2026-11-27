import { groups, type ServiceGroup } from "./services";
import { site, siteUrl } from "./site";

const businessId = `${siteUrl}/#business`;

/**
 * LocalBusiness JSON-LD. schema.org has no print-shop/sign-shop subtype, so we
 * use LocalBusiness + a service catalogue. Only confirmed fields are emitted;
 * nulls in site.ts are omitted. No ratings/reviews until genuine ones exist.
 */
export function localBusinessSchema() {
  const days: Record<string, string> = {
    Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday",
  };

  return clean({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: site.name,
    url: siteUrl,
    description:
      "Digital printing and signage business in Balanagar, Hyderabad offering solvent, eco-solvent and UV printing, LED signages, laser and router cutting, and foam and flute board printing.",
    telephone: site.phone ?? undefined,
    email: site.email ?? undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: `${site.address.locality}, ${site.address.city}`,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode ?? undefined,
      addressCountry: site.address.country,
    },
    geo: site.geo ? { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } : undefined,
    hasMap: site.mapsUrl ?? undefined,
    openingHoursSpecification: site.hours?.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => days[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: { "@type": "City", name: "Hyderabad" },
    sameAs: [site.social.instagram, site.social.facebook].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Printing and signage services",
      itemListElement: groups.map((g) => ({
        "@type": "Offer",
        itemOffered: { "@id": `${siteUrl}/services/${g.slug}#service` },
      })),
    },
  });
}

export function serviceSchema(g: ServiceGroup) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/services/${g.slug}#service`,
    name: g.title,
    serviceType: g.includes.join(", "),
    description: g.metaDescription,
    url: `${siteUrl}/services/${g.slug}`,
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: "Hyderabad" },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path}`,
    })),
  };
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Recursively drop undefined values and empty arrays. */
function clean<T>(value: T): T {
  if (Array.isArray(value)) return value.map(clean) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (v === undefined) continue;
      if (Array.isArray(v) && v.length === 0) continue;
      out[k] = clean(v);
    }
    return out as T;
  }
  return value;
}

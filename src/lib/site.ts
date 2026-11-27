/**
 * Single source of truth for business facts (NAP + contact).
 *
 * RULE: never fill a value here unless the client has confirmed it.
 * `null` values are hidden across the site (CTAs fall back to directions).
 * See /CLIENT-INPUT.md for the full list of pending items.
 */

export const site = {
  name: "MAA Digital Print & Sign",
  shortName: "MAA Digital",
  legalName: null as string | null, // [CLIENT]

  address: {
    // Supplied by client. PIN code + locality still to confirm (Balanagar vs Kukatpally Y-Junction).
    street: "5-7-68/NR, Pillar No. 835, Opposite Ashoka One Mall",
    locality: "Balanagar",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: null as string | null, // [CLIENT] e.g. confirm before launch
    country: "IN",
  },

  landmark: "Opposite Ashoka One Mall, Kukatpally Y-Junction",

  /** Verified coordinates only. Leave null until the Google Maps pin is confirmed. */
  geo: null as { lat: number; lng: number } | null, // [CLIENT]

  /** E.164 format, e.g. "+919XXXXXXXXX". */
  phone: null as string | null, // [CLIENT]
  /** WhatsApp number in E.164 without "+", e.g. "919XXXXXXXXX". */
  whatsapp: null as string | null, // [CLIENT]
  email: null as string | null, // [CLIENT]

  /** Schema.org-style hours, e.g. [{ days: ["Mo","Tu"], opens: "09:30", closes: "20:00" }] */
  hours: null as { days: string[]; label: string; opens: string; closes: string }[] | null, // [CLIENT]

  /** Exact Google Maps share link of the business pin, once the GBP exists. */
  mapsUrl: null as string | null, // [CLIENT]

  social: {
    instagram: null as string | null,
    facebook: null as string | null,
  },
} as const;

/** Canonical production origin (apex, HTTPS). Override with NEXT_PUBLIC_SITE_URL only if the domain changes. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://maadigitalprintsigns.com").replace(/\/$/, "");

/**
 * Public and indexable by default.
 * Set NEXT_PUBLIC_ALLOW_INDEXING=false (e.g. on a staging copy) to hide the site from search engines.
 */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

export const fullAddress = [
  site.address.street,
  site.address.locality,
  site.address.city,
  site.address.region,
  site.address.postalCode,
]
  .filter(Boolean)
  .join(", ");

/** Directions link — uses the confirmed pin if present, otherwise an address search. */
export const directionsUrl =
  site.mapsUrl ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${site.name}, ${site.landmark}, ${site.address.city}`,
  )}`;

export function whatsappLink(message: string): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const telLink = site.phone ? `tel:${site.phone}` : null;
export const mailLink = site.email ? `mailto:${site.email}` : null;

export function formatPhone(e164: string): string {
  // +91 98765 43210
  const d = e164.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  return e164;
}

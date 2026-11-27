import type { Metadata } from "next";
import { ContactActions } from "@/components/ContactActions";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { directionsUrl, formatPhone, mailLink, site, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact & Directions, Balanagar, Hyderabad",
  description:
    "Visit MAA Digital Print & Sign at 5-7-68/NR, Pillar No. 835, opposite Ashoka One Mall, Balanagar, Hyderabad. Get directions or send your printing enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  const wa = whatsappLink("Hi MAA Digital, I'd like a quote.");
  const noDirectContact = !site.phone && !wa && !site.email;

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />

      <section className="container-site grid gap-8 pt-6 pb-12 md:grid-cols-12 md:pt-10 md:pb-16">
        <div className="md:col-span-7">
          <p className="label mb-3 text-vermilion">Contact</p>
          <h1 className="display max-w-[18ch]">Come and see us.</h1>
          <p className="mt-4 max-w-[48ch] leading-relaxed text-grey md:text-lg">
            Opposite Ashoka One Mall at Kukatpally Y-Junction. Bring your artwork, a sample, or just
            the idea.
          </p>
          <div className="mt-6">
            <ContactActions />
          </div>
          {noDirectContact && (
            <p className="mt-6 max-w-[48ch] border-l-2 border-vermilion pl-4 text-sm text-grey">
              Phone and WhatsApp details will be added here shortly. Until then, please visit the shop in person.
            </p>
          )}
        </div>

        <div className="md:col-span-5">
          <dl className="divide-y divide-rule border-y border-rule">
            <div className="py-6">
              <dt className="label mb-2 text-grey">Address</dt>
              <dd>
                <address className="text-lg leading-relaxed not-italic">
                  {site.name}
                  <br />
                  {site.address.street}
                  <br />
                  {site.address.locality}, {site.address.city}
                  {site.address.postalCode ? ` ${site.address.postalCode}` : ""}
                  <br />
                  {site.address.region}, India
                </address>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener"
                  className="mt-3 inline-block font-semibold underline decoration-vermilion decoration-2 underline-offset-[6px]"
                >
                  Open in Google Maps ↗
                </a>
              </dd>
            </div>
            <div className="py-6">
              <dt className="label mb-2 text-grey">Landmark</dt>
              <dd className="text-lg">Pillar No. 835, opposite Ashoka One Mall</dd>
            </div>
            {telLink && site.phone && (
              <div className="py-6">
                <dt className="label mb-2 text-grey">Phone</dt>
                <dd>
                  <a href={telLink} className="text-lg font-semibold hover:text-vermilion">
                    {formatPhone(site.phone)}
                  </a>
                </dd>
              </div>
            )}
            {wa && (
              <div className="py-6">
                <dt className="label mb-2 text-grey">WhatsApp</dt>
                <dd>
                  <a href={wa} target="_blank" rel="noopener" className="text-lg font-semibold hover:text-vermilion">
                    Message us on WhatsApp ↗
                  </a>
                </dd>
              </div>
            )}
            {mailLink && (
              <div className="py-6">
                <dt className="label mb-2 text-grey">Email</dt>
                <dd>
                  <a href={mailLink} className="text-lg font-semibold hover:text-vermilion">
                    {site.email}
                  </a>
                </dd>
              </div>
            )}
            {site.hours && (
              <div className="py-6">
                <dt className="label mb-2 text-grey">Opening hours</dt>
                <dd>
                  <ul className="space-y-1">
                    {site.hours.map((h) => (
                      <li key={h.label} className="flex justify-between gap-6">
                        <span>{h.label}</span>
                        <span>
                          {h.opens}–{h.closes}
                        </span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      <section aria-labelledby="send-h" className="bg-stone">
        <div className="container-site grid gap-8 py-10 md:grid-cols-12 md:py-14">
          <h2 id="send-h" className="h2-section md:col-span-5">
            What to send for a quick quote
          </h2>
          <ol className="grid gap-6 sm:grid-cols-2 md:col-span-7">
            {[
              ["Size", "Width × height, and quantity."],
              ["Where it goes", "Indoor or outdoor, and a photo of the location for signs."],
              ["Material", "If you have one in mind. If not, we will suggest one."],
              ["Artwork", "Print-ready PDF or high-resolution file, or your logo and text."],
            ].map(([t, d], i) => (
              <li key={t} className="border-t border-ink/20 pt-4">
                <p className="font-bold">
                  <span className="mr-2 text-vermilion-deep">{i + 1}.</span>
                  {t}
                </p>
                <p className="mt-1 text-ink/80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

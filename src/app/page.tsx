import type { Metadata } from "next";
import Link from "next/link";
import { ContactActions } from "@/components/ContactActions";
import { VisitBand } from "@/components/VisitBand";
import { Faq } from "@/components/Faq";
import { Figure } from "@/components/Figure";
import { JsonLd } from "@/components/JsonLd";
import { featuredWork, heroShot, homeFaq, process, reasons } from "@/lib/home";
import { faqSchema } from "@/lib/schema";
import { groupBySlug, services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaq)} />

      {/* ── Hero ───────────────────────────────────────── */}
      <section className="container-site grid gap-10 pt-6 pb-10 md:grid-cols-12 md:gap-8 md:pt-10 md:pb-14">
        <div className="flex flex-col justify-center md:col-span-7">
          <p className="label mb-4 flex items-center gap-3 text-grey">
            <span aria-hidden className="inline-block h-px w-8 bg-vermilion" />
            Balanagar · Kukatpally Y-Junction · Hyderabad
          </p>
          <h1 className="display max-w-[18ch]">
            Printing &amp; signage, made in Balanagar<span className="text-vermilion">.</span>
          </h1>
          <p className="mt-4 max-w-[46ch] leading-relaxed text-grey md:text-lg">
            Flex and UV printing, LED sign boards and precision laser and router cutting, from our shop opposite Ashoka
            One Mall.
          </p>
          <div className="mt-6">
            <ContactActions showWork />
          </div>
        </div>
        <div className="md:col-span-5">
          <Figure shot={heroShot} ratio="aspect-[4/3]" sizes="(min-width: 768px) 40vw, 100vw" priority />
        </div>
      </section>

      {/* ── Service ticker (static, readable text) ──────── */}
      <div className="border-y border-rule">
        <ul className="container-site flex flex-wrap gap-x-6 gap-y-2 py-5" aria-label="Services at a glance">
          {services.map((s, i) => (
            <li key={s.name} className="label flex items-center gap-6 text-ink/80">
              {s.name}
              {i < services.length - 1 && <span aria-hidden className="text-vermilion">/</span>}
            </li>
          ))}
        </ul>
      </div>

      {/* ── Intro ──────────────────────────────────────── */}
      <section className="container-site grid gap-3 py-10 md:grid-cols-12 md:py-14">
        <p className="label text-vermilion md:col-span-3">About the shop</p>
        <div className="md:col-span-9">
          <p className="font-display text-lg leading-snug font-semibold tracking-tight md:text-2xl">
            {site.name} is a printing and signage shop at Kukatpally Y-Junction. We produce banners, boards, signs and cut
            parts for shops, offices, events and campaigns across Hyderabad.
          </p>
        </div>
      </section>

      {/* ── Services index ─────────────────────────────── */}
      <section id="services" aria-labelledby="services-h" className="scroll-mt-20 bg-stone py-12 md:py-16">
        <div className="container-site">
          <div className="mb-8 grid gap-4 md:mb-10 md:grid-cols-12">
            <h2 id="services-h" className="h2-section md:col-span-7">
              Eight services.
              <br />
              One counter.
            </h2>
            <p className="self-end text-ink/80 md:col-span-5 md:text-lg">
              From a single foam board to a full illuminated shopfront. Choose a service to see what it is best for and
              how to order.
            </p>
          </div>

          <ol className="border-t border-ink/15">
            {services.map((s, i) => {
              const g = groupBySlug(s.group)!;
              return (
                <li key={s.name} className="border-b border-ink/15">
                  <Link
                    href={`/services/${g.slug}`}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-4 transition-colors hover:bg-paper/60 md:grid-cols-[4rem_minmax(0,5fr)_minmax(0,5fr)_auto] md:px-4 md:py-5"
                  >
                    <span className="label text-ink/80 transition-colors group-hover:text-vermilion-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-lg font-bold tracking-tight md:text-2xl">{s.name}</span>
                    <span className="col-start-2 mt-1 text-ink/80 md:col-start-3 md:mt-0">{s.line}</span>
                    <span
                      aria-hidden
                      className="col-start-3 row-start-1 text-xl transition-transform duration-300 ease-out-soft group-hover:translate-x-1 group-hover:text-vermilion-deep md:col-start-4"
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── Featured work ──────────────────────────────── */}
      <section aria-labelledby="work-h" className="container-site py-12 md:py-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-h" className="h2-section">
            Recent work
          </h2>
          <Link href="/work" className="font-semibold underline decoration-vermilion decoration-2 underline-offset-[6px]">
            View all work →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          <Figure shot={featuredWork[0]} ratio="aspect-[4/3] md:aspect-auto md:h-full" className="col-span-2 md:row-span-2" sizes="(min-width: 768px) 66vw, 100vw" />
          <Figure shot={featuredWork[1]} ratio="aspect-square md:aspect-[4/3]" sizes="(min-width: 768px) 33vw, 50vw" />
          <Figure shot={featuredWork[2]} ratio="aspect-square md:aspect-[4/3]" sizes="(min-width: 768px) 33vw, 50vw" />
          <Figure shot={featuredWork[3]} ratio="aspect-square md:aspect-[4/3]" sizes="(min-width: 768px) 33vw, 50vw" />
          <Figure shot={featuredWork[4]} ratio="aspect-square md:aspect-[8/3]" className="md:col-span-2" sizes="(min-width: 768px) 66vw, 50vw" />
        </div>
      </section>

      {/* ── Why + process ──────────────────────────────── */}
      <section aria-labelledby="why-h" className="border-t border-rule">
        <div className="container-site grid gap-8 py-12 md:grid-cols-12 md:py-16">
          <div className="md:col-span-5">
            <h2 id="why-h" className="h2-section">
              Why customers come to MAA Digital
            </h2>
          </div>
          <div className="space-y-6 md:col-span-7">
            {reasons.map((r) => (
              <div key={r.title} className="grid gap-2 border-l-2 border-vermilion pl-6">
                <h3 className="text-xl font-bold">{r.title}</h3>
                <p className="leading-relaxed text-grey">{r.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="container-site pb-12 md:pb-16">
          <h3 className="label mb-4 text-grey">How an order works</h3>
          <ol className="grid gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="bg-paper p-5">
                <span className="font-display text-2xl font-extrabold text-vermilion">{i + 1}</span>
                <p className="mt-3 text-base font-bold">{p.title}</p>
                <p className="mt-2 text-grey">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────── */}
      <section aria-labelledby="faq-h" className="container-site grid gap-10 pb-20 md:grid-cols-12 md:pb-28">
        <h2 id="faq-h" className="h2-section md:col-span-4">
          Questions
        </h2>
        <div className="md:col-span-8">
          <Faq items={homeFaq} />
        </div>
      </section>

      <VisitBand />
    </>
  );
}

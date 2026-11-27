import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactActions } from "@/components/ContactActions";
import { Faq } from "@/components/Faq";
import { Figure } from "@/components/Figure";
import { JsonLd } from "@/components/JsonLd";
import { VisitBand } from "@/components/VisitBand";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { groupBySlug, groups } from "@/lib/services";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return groups.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = groupBySlug(slug);
  if (!g) return {};
  return pageMeta({ title: g.metaTitle, description: g.metaDescription, path: `/services/${g.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const g = groupBySlug(slug);
  if (!g) notFound();

  const path = `/services/${g.slug}`;
  const related = g.related.map((r) => groupBySlug(r)!);
  const [lead, ...rest] = g.shots;

  return (
    <>
      <JsonLd data={serviceSchema(g)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/#services" },
          { name: g.title, path },
        ])}
      />
      <JsonLd data={faqSchema(g.faq)} />

      {/* ── Header ─────────────────────────────────── */}
      <section className="container-site pt-6 pb-10 md:pt-8 md:pb-14">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="label flex flex-wrap items-center gap-2 text-grey">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/#services" className="hover:text-ink">
                Services
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">
              {g.title}
            </li>
          </ol>
        </nav>

        <div className="grid gap-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="label mb-3 text-vermilion">
              {g.index} / {g.includes.join(" · ")}
            </p>
            <h1 className="display max-w-[20ch]">{g.h1}</h1>
            <p className="mt-4 max-w-[50ch] leading-relaxed text-grey md:text-lg">{g.lede}</p>
            <div className="mt-6">
              <ContactActions whatsappMessage={g.whatsappMessage} />
            </div>
          </div>
          <div className="md:col-span-5">
            <Figure shot={lead} ratio="aspect-[4/3]" sizes="(min-width: 768px) 40vw, 100vw" priority />
          </div>
        </div>
      </section>

      {/* ── Body ───────────────────────────────────── */}
      <section className="border-t border-rule">
        <div className="container-site grid gap-8 py-10 md:grid-cols-12 md:py-14">
          <div className="space-y-4 leading-relaxed md:col-span-7 md:text-lg">
            {g.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <aside className="md:col-span-4 md:col-start-9">
            <h2 className="label mb-3 text-grey">Common uses</h2>
            <ul className="divide-y divide-rule border-y border-rule">
              {g.uses.map((u) => (
                <li key={u} className="flex items-center gap-3 py-3">
                  <span aria-hidden className="size-1.5 shrink-0 bg-vermilion" />
                  {u}
                </li>
              ))}
            </ul>
            <h2 className="label mt-8 mb-3 text-grey">Typical materials</h2>
            <ul className="flex flex-wrap gap-2">
              {g.materials.map((m) => (
                <li key={m} className="border border-ink/20 px-3 py-1.5 text-sm">
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-grey">Ask us to confirm a material for your job.</p>
          </aside>
        </div>
      </section>

      {/* ── Gallery ────────────────────────────────── */}
      {rest.length > 0 && (
        <section aria-labelledby="gallery-h" className="bg-stone py-10 md:py-14">
          <div className="container-site">
            <h2 id="gallery-h" className="h2-section mb-6">
              Recent work
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 md:gap-5">
              {rest.map((s) => (
                <Figure key={s.alt} shot={s} ratio="aspect-[4/3]" tone="ink" sizes="(min-width: 640px) 50vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ + related ──────────────────────────── */}
      <section className="container-site grid gap-8 py-10 md:grid-cols-12 md:py-14">
        <div className="md:col-span-8">
          <h2 className="h2-section mb-5">Common questions</h2>
          <Faq items={g.faq} />
        </div>
        <aside className="md:col-span-3 md:col-start-10">
          <h2 className="label mb-3 text-grey">Related services</h2>
          <ul className="space-y-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/services/${r.slug}`}
                  className="group flex items-baseline justify-between gap-4 border-b border-rule pb-3 font-display text-lg font-bold"
                >
                  {r.title}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1 group-hover:text-vermilion">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <VisitBand whatsappMessage={g.whatsappMessage} />
    </>
  );
}

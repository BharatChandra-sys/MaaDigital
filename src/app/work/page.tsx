import type { Metadata } from "next";
import Link from "next/link";
import { Figure } from "@/components/Figure";
import { JsonLd } from "@/components/JsonLd";
import { VisitBand } from "@/components/VisitBand";
import { breadcrumbSchema } from "@/lib/schema";
import { groups } from "@/lib/services";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Our Work: Signs, Banners & Printing Projects",
  description:
    "Printing and signage projects by MAA Digital Print & Sign, Balanagar, Hyderabad: LED sign boards, flex banners, UV printing, laser cutting and foam boards.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />

      <section className="container-site pt-6 pb-8 md:pt-10 md:pb-10">
        <p className="label mb-3 text-vermilion">Portfolio</p>
        <h1 className="display max-w-[20ch]">Work from the shop floor.</h1>
        <p className="mt-4 max-w-[54ch] leading-relaxed text-grey md:text-lg">
          Real jobs, printed, cut and fabricated by MAA Digital. Each project lists the service and material used.
        </p>

        <nav aria-label="Jump to service" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <li key={g.slug}>
                <a
                  href={`#${g.slug}`}
                  className="inline-flex min-h-10 items-center border border-ink/25 px-4 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {groups.map((g, i) => (
        <section
          key={g.slug}
          id={g.slug}
          aria-labelledby={`${g.slug}-h`}
          className={`scroll-mt-20 py-10 md:py-12 ${i % 2 === 0 ? "bg-stone" : ""}`}
        >
          <div className="container-site">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
              <h2 id={`${g.slug}-h`} className="font-display text-xl font-bold tracking-tight md:text-2xl">
                <span className="label mr-4 align-middle text-vermilion-deep">{g.index}</span>
                {g.title}
              </h2>
              <Link
                href={`/services/${g.slug}`}
                className="font-semibold underline decoration-vermilion decoration-2 underline-offset-[6px]"
              >
                About this service →
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
              {g.shots.map((s) => (
                <Figure
                  key={s.alt}
                  shot={s}
                  ratio="aspect-[4/3]"
                  tone={i % 2 === 0 ? "ink" : "stone"}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      <VisitBand />
    </>
  );
}

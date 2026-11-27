import Link from "next/link";

/**
 * TEMPORARY typographic wordmark.
 * Replace with the client's real logo file (do not recolour or distort it):
 *   1. put the file at /public/brand/logo.svg (or .png)
 *   2. swap the <span> block below for <Image src="/brand/logo.svg" ... priority />
 */
export function Logo({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  return (
    <Link
      href="/"
      aria-label="MAA Digital Print & Sign — home"
      className={`group inline-flex min-h-11 items-center gap-2 leading-none ${tone === "paper" ? "text-paper" : "text-ink"}`}
    >
      <span className="font-display text-[1.35rem] font-extrabold tracking-[-0.04em]">
        MAA<span className="text-vermilion">.</span>
      </span>
      <span className="label hidden text-[0.65rem] sm:inline">Digital Print &amp; Sign</span>
    </Link>
  );
}

import type { Metadata } from "next";

/** Per-page metadata with canonical + full Open Graph (page-level openGraph replaces the parent's, so images are re-declared). */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | MAA Digital`, description, url: path, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: `${title} | MAA Digital`, description, images: ["/opengraph-image"] },
  };
}

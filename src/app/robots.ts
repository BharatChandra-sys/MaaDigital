import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/lib/site";

/** Blocks all crawling until NEXT_PUBLIC_ALLOW_INDEXING=true is set at launch. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: allowIndexing ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

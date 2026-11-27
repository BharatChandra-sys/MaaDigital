import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/lib/site";

/** Allows crawling unless NEXT_PUBLIC_ALLOW_INDEXING=false. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: allowIndexing ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

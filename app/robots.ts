import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/content";

/** /robots.txt: alles crawlbar außer dem Verwaltungsbereich. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}

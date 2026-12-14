import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Only the landing and privacy pages are public; everything else needs a sign-in.
 *  /sign-in stays crawlable so Google can read its noindex tag. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/", "/privacy"], disallow: ["/api/", "/m/", "/admin", "/teacher", "/practice", "/assignments", "/me"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

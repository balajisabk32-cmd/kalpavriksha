import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Only the landing and privacy pages are public; everything else needs a sign-in. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/", "/privacy"], disallow: ["/api/", "/m/", "/admin", "/teacher", "/practice", "/assignments", "/me", "/sign-in"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

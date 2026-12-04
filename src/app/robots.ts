import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/cart", "/checkout", "/order-confirmation", "/login", "/wishlist"] },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}

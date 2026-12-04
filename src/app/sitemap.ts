import type { MetadataRoute } from "next";
import { CATALOG } from "@/lib/products";
import { SITE_ORIGIN } from "@/lib/brand";

// Public pages only. Cart, checkout, order confirmation, login and wishlist are kept
// out of search results (guide 16).
const PAGES = ["/", "/shop", "/about", "/contact", "/faqs", "/shipping-policy", "/returns", "/privacy-policy", "/terms", "/career"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({ url: `${SITE_ORIGIN}${path}` })),
    ...CATALOG.map((p) => ({ url: `${SITE_ORIGIN}/products/${p.slug}` })),
  ];
}

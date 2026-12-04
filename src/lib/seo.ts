import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/brand";

const DEFAULT_IMAGE = { url: "/images/logo.png", alt: BRAND_NAME };

type PageMeta = {
  title: string;
  description: string;
  /** Path of the page, for example "/about". Used for the canonical URL. */
  path: string;
  image?: { url: string; alt: string };
  /** Cart, checkout, order confirmation and login stay out of search results (guide 16). */
  noindex?: boolean;
};

// Title, description, canonical URL and Open Graph / Twitter preview tags for a page.
// metadataBase in the root layout turns the relative paths into absolute URLs.
export function pageMetadata({ title, description, path, image = DEFAULT_IMAGE, noindex = false }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: BRAND_NAME, locale: "en_IN", type: "website", images: [image] },
    twitter: { card: "summary", title, description, images: [image.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

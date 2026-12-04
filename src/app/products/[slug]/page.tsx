import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import BenefitsTabs from "@/components/product/BenefitsTabs";
import KeyIngredientsSection from "@/components/product/KeyIngredientsSection";
import HowToUseSection from "@/components/product/HowToUseSection";
import ProductDetailsBlock from "@/components/product/ProductDetailsBlock";
import ReviewsSection from "@/components/product/ReviewsSection";
import YouMayAlsoLike from "@/components/product/YouMayAlsoLike";
import { type Product } from "@/components/shop/ProductCard";
import { getProductBySlug, getProducts } from "@/lib/data/products";
import { CATALOG, relatedProducts } from "@/lib/products";
import { BRAND_NAME, SITE_ORIGIN } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo";

// Product pages are pre-rendered for the catalogue slugs and refreshed every five
// minutes, so prices and stock from Supabase still come through. Unknown slugs are
// rejected during routing with a real 404 status; a notFound() inside a dynamic page
// streams behind the root loading.tsx and would answer 200.
export const revalidate = 300;
export const dynamicParams = false;
export function generateStaticParams() {
  return CATALOG.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();
  return pageMetadata({
    title: product.seoTitle,
    description: product.metaDescription,
    path: `/products/${product.slug}`,
    image: { url: product.img, alt: product.imageAlt },
  });
}

// Product structured data (guide 16). Price and availability are added only once the
// owner has set a price, and no rating is output until real reviews exist.
function productJsonLd(product: Product) {
  const url = `${SITE_ORIGIN}/products/${product.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [`${SITE_ORIGIN}${product.img}`],
    description: product.metaDescription,
    brand: { "@type": "Brand", name: BRAND_NAME },
    url,
    ...(product.priceNum > 0
      ? {
          offers: {
            "@type": "Offer",
            url,
            priceCurrency: "INR",
            price: product.priceNum,
            availability: product.status === "available" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          },
        }
      : {}),
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const products = await getProducts();
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();
  const d = product.details;
  // "<" is escaped so product text can never close the script tag.
  const jsonLd = JSON.stringify(productJsonLd(product)).replace(/</g, "\\u003c");
  return (
    <>
      <Header />
      <main className="w-full bg-background-base flex-1 pb-24 lg:pb-0">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <section className="max-w-[1360px] mx-auto w-full px-margin-mobile md:px-margin py-space-md lg:py-space-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <div className="lg:col-span-7"><ProductGallery image={product.img} alt={product.imageAlt} /></div>
            <div className="lg:col-span-5"><ProductInfo product={product} /></div>
          </div>
        </section>
        {d ? (
          <>
            <section aria-labelledby="overview-heading" className="max-w-[1360px] mx-auto w-full px-margin-mobile md:px-margin py-space-xl">
              <div className="max-w-3xl space-y-space-sm">
                <h2 id="overview-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading">Overview</h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{d.overview}</p>
              </div>
            </section>
            {d.benefits && d.benefits.length > 0 ? <BenefitsTabs benefits={d.benefits} /> : null}
            {d.keyIngredients && d.keyIngredients.length > 0 ? <KeyIngredientsSection groups={d.keyIngredients} /> : null}
            <HowToUseSection steps={d.howToUse} goodToKnow={d.goodToKnow} />
            <ProductDetailsBlock product={product} />
          </>
        ) : null}
        <ReviewsSection />
        <YouMayAlsoLike products={relatedProducts(product.slug, products)} />
      </main>
      <Footer />
    </>
  );
}

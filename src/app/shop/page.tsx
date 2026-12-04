import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ShopContent from "@/components/shop/ShopContent";
import { getProducts } from "@/lib/data/products";
import { PRODUCT_CATEGORIES, categorySlug } from "@/lib/categories";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

// Shop copy and SEO from guide 7.2. The guide's meta description ends with "Free
// shipping above ₹499. Cash on Delivery available."; that is left out until the owner
// confirms the shipping terms.
export const metadata = pageMetadata({
  title: "Shop Skin Care and Hair Care | Nutraciti",
  description: "Shop Nutraciti face serums, night cream, sunscreen, face mask, hair oil and hair treatment.",
  path: "/shop",
});

export default async function ShopPage({ searchParams }: { searchParams: { category?: string | string[]; q?: string | string[] } }) {
  const products = await getProducts();
  const requested = typeof searchParams.category === "string" ? searchParams.category : undefined;
  const initialArea = PRODUCT_CATEGORIES.find((c) => categorySlug(c) === requested);
  const initialQuery = typeof searchParams.q === "string" ? searchParams.q.slice(0, 100) : undefined;
  return (
    <>
      <Header />
      <main className="w-full bg-background-base flex-1">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin pt-space-md">
          <nav aria-label="Breadcrumb" className="font-body-sm text-[13px] text-text-muted flex items-center gap-1.5">
            <a href="/" className="hover:text-primary transition-colors">Home</a>
            <span aria-hidden="true" className="text-outline-variant">&rsaquo;</span>
            <span aria-current="page" className="text-text-heading">Shop</span>
          </nav>
          <div className="mt-space-md">
            <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading">All Products</h1>
            <div aria-hidden="true" className="w-16 h-[2px] bg-gold mt-space-xs"></div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">Skin care and hair care inspired by Ayurveda, made in India.</p>
          </div>
        </div>
        <ShopContent products={products} initialArea={initialArea} initialQuery={initialQuery} />
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ShopContent from "@/components/shop/ShopContent";
import { getProducts } from "@/lib/data/products";
import { PRODUCT_CATEGORIES, categorySlug } from "@/lib/categories";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All Products | Nutraciti International",
  description: "Shop Nutraciti ayurvedic skincare, hair care and wellness. Serums, sunscreen, night cream, body wash and more.",
};

export default async function ShopPage({ searchParams }: { searchParams: { category?: string | string[] } }) {
  const products = await getProducts();
  const requested = typeof searchParams.category === "string" ? searchParams.category : undefined;
  const initialCategory = PRODUCT_CATEGORIES.find((c) => categorySlug(c) === requested);
  return (
    <>
      <Header />
      <main className="w-full bg-background-base flex-1">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin pt-space-md">
          <nav aria-label="Breadcrumb" className="font-body-sm text-[13px] text-text-muted flex items-center gap-1.5">
            <a href="/" className="hover:text-primary transition-colors">Home</a>
            <span className="text-outline-variant">&rsaquo;</span>
            <a href="/shop" className="hover:text-primary transition-colors">Shop</a>
            <span className="text-outline-variant">&rsaquo;</span>
            <span className="text-text-heading">All Products</span>
          </nav>
          <div className="mt-space-md">
            <span className="font-label-caps text-label-caps uppercase text-primary-container tracking-widest">Shop All</span>
            <h1 className="font-headline-lg text-headline-lg text-text-heading mt-1">All Products</h1>
            <div className="w-16 h-[2px] bg-gold mt-space-xs"></div>
            <p className="font-body-md text-body-md text-text-muted mt-space-xs">{products.length} Products</p>
          </div>
        </div>
        <ShopContent products={products} categories={PRODUCT_CATEGORIES} initialCategory={initialCategory} />
      </main>
      <Footer />
    </>
  );
}

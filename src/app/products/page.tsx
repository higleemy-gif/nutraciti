import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ProductGrid from "@/components/products/ProductGrid";
import { FEATURED_PRODUCTS, QORZEL, ZEHERA } from "@/lib/products";

export const metadata: Metadata = {
  title: "Our Products | Nutraciti International",
  description: "QORZÉL™ skincare and ZÉHÉRA™ hair care by Nutraciti International. Blended with essential oils, paraben free and silicone free.",
};

// Brand copy is taken from the client's About-page content. Replace with Annexure 1 when it arrives.
const BRANDS = [
  { brand: QORZEL, label: "Skincare", body: "Specialised formulations designed to address key skin concerns, including hydration, skin barrier support, visible signs of ageing, dullness, uneven skin tone and dark spots." },
  { brand: ZEHERA, label: "Hair Care", body: "The harmony of Ayurvedic hair-care traditions and contemporary cosmetic science. Enriched with botanicals such as Bhringraj, Amla, Neeli, Ashwagandha and Rosemary, alongside advanced ingredients like AnaGain, Caffeine, Niacinamide and Zinc PCA." },
];

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="w-full bg-background-base flex-1">
        <section className="w-full bg-surface-card border-b border-border-subtle">
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
            <nav aria-label="Breadcrumb" className="font-body-sm text-[13px] text-text-muted flex items-center gap-1.5">
              <a href="/" className="hover:text-primary transition-colors">Home</a>
              <span className="text-outline-variant">&rsaquo;</span>
              <span className="text-text-heading">Products</span>
            </nav>
            <div className="max-w-3xl mt-space-md">
              <div className="inline-flex items-center gap-2"><span className="w-6 h-[1.5px] bg-primary-container"></span><span className="font-label-caps text-label-caps uppercase text-primary-container tracking-widest">Our Brands</span></div>
              <h1 className="font-display-hero text-[40px] md:text-[56px] leading-[1.08] text-text-heading tracking-tight mt-space-sm">Our Products</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-space-md">We bring together the goodness of nature, traditional botanical wisdom and modern formulation science to develop products that complement everyday personal-care routines.</p>
            </div>
          </div>
        </section>
        {BRANDS.map((b) => (
          <section key={b.brand} className="w-full border-b border-border-subtle">
            <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
              <div className="max-w-3xl mb-space-lg">
                <span className="font-label-caps text-label-caps uppercase text-primary-container tracking-widest">{b.label}</span>
                <h2 className="font-headline-lg text-headline-lg text-text-heading mt-1">{b.brand}</h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-space-sm">{b.body}</p>
              </div>
              <ProductGrid products={FEATURED_PRODUCTS.filter((p) => p.brand === b.brand)} />
            </div>
          </section>
        ))}
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-lg text-center">
          <a href="/shop" className="inline-flex items-center gap-2 font-button-text text-button-text uppercase tracking-widest text-primary hover:text-primary-container transition-colors">Shop All Products <span className="material-symbols-outlined text-[18px]">arrow_forward</span></a>
        </div>
      </main>
      <Footer />
    </>
  );
}

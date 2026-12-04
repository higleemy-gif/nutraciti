import ProductCard, { type Product } from "@/components/shop/ProductCard";

// Always different products from the catalogue, never the product being viewed.
export default function YouMayAlsoLike({ products, heading = "You may also like" }: { products: Product[]; heading?: string }) {
  if (products.length === 0) return null;
  return (
    <section aria-labelledby="also-like-heading" className="w-full bg-surface-container-low py-space-xl">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-lg">
          <h2 id="also-like-heading" className="font-headline-lg text-headline-lg text-text-heading">{heading}</h2>
          <a href="/shop" className="font-button-text text-button-text text-primary hover:text-text-heading flex items-center gap-1 uppercase tracking-wider">
            Shop all products <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter">
          {products.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      </div>
    </section>
  );
}

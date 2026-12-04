import ProductCard, { type Product } from "@/components/shop/ProductCard";

// "Featured Products" replaces "Our Bestsellers" (guide 6.4): nothing can be called a
// bestseller before launch. Cards come from the live catalogue and show no ratings,
// badges or discounts, because there are no reviews or confirmed prices yet.
export default function FeaturedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section aria-labelledby="featured-heading" className="w-full py-space-xl bg-surface-card border-t border-border-subtle">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-lg">
          <h2 id="featured-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading">Featured Products</h2>
          <a href="/shop" className="inline-flex items-center gap-1 font-button-text text-button-text uppercase tracking-wider text-primary hover:text-primary-container transition-colors">View all products <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_forward</span></a>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter">
          {products.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      </div>
    </section>
  );
}

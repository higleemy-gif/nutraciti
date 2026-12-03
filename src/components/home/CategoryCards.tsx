import { FEATURED_PRODUCTS } from "@/lib/products";
import { isPriceTbd, PRICE_TBD } from "@/lib/badges";

export default function CategoryCards() {
  return (
    <section className="w-full py-space-xl bg-background-base">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <div className="text-center max-w-2xl mx-auto mb-space-lg">
          <span className="font-label-caps text-label-caps uppercase text-primary-container tracking-widest">Featured Products</span>
          <h2 className="font-headline-lg text-headline-lg text-text-heading mt-1">Find What Your Skin &amp; Hair Need</h2>
          <div className="w-12 h-[2px] bg-primary-container mx-auto mt-space-xs"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {FEATURED_PRODUCTS.map((p) => {
            const href = `/products/${p.slug}`;
            return (
              <div key={p.id} className="group relative rounded-lg bg-surface-card border border-border-subtle p-space-md flex flex-col justify-between transition-all duration-300 hover:shadow-[0_8px_30px_rgba(126,83,30,0.1)] hover:-translate-y-1">
                <div className="space-y-space-sm">
                  <a href={href} aria-label={p.name} className="block aspect-square w-full rounded overflow-hidden relative bg-surface-container-high"><img alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={p.img} /><span className="absolute top-3 left-3 bg-surface-card/90 backdrop-blur-sm px-2.5 py-1 rounded font-mono-clinical text-[11px] text-primary uppercase">{p.tag}</span></a>
                  <a href={href} className="block hover:text-primary transition-colors"><h3 className="font-headline-sm text-[20px] leading-snug text-text-heading">{p.name}</h3></a>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{p.tagline}</p>
                </div>
                <div className="pt-space-md mt-space-sm border-t border-border-subtle/60 flex items-center justify-between gap-2"><span className="font-mono-clinical text-mono-clinical text-text-muted">{isPriceTbd(p.priceNum) ? PRICE_TBD : `\u20B9${p.priceText}`}</span><a className="inline-flex items-center gap-1 font-button-text text-button-text uppercase text-primary hover:text-primary-container transition-colors" href={href}>View Product <span className="material-symbols-outlined text-[16px]">arrow_forward</span></a></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

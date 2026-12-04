import { type Product } from "@/components/shop/ProductCard";
import { isPriceTbd, PRICE_TBD } from "@/lib/badges";
import { categorySlug } from "@/lib/categories";
import { ORDERING_CLOSED_TEXT } from "@/lib/brand";

// Title block from guide 8.2. Not shown until the owner confirms them: the
// free-delivery line, the PIN code checker and the service icons (return window,
// COD). Ordering is closed, so the buy buttons are replaced by an enquiry link.
export default function ProductInfo({ product }: { product: Product }) {
  const priced = !isPriceTbd(product.priceNum);
  const comingSoon = product.status === "coming-soon";
  const badges = product.details?.badges ?? [];
  const priceLabel = priced ? `\u20B9${product.priceText}` : PRICE_TBD;
  const enquireHref = `/contact?product=${encodeURIComponent(product.slug)}`;
  return (
    <div className="w-full lg:sticky lg:top-28 flex flex-col gap-space-md">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-label-caps text-[11px] text-text-muted tracking-wider uppercase">
        <a href="/" className="hover:text-primary transition-colors">Home</a><span aria-hidden="true">&rsaquo;</span>
        <a href="/shop" className="hover:text-primary transition-colors">Shop</a><span aria-hidden="true">&rsaquo;</span>
        <a href={`/shop?category=${categorySlug(product.category)}`} className="hover:text-primary transition-colors">{product.category}</a><span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page" className="text-primary">{product.name}</span>
      </nav>
      <div>
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading tracking-tight leading-tight">{product.name}</h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-2">{product.descriptor}</p>
      </div>
      {product.size ? (<p className="font-mono-clinical text-mono-clinical text-text-muted">{product.size}</p>) : null}
      {badges.length > 0 ? (
        <ul aria-label="Product features" className="flex flex-wrap gap-x-space-md gap-y-1.5">
          {badges.map((b) => (
            <li key={b} className="flex items-center gap-1.5 font-mono-clinical text-mono-clinical text-text-heading">
              <span aria-hidden="true" className="material-symbols-outlined msym-fill text-[16px] text-primary-container">check_circle</span>{b}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="p-space-md rounded-xl bg-surface-card shadow-sm space-y-space-xs">
        <p className="font-headline-md text-headline-md text-text-heading font-medium">{priceLabel}</p>
        <p className="font-mono-clinical text-[11px] text-outline">{priced ? "MRP inclusive of all taxes." : "Pricing will be published once confirmed."}</p>
        {comingSoon ? (<p className="font-label-caps text-[11px] uppercase tracking-wider text-secondary">Coming soon</p>) : null}
      </div>
      <div className="space-y-space-xs">
        <a href={enquireHref} className="block w-full py-3.5 px-space-md rounded-lg bg-gradient-gold-end text-on-primary font-button-text text-button-text tracking-widest uppercase text-center shadow-md hover:bg-primary-container transition-colors">Enquire about this product</a>
        <p className="font-mono-clinical text-[11px] text-text-muted">{ORDERING_CLOSED_TEXT}</p>
      </div>
      <div className="lg:hidden fixed bottom-0 left-0 w-full z-40 bg-background-base border-t border-border-subtle px-margin-mobile py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col leading-none min-w-0">
          <span className="font-body-sm text-[12px] text-text-heading truncate">{product.name}</span>
          <span className="font-headline-sm text-[16px] font-bold text-text-heading">{priceLabel}</span>
        </div>
        <a href={enquireHref} className="flex-shrink-0 px-space-md h-11 leading-[2.75rem] rounded-lg bg-gradient-gold-end text-on-primary text-center font-button-text text-[12px] uppercase tracking-wider">Enquire</a>
      </div>
    </div>
  );
}

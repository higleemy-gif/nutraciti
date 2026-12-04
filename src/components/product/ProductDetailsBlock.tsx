import { type Product } from "@/components/shop/ProductCard";
import { isPriceTbd, PRICE_TBD } from "@/lib/badges";
import { BRAND_NAME, COUNTRY_OF_ORIGIN, EMAIL, OFFICE_ADDRESS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/brand";

type Row = { label: string; value: string } | null;

// Declarations expected on an online listing. Rows the owner has not confirmed are
// omitted rather than filled with a guess, and the pack and the listing must match.
export default function ProductDetailsBlock({ product }: { product: Product }) {
  const d = product.details?.declarations;
  const rows: Row[] = [
    { label: "Product name", value: product.name },
    d?.commonName ? { label: "Common name", value: d.commonName } : null,
    d?.netQuantity ? { label: "Net quantity", value: d.netQuantity } : null,
    isPriceTbd(product.priceNum) ? null : { label: "MRP", value: `\u20B9${product.priceText} (inclusive of all taxes)` },
    d?.manufactureDate ? { label: "Month and year of manufacture", value: d.manufactureDate } : null,
    d?.shelfLife ? { label: "Shelf life", value: d.shelfLife } : null,
    d?.manufacturedBy ? { label: "Manufactured by", value: d.manufacturedBy } : null,
    { label: "Marketed by", value: `${BRAND_NAME}, ${OFFICE_ADDRESS}` },
    { label: "Country of origin", value: COUNTRY_OF_ORIGIN },
    d?.licenceNo ? { label: "Manufacturing licence no.", value: d.licenceNo } : null,
    d?.fullIngredients ? { label: "Ingredients", value: d.fullIngredients } : null,
  ];
  const visible = rows.filter((r): r is { label: string; value: string } => r !== null);
  return (
    <section aria-labelledby="product-details-heading" className="max-w-[1360px] mx-auto w-full px-margin-mobile md:px-margin py-space-xl">
      <div className="max-w-3xl">
        <h2 id="product-details-heading" className="font-headline-md text-headline-md text-text-heading">Product details</h2>
        <dl className="mt-space-lg divide-y divide-border-subtle border-y border-border-subtle">
          {visible.map((r) => (
            <div key={r.label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-gutter py-3">
              <dt className="font-label-caps text-[11px] uppercase tracking-wider text-text-muted sm:pt-0.5">{r.label}</dt>
              <dd className="sm:col-span-2 font-body-md text-body-md text-on-surface-variant">{r.value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-gutter py-3">
            <dt className="font-label-caps text-[11px] uppercase tracking-wider text-text-muted sm:pt-0.5">Customer care</dt>
            <dd className="sm:col-span-2 font-body-md text-body-md text-on-surface-variant">
              <a href={`mailto:${EMAIL}`} className="hover:text-primary transition-colors">{EMAIL}</a>
              <span className="text-outline-variant"> | </span>
              <a href={`tel:${PHONE_TEL}`} className="hover:text-primary transition-colors">{PHONE_DISPLAY}</a>
              {product.details?.declarations.customerCareHours ? <span className="block">{product.details.declarations.customerCareHours}</span> : null}
            </dd>
          </div>
        </dl>
        {isPriceTbd(product.priceNum) ? (
          <p className="font-mono-clinical text-[11px] text-text-muted mt-space-sm">{PRICE_TBD}. Pricing will be published once confirmed.</p>
        ) : null}
      </div>
    </section>
  );
}

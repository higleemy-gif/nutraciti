import { isPriceTbd, PRICE_TBD } from "@/lib/badges";

export type ProductCategory = "Skin Care" | "Hair Care" | "Body Care" | "Wellness";

// "coming-soon" products show a label instead of a View product link.
export type ProductStatus = "available" | "coming-soon";

// Declarations required on an online listing. Only confirmed fields are rendered;
// anything the owner has not supplied is left out rather than guessed.
export type ProductDeclarations = {
  commonName: string;
  netQuantity?: string;
  manufactureDate?: string;
  shelfLife?: string;
  manufacturedBy?: string;
  licenceNo?: string;
  fullIngredients?: string;
  customerCareHours?: string;
};

export type ProductDetails = {
  overview: string;
  benefits?: { title: string; body?: string; points?: string[] }[];
  keyIngredients?: { title: string; items: string[] }[];
  howToUse: string[];
  goodToKnow?: string[];
  badges: string[];
  declarations: ProductDeclarations;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  /** Shop filter label: Serum, Night cream, Sunscreen, Mask, Hair oil, Hair treatment. */
  productType: string;
  /** Shop filter label: Uneven tone, Dull skin, Sun protection, Night care. */
  concerns?: string[];
  /** One-line descriptor used on cards and under the product title. */
  descriptor: string;
  /** Page title and meta description from the guide's SEO sheet (section 9). */
  seoTitle: string;
  metaDescription: string;
  size?: string;
  img: string;
  imageAlt: string;
  /** 0 until the owner confirms pricing; the UI then shows "Price on Request". */
  priceNum: number;
  priceText: string;
  status: ProductStatus;
  details?: ProductDetails;
};

export default function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.slug}`;
  const priced = !isPriceTbd(product.priceNum);
  const comingSoon = product.status === "coming-soon";
  return (
    <div className="group relative bg-surface-card border border-border-subtle rounded-lg overflow-hidden shadow-[0_4px_24px_rgba(126,83,30,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(126,83,30,0.15)] flex flex-col">
      <a href={href} className="relative block w-full aspect-square bg-surface-card overflow-hidden">
        <img alt={product.imageAlt} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={product.img} />
        {comingSoon ? (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-surface-container-high text-secondary font-label-caps text-[10px] uppercase font-bold tracking-wider">Coming soon</span>
        ) : null}
      </a>
      <div className="p-space-md flex flex-col gap-2 flex-1">
        <span className="font-mono-clinical text-[11px] text-primary uppercase tracking-wider">{product.category}</span>
        <a href={href} className="hover:text-primary transition-colors">
          <h3 className="font-body-md text-[16px] font-semibold text-text-heading leading-snug">{product.name}</h3>
        </a>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{product.descriptor}</p>
        {product.size ? (<span className="font-mono-clinical text-[11px] text-text-muted">{product.size}</span>) : null}
        <div className="flex items-baseline gap-2 mt-auto pt-1">
          <span className="font-headline-sm text-[18px] font-semibold text-text-heading">{priced ? `\u20B9${product.priceText}` : PRICE_TBD}</span>
          {priced ? (<span className="font-mono-clinical text-[11px] text-text-muted">incl. of all taxes</span>) : null}
        </div>
        <div className="mt-2">
          {comingSoon ? (
            <span className="w-full inline-flex justify-center py-2.5 rounded bg-surface-container-high text-secondary font-button-text text-button-text uppercase tracking-[0.10em]">Coming soon</span>
          ) : (
            <a href={href} className="w-full inline-flex justify-center py-2.5 rounded bg-gradient-gold-end text-on-primary font-button-text text-button-text uppercase tracking-[0.10em] hover:bg-primary-container transition-colors">View product</a>
          )}
        </div>
      </div>
    </div>
  );
}

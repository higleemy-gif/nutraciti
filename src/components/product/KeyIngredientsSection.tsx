import { type ProductDetails } from "@/components/shop/ProductCard";

export default function KeyIngredientsSection({ groups }: { groups: NonNullable<ProductDetails["keyIngredients"]> }) {
  return (
    <section aria-labelledby="ingredients-heading" className="w-full bg-surface-container-low py-space-xl">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin space-y-space-lg">
        <div className="max-w-2xl space-y-space-xs">
          <span className="font-label-caps text-label-caps tracking-widest uppercase text-primary font-semibold">What&apos;s inside</span>
          <h2 id="ingredients-heading" className="font-headline-lg text-headline-lg text-text-heading">Key ingredients</h2>
        </div>
        <div className={`grid grid-cols-1 gap-gutter ${groups.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {groups.map((g) => (
            <div key={g.title} className="bg-background-base rounded-xl p-space-lg shadow-sm">
              <h3 className="font-headline-sm text-headline-sm text-text-heading">{g.title}</h3>
              <ul className="flex flex-wrap gap-space-xs mt-space-md">
                {g.items.map((item) => (
                  <li key={item} className="font-mono-clinical text-mono-clinical px-3 py-1 rounded-full bg-surface-card text-secondary font-medium shadow-sm">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

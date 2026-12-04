// "Shop by care area" (guide 6.3). Replaces "Find What Your Skin Needs", whose tiles
// described a cleanser, a ceramide souffle and a 24K gold elixir that are not sold.
// The guide's "Notify me" button for Body Care and Wellness needs an email list, which
// is not connected yet, so the tile only says "Coming soon".
const AREAS = [
  { name: "Skin Care", body: "Face serums, night care, sun protection and masks, inspired by Ayurvedic principles.", cta: "Shop skin care", href: "/shop?category=skin-care", img: "/products/ayurvedic-pigmentation-face-serum.jpeg", alt: "Ayurvedic Pigmentation Face Serum pack" },
  { name: "Hair Care", body: "Hair oil and treatment, inspired by Ayurvedic herbs.", cta: "Shop hair care", href: "/shop?category=hair-care", img: "/products/18-herbs-hair-oil.jpeg", alt: "18 Herbs Hair Oil pack" },
] as const;

export default function CategoryCards() {
  return (
    <section aria-labelledby="care-areas-heading" className="w-full py-space-xl bg-background-base">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <div className="text-center max-w-2xl mx-auto mb-space-lg">
          <h2 id="care-areas-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading">Shop by care area</h2>
          <div aria-hidden="true" className="w-12 h-[2px] bg-primary-container mx-auto mt-space-xs"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {AREAS.map((a) => (
            <a key={a.name} href={a.href} className="group rounded-lg bg-surface-card border border-border-subtle overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_8px_30px_rgba(126,83,30,0.1)] hover:-translate-y-1">
              <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container-high"><img alt={a.alt} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={a.img} /></div>
              <div className="p-space-lg flex flex-col gap-space-sm flex-1">
                <h3 className="font-headline-sm text-headline-sm text-text-heading">{a.name}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant flex-1">{a.body}</p>
                <span className="inline-flex items-center gap-1 font-button-text text-button-text uppercase text-primary group-hover:text-primary-container transition-colors">{a.cta} <span aria-hidden="true" className="material-symbols-outlined text-[16px]">arrow_forward</span></span>
              </div>
            </a>
          ))}
          <div className="rounded-lg bg-text-heading text-background-base p-space-lg flex flex-col justify-center gap-space-sm">
            <span aria-hidden="true" className="w-12 h-12 rounded-full bg-background-base/10 text-primary-fixed flex items-center justify-center"><span className="material-symbols-outlined text-[24px]">self_improvement</span></span>
            <h3 className="font-headline-sm text-headline-sm text-background-base">Body Care and Wellness</h3>
            <p className="font-body-md text-body-md text-background-base/80">Coming soon.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

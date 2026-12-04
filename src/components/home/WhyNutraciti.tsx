// "Why Nutraciti" (guide 6.5). Replaces the ingredient cards, the "Real Skin. Real
// Results." testimonials and the press logos. The first three points are the owner's
// About-page wording; the guide notes the fourth is new and needs the owner's approval.
const POINTS = [
  { t: "Science-led, nature-inspired.", b: "Quality ingredients and modern formulation science, combined with the wisdom of traditional wellness.", i: "science" },
  { t: "Certified manufacturing.", b: "Made in a facility with ISO 9001:2015, ISO 22716 and WHO-GMP certification, and U.S. FDA registration for cosmetics.", i: "workspace_premium" },
  { t: "Ayurvedic inspiration.", b: "Skin care and hair care inspired by Ayurvedic principles, with herbs, roots and botanicals.", i: "spa" },
  { t: "Transparent by choice.", b: "Honest information about what is in each product and how to use it.", i: "visibility" },
] as const;

export default function WhyNutraciti() {
  return (
    <section aria-labelledby="why-heading" className="w-full py-space-xl bg-background-base">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-lg">
          <h2 id="why-heading" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-heading">Why Nutraciti</h2>
          <a href="/about" className="inline-flex items-center gap-1 font-button-text text-button-text uppercase tracking-wider text-primary hover:text-primary-container transition-colors">Read our story <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_forward</span></a>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {POINTS.map((p) => (
            <li key={p.t} className="p-space-lg rounded-lg bg-surface-card border border-border-subtle">
              <span aria-hidden="true" className="w-11 h-11 rounded-full bg-primary-fixed/40 flex items-center justify-center text-primary"><span className="material-symbols-outlined text-[22px]">{p.i}</span></span>
              <h3 className="font-headline-sm text-headline-sm text-text-heading mt-space-md">{p.t}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-2">{p.b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Reviews() {
  const items = [
    // Draft review text: confirm wording with each reviewer before going live.
    { quote: "As a doctor, I read every label before I use a product, and I liked that the QORZÉL Age Defying Collagen Cream has no parabens or silicones. The texture is light and absorbs quickly. After a month of using it at night, my skin feels firmer and stays hydrated through the day.", badge: "Collagen Cream", initials: "H", name: "Dr. Hema", city: "Hyderabad", role: "Customer" },
    { quote: "I was losing a lot of hair after a stressful few months. Six weeks into using the ZÉHÉRA Hair Fall Control Serum, I see far fewer strands on my comb and my scalp feels nourished. It isn't sticky, and the rosemary scent is pleasant.", badge: "Hair Fall Serum", initials: "S", name: "Sandhya", city: "Hyderabad", role: "Customer" },
    { quote: "Years of coastal sun left me with dark patches on my cheeks. After five weeks with the QORZÉL Brightening serum, the spots look lighter and my skin tone is more even. A few drops are enough, and I have already placed my second order.", badge: "Dark Spot Serum", initials: "V", name: "Vidya", city: "Visakhapatnam", role: "Customer" },
  ];
  return (
    <section className="w-full py-space-xl bg-background-base">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <div className="text-center max-w-xl mx-auto mb-space-lg">
          <span className="font-label-caps text-label-caps uppercase text-primary-container tracking-widest">Customer Stories</span>
          <h2 className="font-headline-lg text-headline-lg text-text-heading mt-1">Real Skin. Real Results.</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">Authentic experiences from our multi-generational community across India.</p>
          <div className="w-12 h-[2px] bg-primary-container mx-auto mt-space-xs"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {items.map((t) => (
            <div key={t.name} className="bg-surface-card rounded-lg border border-border-subtle p-space-lg flex flex-col justify-between transition-all duration-300 hover:shadow-[0_8px_24px_rgba(126,83,30,0.08)] hover:-translate-y-1">
              <div className="space-y-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex text-primary-container">
                    {[0,1,2,3,4].map((i) => (<span key={i} className="material-symbols-outlined msym-fill text-[18px]">star</span>))}
                  </div>
                  <span className="font-mono-clinical text-[11px] text-primary bg-primary-fixed/30 px-2 py-0.5 rounded uppercase font-semibold">{t.badge}</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              </div>
              <div className="pt-space-md mt-space-md border-t border-border-subtle/60 flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center font-headline-sm text-[16px] text-secondary font-bold">{t.initials}</div>
                <div>
                  <div className="flex items-center gap-1.5"><h4 className="font-button-text text-button-text text-text-heading">{t.name}</h4><span className="material-symbols-outlined msym-fill text-[14px] text-primary">verified</span></div>
                  <p className="font-mono-clinical text-[11px] text-text-muted">{t.city} &bull; {t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

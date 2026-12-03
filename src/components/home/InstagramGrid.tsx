import { PLACEHOLDER_IMG } from "@/lib/badges";

export default function InstagramGrid() {
  // Placeholders until the client shares product photos for this grid.
  const photos = Array.from({ length: 6 }, () => PLACEHOLDER_IMG);
  return (
    <section className="w-full py-space-xl bg-background-base">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
          <div><span className="font-label-caps text-label-caps uppercase text-primary-container tracking-widest">Community Rituals</span><h2 className="font-headline-lg text-headline-lg text-text-heading mt-1">@nutraciti on Instagram</h2><p className="font-body-md text-body-md text-on-surface-variant mt-1">Join 120,000+ mindful skincare lovers sharing their daily glow.</p></div>
          <div className="mt-4 md:mt-0"><a className="inline-flex items-center gap-2 px-space-md py-space-sm border border-secondary text-secondary rounded font-button-text text-button-text uppercase tracking-wider hover:bg-surface-container hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined text-[18px]">photo_camera</span> Follow @nutraciti</a></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-sm">
          {photos.map((src, i) => (
            <a key={i} className="group relative aspect-square rounded overflow-hidden bg-surface-card block" href="#">
              <img alt={`Nutraciti product photo ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={src} />
              <div className="absolute inset-0 bg-text-heading/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-surface-container-lowest"><span className="material-symbols-outlined text-[24px]">favorite</span></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

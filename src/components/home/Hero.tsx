// Hero copy from guide 6.1. The "Monsoon Glow" banner and the +94% / 14-day claims bar
// are removed. The guide asks to keep /images/hero-banner.jpeg only if it shows real
// Nutraciti products; it is a model portrait, so the owner should confirm or replace it.
export default function Hero() {
  return (
    <section className="w-full bg-surface-card overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-lg lg:py-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center min-h-[580px]">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-space-md py-space-sm pr-0 lg:pr-space-lg">
            <div className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="w-6 h-[1.5px] bg-primary-container"></span>
              <span className="font-label-caps text-label-caps uppercase text-primary-container tracking-[0.14em]">Skin and hair care, made in India</span>
            </div>
            <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero text-text-heading tracking-tight leading-[1.08] max-w-xl">Science-led care, inspired by Ayurveda.</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg leading-relaxed">Thoughtfully formulated skin and hair care, made in a facility certified to ISO 9001:2015, ISO 22716 and WHO-GMP.</p>
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <a className="px-space-lg py-space-sm bg-primary-container text-surface-container-lowest font-button-text text-button-text uppercase tracking-widest rounded transition-all duration-300 shadow-[0_4px_20px_rgba(204,156,82,0.3)] hover:bg-gradient-gold-end hover:shadow-none hover:-translate-y-0.5" href="/shop">Shop now</a>
              <a className="px-space-lg py-space-sm bg-transparent text-secondary border border-secondary font-button-text text-button-text uppercase tracking-widest rounded transition-all duration-300 hover:bg-surface-container-high hover:-translate-y-0.5" href="/about">Our story</a>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px] aspect-[4/5] rounded-xl overflow-hidden shadow-[0_12px_36px_rgba(126,83,30,0.12)]">
              <img alt="Portrait of a woman with long, glossy dark hair" className="w-full h-full object-cover object-center" src="/images/hero-banner.jpeg" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-text-heading/40 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-background-base/90 backdrop-blur-md px-space-md py-space-sm rounded-lg border border-border-subtle/80 flex items-center justify-between gap-2">
                <span className="font-headline-sm text-[16px] text-text-heading leading-tight">Science-led. Nature-inspired.</span>
                <span className="px-2 py-1 rounded bg-primary/10 text-primary font-mono-clinical text-[10px] uppercase font-semibold whitespace-nowrap">Made in India</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { TRUST_STRIP } from "@/lib/brand";

// Replaces the "Dermatologist Approved / Clean Actives / 50,000+" tiles (guide 6.2).
// Each item links to the certifications block on the About page.
export default function TrustStrip() {
  return (
    <section aria-label="Certifications" className="w-full bg-surface-container-high/60 border-y border-border-subtle">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-lg">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {TRUST_STRIP.map((t) => (
            <li key={t.strong}>
              <a href="/about#certifications" className="group flex items-start gap-space-sm">
                <span aria-hidden="true" className="w-10 h-10 rounded-full bg-primary-fixed/40 flex items-center justify-center text-primary flex-shrink-0"><span className="material-symbols-outlined text-[20px]">{t.icon}</span></span>
                <span className="font-body-sm text-body-sm text-on-surface-variant pt-0.5">
                  <strong className="block font-button-text text-button-text uppercase tracking-wider text-text-heading group-hover:text-primary transition-colors">{t.strong}</strong>
                  {t.rest}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

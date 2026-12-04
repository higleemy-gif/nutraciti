import { SAFETY_TEXT } from "@/lib/badges";

// Product-specific usage steps, followed by the standard safety text.
export default function HowToUseSection({ steps, note, goodToKnow }: { steps: string[]; note?: string; goodToKnow?: string[] }) {
  return (
    <section aria-labelledby="how-to-use-heading" className="max-w-[1360px] mx-auto w-full px-margin-mobile md:px-margin py-space-xl">
      <div className="space-y-space-lg">
        <div className="max-w-2xl space-y-space-xs">
          <span className="font-label-caps text-label-caps tracking-widest uppercase text-primary-container font-semibold">Directions for use</span>
          <h2 id="how-to-use-heading" className="font-headline-lg text-headline-lg text-text-heading">How to use</h2>
        </div>
        <ol className={`grid grid-cols-1 sm:grid-cols-2 gap-gutter ${steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {steps.map((s, i) => (
            <li key={i} className="p-space-lg rounded-xl bg-surface-card shadow-sm flex flex-col space-y-space-sm">
              <span aria-hidden="true" className="w-10 h-10 rounded-full bg-gradient-to-br from-gradient-gold-start to-gradient-gold-end text-on-primary font-headline-sm flex items-center justify-center shadow-sm">{i + 1}</span>
              <span className="font-mono-clinical text-[11px] text-primary uppercase">Step {String(i + 1).padStart(2, "0")}</span>
              <p className="font-body-md text-body-md text-on-surface-variant">{s}</p>
            </li>
          ))}
        </ol>
        {note ? <p className="font-body-sm text-body-sm text-text-muted">{note}</p> : null}
        <div className="max-w-3xl p-space-lg rounded-xl bg-surface-card shadow-sm border-l-4 border-primary-container space-y-2">
          <h3 className="font-headline-sm text-headline-sm text-text-heading">Good to know</h3>
          {goodToKnow && goodToKnow.length > 0 ? (
            <ul className="space-y-1.5">
              {goodToKnow.map((g) => (
                <li key={g} className="flex items-start gap-2 font-body-md text-body-md text-on-surface-variant">
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-primary-container mt-0.5">info</span>{g}
                </li>
              ))}
            </ul>
          ) : null}
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{SAFETY_TEXT}</p>
        </div>
      </div>
    </section>
  );
}

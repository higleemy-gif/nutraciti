// Product-specific usage steps. Products without them keep GoldenRitualSection.
export default function HowToUseSection({ steps }: { steps: string[] }) {
  return (
    <section aria-labelledby="how-to-use-heading" className="max-w-[1360px] mx-auto w-full px-margin-mobile md:px-margin py-space-xl">
      <div className="space-y-space-xl">
        <div className="text-center max-w-2xl mx-auto space-y-space-xs">
          <span className="font-label-caps text-label-caps tracking-widest uppercase text-primary-container font-semibold">Application</span>
          <h2 id="how-to-use-heading" className="font-headline-lg text-headline-lg text-text-heading">How to Use</h2>
        </div>
        <ol className={`grid grid-cols-1 sm:grid-cols-2 gap-gutter ${steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {steps.map((s, i) => (
            <li key={i} className="p-space-lg rounded-xl bg-surface-card shadow-sm flex flex-col space-y-space-sm">
              <div aria-hidden="true" className="w-10 h-10 rounded-full bg-gradient-to-br from-gradient-gold-start to-gradient-gold-end text-on-primary font-headline-sm flex items-center justify-center shadow-sm">{i + 1}</div>
              <span className="font-mono-clinical text-[11px] text-primary uppercase">Step {String(i + 1).padStart(2, "0")}</span>
              <p className="font-body-md text-body-md text-on-surface-variant">{s}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

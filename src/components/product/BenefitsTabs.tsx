"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { type ProductDetails } from "@/components/shop/ProductCard";

export default function BenefitsTabs({ benefits }: { benefits: ProductDetails["benefits"] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (i: number) => { setActive(i); tabs.current[i]?.focus(); };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = benefits.length - 1;
    const next: Record<string, number> = { ArrowRight: i === last ? 0 : i + 1, ArrowDown: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last };
    if (e.key in next) { e.preventDefault(); select(next[e.key]); }
  };
  const b = benefits[active];
  return (
    <section aria-labelledby="benefits-heading" className="max-w-[1360px] mx-auto w-full px-margin-mobile md:px-margin py-space-xl">
      <div className="text-center max-w-2xl mx-auto space-y-space-xs mb-space-lg">
        <span className="font-label-caps text-label-caps tracking-widest uppercase text-primary-container font-semibold">Why You&apos;ll Love It</span>
        <h2 id="benefits-heading" className="font-headline-lg text-headline-lg text-text-heading">Key Benefits</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        <div role="tablist" aria-label="Product benefits" className="lg:col-span-5 flex lg:flex-col gap-space-xs overflow-x-auto no-scrollbar -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0 pb-1">
          {benefits.map((x, i) => (
            <button
              key={x.title}
              ref={(el) => { tabs.current[i] = el; }}
              id={`benefit-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls="benefit-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex-shrink-0 lg:w-full flex items-center gap-3 px-space-md py-3 rounded-lg text-left shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-container ${active === i ? "bg-gradient-gold-end text-on-primary" : "bg-surface-card text-on-surface-variant hover:bg-surface-container"}`}
            >
              <span className={`font-mono-clinical text-[11px] ${active === i ? "text-on-primary/80" : "text-primary"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="font-button-text text-button-text uppercase tracking-wider whitespace-nowrap lg:whitespace-normal">{x.title}</span>
            </button>
          ))}
        </div>
        <div role="tabpanel" id="benefit-panel" aria-labelledby={`benefit-tab-${active}`} tabIndex={0} className="lg:col-span-7 p-space-lg md:p-space-xl rounded-xl bg-surface-card shadow-sm border-l-4 border-primary-container space-y-space-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-container">
          <h3 className="font-headline-sm text-headline-sm text-text-heading">{b.title}</h3>
          {b.body ? (<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{b.body}</p>) : null}
          {b.points && b.points.length > 0 ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {b.points.map((pt) => (<li key={pt} className="flex items-start gap-2 font-body-md text-body-md text-on-surface-variant"><span className="material-symbols-outlined msym-fill text-[18px] text-primary-container mt-0.5">check_circle</span>{pt}</li>))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, type ReactNode } from "react";

export type FilterOption = { value: string; count: number };
export type FilterGroup = { id: string; title: string; options: FilterOption[] };
export type PriceFilter = { min: number; max: number; low: number; high: number; setLow: (n: number) => void; setHigh: (n: number) => void };

const inr = (n: number) => `\u20B9${n.toLocaleString("en-IN")}`;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-border-subtle/70 py-4">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className="w-full flex items-center justify-between text-text-heading">
        <span className="font-button-text text-button-text uppercase tracking-wider">{title}</span>
        <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-primary">{open ? "remove" : "add"}</span>
      </button>
      {open ? <div id={id} className="mt-3 space-y-2.5">{children}</div> : null}
    </div>
  );
}

// Filter options are generated from the catalogue (guide 7.2). The rating filter and
// the collection filter ("Daily Essentials", "Premium Luxury Line") are gone: there are
// no reviews and no collections. The price filter appears only once prices are set.
export default function FilterSections({ idPrefix, groups, selected, onToggle, price, onClear }: {
  idPrefix: string;
  groups: FilterGroup[];
  selected: Record<string, string[]>;
  onToggle: (groupId: string, value: string) => void;
  price?: PriceFilter;
  onClear: () => void;
}) {
  return (
    <div>
      <h2 className="font-button-text text-button-text uppercase tracking-widest text-primary-container pb-2">Filters</h2>
      {groups.map((g) => (
        <Section key={g.id} id={`${idPrefix}-${g.id}`} title={g.title}>
          {g.options.map((o) => (
            <label key={o.value} className="flex items-center gap-2.5 cursor-pointer text-on-surface-variant hover:text-on-surface transition-colors">
              <input type="checkbox" checked={(selected[g.id] ?? []).includes(o.value)} onChange={() => onToggle(g.id, o.value)} className="w-4 h-4 accent-bronze" />
              <span className="font-body-sm text-body-sm">{o.value} <span className="text-text-muted">({o.count})</span></span>
            </label>
          ))}
        </Section>
      ))}
      {price ? (
        <Section id={`${idPrefix}-price`} title="Price">
          <label className="block font-body-sm text-body-sm text-on-surface-variant">Minimum {inr(price.low)}
            <input type="range" min={price.min} max={price.max} step={1} value={price.low} onChange={(e) => price.setLow(Math.min(Number(e.target.value), price.high))} className="w-full accent-gold cursor-pointer" />
          </label>
          <label className="block font-body-sm text-body-sm text-on-surface-variant">Maximum {inr(price.high)}
            <input type="range" min={price.min} max={price.max} step={1} value={price.high} onChange={(e) => price.setHigh(Math.max(Number(e.target.value), price.low))} className="w-full accent-gold cursor-pointer" />
          </label>
        </Section>
      ) : null}
      <button type="button" onClick={onClear} className="mt-4 font-button-text text-button-text uppercase tracking-wider text-bronze hover:text-primary transition-colors">Clear all filters</button>
    </div>
  );
}

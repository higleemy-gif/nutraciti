"use client";

import { useMemo, useState } from "react";
import ProductCard, { type Product } from "./ProductCard";
import FilterSections, { type FilterGroup } from "./FilterSections";
import { categorySlug } from "@/lib/categories";

type GroupId = "area" | "type" | "concern";
type Selected = Record<GroupId, string[]>;
const EMPTY: Selected = { area: [], type: [], concern: [] };

const valuesOf: Record<GroupId, (p: Product) => string[]> = {
  area: (p) => [p.category],
  type: (p) => [p.productType],
  concern: (p) => p.concerns ?? [],
};

function optionsFor(products: Product[], id: GroupId) {
  const counts = new Map<string, number>();
  products.forEach((p) => valuesOf[id](p).forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1)));
  return Array.from(counts, ([value, count]) => ({ value, count }));
}

function matchesSearch(p: Product, q: string): boolean {
  const haystack = [p.name, p.descriptor, p.category, p.productType, ...(p.concerns ?? []), ...(p.details?.keyIngredients ?? []).flatMap((g) => g.items)]
    .join(" ")
    .toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((term) => haystack.includes(term));
}

// Shop listing (guide 7.2): real filters, a result count, an empty state and sort
// options backed by data. "Best Selling", "Top Rated" and "Newest" are left out
// because there is no sales, review or launch-date data yet. Pagination is hidden
// until the catalogue outgrows one page.
export default function ShopContent({ products, initialArea, initialQuery }: { products: Product[]; initialArea?: string; initialQuery?: string }) {
  const [selected, setSelected] = useState<Selected>({ ...EMPTY, area: initialArea ? [initialArea] : [] });
  const [query, setQuery] = useState(initialQuery ?? "");
  const [sort, setSort] = useState("featured");
  const [drawer, setDrawer] = useState(false);

  const priced = products.filter((p) => p.priceNum > 0).map((p) => p.priceNum);
  const priceMin = priced.length ? Math.min(...priced) : 0;
  const priceMax = priced.length ? Math.max(...priced) : 0;
  const [low, setLow] = useState(priceMin);
  const [high, setHigh] = useState(priceMax);
  const priceActive = priced.length > 0 && (low > priceMin || high < priceMax);

  const sorts = [{ v: "featured", label: "Featured" }, ...(priced.length > 1 ? [{ v: "priceLow", label: "Price: low to high" }, { v: "priceHigh", label: "Price: high to low" }] : [])];

  const groups: FilterGroup[] = [
    { id: "area", title: "Care area", options: optionsFor(products, "area") },
    { id: "type", title: "Product type", options: optionsFor(products, "type") },
    { id: "concern", title: "Skin concern", options: optionsFor(products, "concern") },
  ].filter((g) => g.options.length > 0);

  const shown = useMemo(() => {
    const list = products.filter((p) =>
      (Object.keys(selected) as GroupId[]).every((id) => selected[id].length === 0 || valuesOf[id](p).some((v) => selected[id].includes(v))) &&
      (!priceActive || (p.priceNum >= low && p.priceNum <= high)) &&
      (!query.trim() || matchesSearch(p, query)),
    );
    if (sort === "priceLow") list.sort((a, b) => a.priceNum - b.priceNum);
    else if (sort === "priceHigh") list.sort((a, b) => b.priceNum - a.priceNum);
    return list;
  }, [products, selected, priceActive, low, high, query, sort]);

  // Keep ?category= and ?q= in the URL so the menu links and shared links work.
  const syncUrl = (next: Selected, q: string) => {
    const url = new URL(window.location.href);
    if (next.area.length === 1) url.searchParams.set("category", categorySlug(next.area[0])); else url.searchParams.delete("category");
    if (q.trim()) url.searchParams.set("q", q.trim()); else url.searchParams.delete("q");
    window.history.replaceState(null, "", url.toString());
  };
  const toggle = (id: string, value: string) => {
    const g = id as GroupId;
    const list = selected[g].includes(value) ? selected[g].filter((v) => v !== value) : [...selected[g], value];
    const next = { ...selected, [g]: list };
    setSelected(next);
    syncUrl(next, query);
  };
  const clearAll = () => { setSelected(EMPTY); setQuery(""); setLow(priceMin); setHigh(priceMax); syncUrl(EMPTY, ""); };
  const clearSearch = () => { setQuery(""); syncUrl(selected, ""); };

  const filterProps = {
    groups,
    selected,
    onToggle: toggle,
    onClear: clearAll,
    price: priced.length > 1 ? { min: priceMin, max: priceMax, low, high, setLow, setHigh } : undefined,
  };
  const countText = `Showing ${shown.length} ${shown.length === 1 ? "product" : "products"}`;
  const sortControl = (id: string) => sorts.length > 1 ? (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="font-label-caps text-[11px] uppercase tracking-wider text-text-muted">Sort</label>
      <select id={id} value={sort} onChange={(e) => setSort(e.target.value)} className="bg-surface-card border border-border-subtle rounded px-3 py-2 font-body-sm text-body-sm text-text-heading focus:outline-none focus:border-gold cursor-pointer">
        {sorts.map((o) => (<option key={o.v} value={o.v}>{o.label}</option>))}
      </select>
    </div>
  ) : null;

  return (
    <div className="max-w-[1360px] mx-auto w-full px-margin-mobile md:px-margin pb-28 lg:pb-0">
      <div className="flex gap-space-xl py-space-lg">
        <aside aria-label="Product filters" className="hidden lg:block w-[280px] flex-shrink-0">
          <div className="sticky top-28 bg-surface-card border border-border-subtle rounded-lg p-space-lg">
            <FilterSections idPrefix="desktop" {...filterProps} />
          </div>
        </aside>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-gutter pb-space-md mb-space-lg border-b border-border-subtle">
            <p role="status" className="font-body-sm text-body-sm text-text-muted">{countText}</p>
            {sortControl("sort")}
          </div>
          {query.trim() ? (
            <p className="mb-space-md font-body-sm text-body-sm text-on-surface-variant">
              Results for &ldquo;{query.trim()}&rdquo;. <button type="button" onClick={clearSearch} className="text-bronze underline underline-offset-2 hover:text-primary">Clear search</button>
            </p>
          ) : null}
          {shown.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter">
              {shown.map((p) => (<ProductCard key={p.id} product={p} />))}
            </div>
          ) : (
            <div className="text-center py-space-xl bg-surface-card border border-border-subtle rounded-lg">
              <p className="font-headline-sm text-headline-sm text-text-heading">No products match these filters.</p>
              <button type="button" onClick={clearAll} className="mt-space-md px-space-lg py-3 rounded bg-gradient-gold-end text-on-primary font-button-text text-button-text uppercase tracking-widest hover:bg-primary-container transition-colors">Clear all filters</button>
            </div>
          )}
        </div>
      </div>
      <div className="lg:hidden fixed bottom-0 left-0 w-full z-40 p-3 bg-background-base/95 backdrop-blur-md border-t border-border-subtle">
        <button type="button" onClick={() => setDrawer(true)} className="w-full bg-gradient-gold-end text-on-primary font-button-text text-button-text uppercase tracking-[0.10em] py-3 rounded flex items-center justify-center gap-2"><span aria-hidden="true" className="material-symbols-outlined text-[18px]">tune</span>{sorts.length > 1 ? "Filter and sort" : "Filter"}</button>
      </div>
      {drawer ? (
        <div role="dialog" aria-modal="true" aria-label="Filters" className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-text-heading/40" onClick={() => setDrawer(false)}></div>
          <div className="absolute bottom-0 left-0 w-full max-h-[85vh] overflow-y-auto bg-background-base rounded-t-xl p-space-lg">
            <div className="flex items-center justify-between mb-space-sm">
              <h2 className="font-headline-sm text-headline-sm text-text-heading">{sorts.length > 1 ? "Filter and sort" : "Filter"}</h2>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container"><span aria-hidden="true" className="material-symbols-outlined text-[22px]">close</span></button>
            </div>
            {sorts.length > 1 ? <div className="mb-space-md">{sortControl("sort-mobile")}</div> : null}
            <FilterSections idPrefix="mobile" {...filterProps} />
            <button type="button" onClick={() => setDrawer(false)} className="sticky bottom-0 mt-space-md w-full bg-gradient-gold-end text-on-primary font-button-text text-button-text uppercase tracking-[0.10em] py-3 rounded">Show {shown.length} {shown.length === 1 ? "product" : "products"}</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

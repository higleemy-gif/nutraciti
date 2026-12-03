"use client";

import { useState } from "react";
import ProductCard, { type Product } from "@/components/shop/ProductCard";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setSaved((s) => ({ ...s, [id]: !s[id] }));
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter">
      {products.map((p) => (<ProductCard key={p.id} product={p} saved={!!saved[p.id]} onToggle={toggle} />))}
    </div>
  );
}

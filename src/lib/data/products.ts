import "server-only";
import { createClient } from "@supabase/supabase-js";
import { type Product } from "@/components/shop/ProductCard";
import { CATALOG } from "@/lib/products";
import { SUPABASE_URL, SUPABASE_ANON_KEY, isSupabaseConfigured } from "@/lib/env";

type Row = { slug: string; price_paise: number; stock: number | null };

const inr = (n: number) => n.toLocaleString("en-IN");

function anon() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false } });
}

// Product copy, images and declarations live in the local catalogue so that every
// product has its own reviewed content. Supabase only supplies price and stock,
// which are merged in here. A row for an unknown slug is ignored.
function merge(rows: Row[]): Product[] {
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  return CATALOG.map((p) => {
    const row = bySlug.get(p.slug);
    if (!row) return p;
    const price = Math.round((row.price_paise ?? 0) / 100);
    const inStock = row.stock === null || row.stock > 0;
    return {
      ...p,
      priceNum: price,
      priceText: inr(price),
      status: inStock ? p.status : ("coming-soon" as const),
    };
  });
}

export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return CATALOG;
  try {
    const { data, error } = await anon().from("products").select("slug,price_paise,stock").eq("active", true).eq("archived", false);
    if (error || !data) return CATALOG;
    return merge(data as Row[]);
  } catch {
    return CATALOG;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

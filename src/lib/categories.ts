import { type ProductCategory } from "@/components/shop/ProductCard";

// Display order of the Shop page category sections.
export const PRODUCT_CATEGORIES: ProductCategory[] = ["Skin Care", "Hair Care", "Wellness"];

// "Skin Care" -> "skin-care", used for /shop?category= links.
export function categorySlug(c: string): string {
  return c.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

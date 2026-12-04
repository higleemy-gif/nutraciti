import { type ProductCategory } from "@/components/shop/ProductCard";

// The owner's four areas of care. The guide replaces the live site's
// "Health Care" with "Body Care".
export const CARE_AREAS = ["Skin Care", "Hair Care", "Body Care", "Wellness"] as const;

// Areas that currently have buyable products, in Shop page display order.
export const PRODUCT_CATEGORIES: ProductCategory[] = ["Skin Care", "Hair Care", "Body Care", "Wellness"];

// "Skin Care" -> "skin-care", used for /shop?category= links.
export function categorySlug(c: string): string {
  return c.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

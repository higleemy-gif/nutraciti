// Product claims approved by the client. Do not add "Dermatologist Tested/Approved"
// or clinical-evaluation claims: the products are not clinically evaluated.
export const FEATURE_BADGES = ["Blended with Essential Oils", "No Paraben & Sulfate", "No Silicone"] as const;

// Shown wherever a product price is not yet confirmed (price stored as 0).
export const PRICE_TBD = "Price on Request";

export function isPriceTbd(price: number | string | undefined | null): boolean {
  const n = typeof price === "string" ? Number(price.replace(/[^0-9.]/g, "")) : Number(price ?? 0);
  return !(n > 0);
}

export const PLACEHOLDER_IMG = "/products/placeholder.svg";

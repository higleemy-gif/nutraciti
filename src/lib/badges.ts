// Shown wherever a product price is not yet confirmed (price stored as 0).
export const PRICE_TBD = "Price on Request";

export function isPriceTbd(price: number | string | undefined | null): boolean {
  const n = typeof price === "string" ? Number(price.replace(/[^0-9.]/g, "")) : Number(price ?? 0);
  return !(n > 0);
}

export const PLACEHOLDER_IMG = "/products/placeholder.svg";

// Standard safety text, shown under "How to use" on every product page.
// Source: content correction guide, section 8.2.
export const SAFETY_TEXT =
  "For external use only. Do a patch test on a small area of skin before first use. Keep away from eyes. Stop using the product and consult a doctor if irritation occurs. Keep out of reach of children.";

// Reviews are only ever real, post-purchase reviews. Until the review system is
// built, every product page shows this.
export const NO_REVIEWS_TEXT = "No reviews yet. Be the first to review after your purchase.";

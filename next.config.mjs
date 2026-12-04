/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.supabase.co" },
    ],
  },
  async redirects() {
    const toProduct = (from, to) => ({ source: `/products/${from}`, destination: `/products/${to}`, permanent: true });
    return [
      // The old /products listing is replaced by the shop.
      { source: "/products", destination: "/shop", permanent: true },
      // Old product names to the owner's official names (content correction guide, section 9).
      toProduct("luxury-ayurvedic-dark-spot-serum", "ayurvedic-pigmentation-face-serum"),
      toProduct("premium-ayurvedic-night-cream", "ayurvedic-anti-aging-collagen-night-cream"),
      toProduct("luxury-fluidshield-sunscreen", "fluid-shield-sunscreen-spf-50-pa"),
      toProduct("premium-ayurvedic-hair-growth-serum", "ayurvedic-anti-hair-treatment"),
      toProduct("ayurvedic-hair-oil", "18-herbs-hair-oil"),
      toProduct("ana-ayurvedic-face-mask", "ana-ayurvedic-bouncy-firm-face-sleeping-mask"),
      // QORZÉL™ and ZÉHÉRA™ pages that were live briefly on 3 and 4 Dec 2026.
      toProduct("qorzel-ana-sleeping-mask", "ana-ayurvedic-bouncy-firm-face-sleeping-mask"),
      toProduct("qorzel-ana-bouncy-firm-sleeping-mask", "ana-ayurvedic-bouncy-firm-face-sleeping-mask"),
      toProduct("qorzel-brightening-dark-spot-serum", "ayurvedic-pigmentation-face-serum"),
      toProduct("qorzel-brightening-dark-spot-corrector-face-serum", "ayurvedic-pigmentation-face-serum"),
      toProduct("qorzel-age-defying-collagen-cream", "ayurvedic-anti-aging-collagen-night-cream"),
      toProduct("zehera-hair-fall-control-serum", "ayurvedic-anti-hair-treatment"),
      // Hidden until the owner confirms them (guide 9.8). Temporary, so they can return.
      { source: "/products/collagen-capsules", destination: "/shop", permanent: false },
      { source: "/products/lustrous-sandalwood-body-wash", destination: "/shop", permanent: false },
      // Online ordering is closed, so the cart is always empty. Guide 14.4: with no valid
      // order, checkout and order confirmation send the visitor to the cart. Remove these
      // two when a real checkout and order system are built.
      { source: "/checkout", destination: "/cart", permanent: false },
      { source: "/order-confirmation", destination: "/cart", permanent: false },
    ];
  },
};
export default nextConfig;

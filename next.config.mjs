/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "**.supabase.co" },
    ],
  },
  // Earlier slugs for two QORZÉL products (live briefly on 3 Dec 2026), kept so shared links still work.
  async redirects() {
    return [
      { source: "/products/qorzel-ana-bouncy-firm-sleeping-mask", destination: "/products/qorzel-ana-sleeping-mask", permanent: true },
      { source: "/products/qorzel-brightening-dark-spot-corrector-face-serum", destination: "/products/qorzel-brightening-dark-spot-serum", permanent: true },
    ];
  },
};
export default nextConfig;

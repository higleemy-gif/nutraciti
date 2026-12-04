import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import CategoryCards from "@/components/home/CategoryCards";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyNutraciti from "@/components/home/WhyNutraciti";
import FollowNutraciti from "@/components/home/FollowNutraciti";
import Footer from "@/components/home/Footer";
import { getProducts } from "@/lib/data/products";
import { FEATURED_COUNT } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Nutraciti | Skin and Hair Care Inspired by Ayurveda",
  description: "Skin care and hair care inspired by Ayurveda, made in India in a facility certified to ISO 9001:2015, ISO 22716 and WHO-GMP.",
  path: "/",
});

// Homepage sections from guide 6. Removed: Skin Quiz banner, testimonials, press logos,
// Instagram counts and the "Biocompatible Formulations" ingredient cards.
export default async function HomePage() {
  const products = await getProducts();
  return (
    <>
      <Header />
      <main className="w-full bg-background-base flex-1">
        <div className="flex flex-col w-full">
          <Hero />
          <TrustStrip />
          <CategoryCards />
          <FeaturedProducts products={products.slice(0, FEATURED_COUNT)} />
          <WhyNutraciti />
          <FollowNutraciti />
        </div>
      </main>
      <Footer />
    </>
  );
}

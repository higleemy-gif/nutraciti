import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import AboutContent from "@/components/about/AboutContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Nutraciti International | Skin, Hair and Wellness Care",
  description: "Nutraciti International is a beauty, wellness and personal-care company combining traditional wellness with modern science. Learn about our approach and certifications.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="w-full bg-background-base flex-1">
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}

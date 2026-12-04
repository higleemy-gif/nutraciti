import type { Metadata } from "next";
import ContentPage from "@/components/content/ContentPage";

export const metadata: Metadata = {
  title: "Page not found | Nutraciti",
  robots: { index: false, follow: true },
};

// Custom 404 with links to Shop and Contact (guide 16).
export default function NotFound() {
  return (
    <ContentPage title="Page not found" intro={<p>The page you are looking for does not exist or has moved.</p>}>
      <div className="flex flex-wrap gap-space-sm">
        <a href="/shop" className="px-space-lg py-3 rounded bg-gradient-gold-end text-on-primary font-button-text text-button-text uppercase tracking-widest hover:bg-primary-container transition-colors">Shop all products</a>
        <a href="/contact" className="px-space-lg py-3 rounded border border-bronze text-bronze font-button-text text-button-text uppercase tracking-widest hover:bg-surface-container transition-colors">Contact us</a>
      </div>
    </ContentPage>
  );
}

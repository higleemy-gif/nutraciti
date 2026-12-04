import type { ReactNode } from "react";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";

// Shared layout for text pages: contact, policies and FAQs.
export default function ContentPage({ title, intro, lastUpdated, children }: { title: string; intro?: ReactNode; lastUpdated?: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="w-full bg-background-base flex-1">
        <section className="w-full bg-surface-card border-b border-border-subtle">
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
            <nav aria-label="Breadcrumb" className="font-body-sm text-[13px] text-text-muted flex items-center gap-1.5">
              <a href="/" className="hover:text-primary transition-colors">Home</a>
              <span aria-hidden="true" className="text-outline-variant">&rsaquo;</span>
              <span aria-current="page" className="text-text-heading">{title}</span>
            </nav>
            <div className="max-w-3xl mt-space-md">
              <h1 className="font-display-hero text-[36px] md:text-[48px] leading-[1.1] text-text-heading tracking-tight">{title}</h1>
              {intro ? <div className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-space-md">{intro}</div> : null}
              {lastUpdated ? <p className="font-mono-clinical text-mono-clinical text-text-muted mt-space-md">Last updated: {lastUpdated}</p> : null}
            </div>
          </div>
        </section>
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">{children}</div>
      </main>
      <Footer />
    </>
  );
}

export function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="py-space-md border-b border-border-subtle last:border-b-0">
      <h2 className="font-headline-sm text-headline-sm text-text-heading">{title}</h2>
      <div className="mt-space-sm space-y-space-sm font-body-md text-body-md text-on-surface-variant leading-relaxed">{children}</div>
    </section>
  );
}

export function PolicyBody({ children }: { children: ReactNode }) {
  return <div className="max-w-3xl">{children}</div>;
}

export const linkClass = "text-bronze underline underline-offset-2 hover:text-primary transition-colors";

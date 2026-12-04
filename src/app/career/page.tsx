import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers | Nutraciti International",
  description: "Work with Nutraciti International, a beauty, wellness and personal-care company.",
  path: "/career",
});

// Placeholder page: replace with openings and a careers email once the client provides them.
export default function CareerPage() {
  return (
    <>
      <Header />
      <main className="w-full bg-background-base flex-1">
        <section className="w-full bg-surface-card border-b border-border-subtle">
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
            <nav aria-label="Breadcrumb" className="font-body-sm text-[13px] text-text-muted flex items-center gap-1.5">
              <a href="/" className="hover:text-primary transition-colors">Home</a>
              <span className="text-outline-variant">&rsaquo;</span>
              <span className="text-text-heading">Career</span>
            </nav>
            <div className="max-w-3xl mt-space-md">
              <div className="inline-flex items-center gap-2"><span className="w-6 h-[1.5px] bg-primary-container"></span><span className="font-label-caps text-label-caps uppercase text-primary-container tracking-widest">Career</span></div>
              <h1 className="font-display-hero text-[40px] md:text-[56px] leading-[1.08] text-text-heading tracking-tight mt-space-sm">Work with us.</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-space-md">At Nutraciti International, we believe that personal care should be a thoughtful combination of nature, innovation, quality and trust. If you share these values, we would like to hear from you.</p>
            </div>
          </div>
        </section>
        <section className="w-full">
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
            <div className="max-w-2xl bg-surface-card border border-border-subtle rounded-xl p-space-lg">
              <h2 className="font-headline-sm text-headline-sm text-text-heading">Current openings</h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-2">There are no open positions listed right now. Send your CV and a short note about the role you are interested in, and we will get in touch when a suitable opening comes up.</p>
              <a href="mailto:info@nutraciti.com?subject=Career%20enquiry" className="mt-space-md inline-flex items-center gap-2 px-space-lg py-3 rounded-lg bg-gradient-to-r from-gold to-bronze text-on-primary font-button-text text-button-text uppercase tracking-widest hover:opacity-90 transition-opacity"><span className="material-symbols-outlined text-[18px]">mail</span>Email info@nutraciti.com</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

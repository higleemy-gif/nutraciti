import ContentPage from "@/components/content/ContentPage";
import ContactForm from "@/components/content/ContactForm";
import XLogo from "@/components/icons/XLogo";
import { EMAIL, MALAYSIA_OFFICE, OFFICE_ADDRESS, PHONE_DISPLAY, PHONE_TEL, SOCIAL_LINKS } from "@/lib/brand";
import { getProductBySlug } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Nutraciti | Customer Care",
  description: "Contact Nutraciti International for help with orders, products and returns. Email info@nutraciti.com or call +91 93285 45694.",
  path: "/contact",
});

// Contact page (guide 11). Waiting for the owner, so not shown yet: response time,
// support hours, WhatsApp number and the Grievance Officer's name and contact details.
export default function ContactPage({ searchParams }: { searchParams: { product?: string | string[] } }) {
  const slug = typeof searchParams.product === "string" ? searchParams.product : undefined;
  const product = slug ? getProductBySlug(slug) : undefined;
  return (
    <ContentPage title="Contact us" intro={<p>Questions about an order, a product or a return? Write to us and we will get back to you.</p>}>
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-space-xl items-start">
        <div className="space-y-space-lg">
          <ul className="space-y-space-sm font-body-md text-body-md text-on-surface-variant">
            <li className="flex items-center gap-3"><span aria-hidden="true" className="material-symbols-outlined text-[20px] text-primary-container">mail</span><span><span className="font-semibold text-text-heading">Email:</span> <a href={`mailto:${EMAIL}`} className="hover:text-primary transition-colors">{EMAIL}</a></span></li>
            <li className="flex items-center gap-3"><span aria-hidden="true" className="material-symbols-outlined text-[20px] text-primary-container">call</span><span><span className="font-semibold text-text-heading">Phone:</span> <a href={`tel:${PHONE_TEL}`} className="hover:text-primary transition-colors">{PHONE_DISPLAY}</a></span></li>
            <li className="flex items-start gap-3"><span aria-hidden="true" className="material-symbols-outlined text-[20px] text-primary-container mt-0.5">location_on</span><span><span className="font-semibold text-text-heading">Address:</span> <address className="inline not-italic">{OFFICE_ADDRESS}</address></span></li>
            <li className="flex items-start gap-3"><span aria-hidden="true" className="material-symbols-outlined text-[20px] text-primary-container mt-0.5">location_on</span><span><span className="font-semibold text-text-heading">Malaysia office:</span> <address className="inline not-italic">{MALAYSIA_OFFICE}</address></span></li>
          </ul>
          {SOCIAL_LINKS.length > 0 ? (
            <div>
              <h2 className="font-label-caps text-label-caps uppercase tracking-widest text-primary-container">Follow us</h2>
              <ul className="mt-space-sm space-y-space-xs">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">{s.name === "X" ? <XLogo className="w-[14px] h-[14px]" /> : null}{s.handle}</a></li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <ContactForm
          initialTopic={product ? "Product" : undefined}
          initialMessage={product ? `I would like to know more about ${product.name}.` : undefined}
        />
      </div>
    </ContentPage>
  );
}

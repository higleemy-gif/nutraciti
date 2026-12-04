import Logo from "@/components/Logo";
import XLogo from "@/components/icons/XLogo";
import CurrentYear from "@/components/home/CurrentYear";
import { BRAND_NAME, EMAIL, FOOTER_TAGLINE, MALAYSIA_OFFICE, OFFICE_ADDRESS, PHONE_DISPLAY, PHONE_TEL, SATELLITE_ADDRESS, SOCIAL_LINKS } from "@/lib/brand";

// Footer copy from guide 5.4. Left out until the owner confirms them or they are built:
// Track Your Order (no order system yet), the newsletter form (no email provider is
// connected, so it could not really subscribe anyone), GSTIN, payment icons (ordering
// is closed), and Instagram, Facebook and YouTube links (handles unconfirmed).
const COLUMNS = [
  { title: "Shop", links: [{ label: "All Products", href: "/shop" }, { label: "Skin Care", href: "/shop?category=skin-care" }, { label: "Hair Care", href: "/shop?category=hair-care" }] },
  { title: "Company", links: [{ label: "About Us", href: "/about" }, { label: "Contact Us", href: "/contact" }, { label: "Careers", href: "/career" }] },
  { title: "Help", links: [{ label: "Shipping Policy", href: "/shipping-policy" }, { label: "Returns and Refunds", href: "/returns" }, { label: "FAQs", href: "/faqs" }] },
  { title: "Legal", links: [{ label: "Privacy Policy", href: "/privacy-policy" }, { label: "Terms and Conditions", href: "/terms" }] },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full bg-text-heading text-background-base border-t border-border-subtle/20">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter mb-space-xl">
          <div className="lg:col-span-2 space-y-space-md">
            <Logo variant="footer" />
            <div>
              <p className="font-headline-sm text-[18px] text-background-base">{BRAND_NAME}</p>
              <p className="font-body-sm text-body-sm text-outline-variant max-w-sm mt-1">{FOOTER_TAGLINE}</p>
            </div>
            <div className="space-y-space-xs font-body-sm text-body-sm text-outline-variant">
              <p>
                <a href={`mailto:${EMAIL}`} className="hover:text-surface transition-colors">{EMAIL}</a>
                <span aria-hidden="true"> | </span>
                <a href={`tel:${PHONE_TEL}`} className="hover:text-surface transition-colors">{PHONE_DISPLAY}</a>
              </p>
              <address className="not-italic">{OFFICE_ADDRESS}</address>
              <address className="not-italic">{SATELLITE_ADDRESS}</address>
              <address className="not-italic"><span className="text-primary-container">Malaysia office:</span> {MALAYSIA_OFFICE}</address>
            </div>
            {SOCIAL_LINKS.length > 0 ? (
              <div>
                <h2 className="font-label-caps text-label-caps uppercase tracking-widest text-primary-container">Follow us</h2>
                <ul className="flex items-center gap-space-sm pt-space-xs">
                  {SOCIAL_LINKS.map((s) => (
                    <li key={s.name}>
                      <a aria-label={`Nutraciti on ${s.name}`} href={s.url} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-outline-variant/30 flex items-center justify-center text-outline-variant hover:text-primary-container hover:border-primary-container transition-colors">
                        {s.name === "X" ? <XLogo className="w-[13px] h-[13px]" /> : <span className="font-label-caps text-[10px]">{s.name.slice(0, 2)}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          {COLUMNS.map((c) => (
            <div key={c.title} className="space-y-space-md">
              <h2 className="font-label-caps text-label-caps uppercase tracking-widest text-primary-container">{c.title}</h2>
              <ul className="space-y-space-xs">
                {c.links.map((l) => (
                  <li key={l.href} className="py-0.5"><a className="font-body-sm text-body-sm text-outline-variant hover:text-surface transition-colors" href={l.href}>{l.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-space-lg border-t border-border-subtle/10 flex flex-col md:flex-row items-center justify-between gap-space-md">
          <p className="font-mono-clinical text-mono-clinical text-outline-variant text-center md:text-left">&copy; <CurrentYear initial={year} /> {BRAND_NAME}. All rights reserved.</p>
          <p className="font-mono-clinical text-mono-clinical text-outline-variant">Made in India</p>
        </div>
      </div>
    </footer>
  );
}

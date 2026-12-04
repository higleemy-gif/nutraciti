import ContentPage, { PolicyBody, PolicySection, linkClass } from "@/components/content/ContentPage";
import { BRAND_NAME, EMAIL, PHONE_DISPLAY, PHONE_TEL, SITE_DOMAIN } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms and Conditions | Nutraciti",
  description: "The terms for using the Nutraciti website and placing orders.",
  path: "/terms",
});

// Draft from guide 12.4, for legal review before publishing.
// Pending owner decisions: the courts with jurisdiction (the guide suggests Ahmedabad),
// and whether Cash on Delivery is offered. Sign-in is not available yet, so the
// accounts clause does not name the sign-in methods.
export default function TermsPage() {
  return (
    <ContentPage title="Terms and Conditions" lastUpdated="4 December 2026">
      <PolicyBody>
        <PolicySection title="About these terms">
          <p>By using {SITE_DOMAIN} or placing an order, you agree to these terms. {BRAND_NAME} (&ldquo;we&rdquo;) operates the website.</p>
        </PolicySection>
        <PolicySection title="Products and information">
          <p>We take care to describe products accurately. Colours and packaging in images may vary slightly. Our products are for external use only unless stated, and results vary from person to person. Please read the label and do a patch test before first use. If you have a skin condition or allergy, speak to a doctor first.</p>
        </PolicySection>
        <PolicySection title="Prices">
          <p>All prices are in Indian rupees and are the Maximum Retail Price inclusive of all taxes unless stated. We may correct pricing errors and cancel affected orders with a full refund.</p>
        </PolicySection>
        <PolicySection title="Orders">
          <p>An order is accepted when we confirm it by email or SMS. We may refuse or cancel an order, for example because of stock or suspected fraud, and will refund any payment made.</p>
        </PolicySection>
        <PolicySection title="Payments">
          <p>We accept the payment methods shown when you order. Online payments are processed by Razorpay.</p>
        </PolicySection>
        <PolicySection title="Shipping, returns and refunds">
          <p>Governed by our <a href="/shipping-policy" className={linkClass}>Shipping Policy</a> and our <a href="/returns" className={linkClass}>Returns and Refunds</a> page.</p>
        </PolicySection>
        <PolicySection title="Accounts">
          <p>If you create an account, keep your login details safe. You are responsible for activity under your account.</p>
        </PolicySection>
        <PolicySection title="Reviews">
          <p>Reviews must be honest and based on your own use. We may remove reviews that are false, abusive or unrelated to the product.</p>
        </PolicySection>
        <PolicySection title="Intellectual property">
          <p>Text, images, logos and designs on this site belong to {BRAND_NAME} or its licensors and may not be copied without permission.</p>
        </PolicySection>
        <PolicySection title="Liability">
          <p>To the extent allowed by law, we are not liable for indirect or consequential loss. Nothing here limits your rights under Indian consumer law.</p>
        </PolicySection>
        <PolicySection title="Governing law">
          <p>These terms are governed by the laws of India.</p>
        </PolicySection>
        <PolicySection title="Contact">
          <p><a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a> | <a href={`tel:${PHONE_TEL}`} className={linkClass}>{PHONE_DISPLAY}</a></p>
        </PolicySection>
      </PolicyBody>
    </ContentPage>
  );
}

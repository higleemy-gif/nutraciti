import ContentPage, { PolicyBody, PolicySection, linkClass } from "@/components/content/ContentPage";
import { BRAND_NAME, EMAIL, OFFICE_ADDRESS, SITE_DOMAIN } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | Nutraciti",
  description: "How Nutraciti International collects, uses and protects your personal information.",
  path: "/privacy-policy",
});

// Draft from guide 12.3, for legal review before publishing.
// Written to match what the site does today: no analytics or advertising tags are
// installed, sign-in is not available, and the icon font loads from Google Fonts.
// Update "Cookies and analytics" before adding any tracking tool.
// Pending owner decisions: retention period, Grievance Officer details, and the legal
// adviser's wording for the rights section.
export default function PrivacyPolicyPage() {
  return (
    <ContentPage title="Privacy Policy" lastUpdated="4 December 2026">
      <PolicyBody>
        <PolicySection title="Who we are">
          <p>{BRAND_NAME}, {OFFICE_ADDRESS}, operates {SITE_DOMAIN}.</p>
        </PolicySection>
        <PolicySection title="What we collect">
          <p>When you contact us or place an order: your name, phone number, email address, delivery address, order details and the messages you send us.</p>
          <p>When you visit the site, our servers record basic technical data such as your IP address, browser type and the pages you open.</p>
        </PolicySection>
        <PolicySection title="How we use it">
          <p>To process and deliver orders, send order updates, provide customer support, prevent fraud, meet legal duties, and, only with your consent, send marketing emails or messages.</p>
        </PolicySection>
        <PolicySection title="Payments">
          <p>Online payments are processed by Razorpay. We do not see or store your card, UPI or bank details.</p>
        </PolicySection>
        <PolicySection title="Cookies and analytics">
          <p>We do not use analytics or advertising cookies at present. If we add them, we will update this policy first. Some icons on this site are loaded from Google Fonts, which receives your IP address when a page loads. You can manage cookies in your browser settings.</p>
        </PolicySection>
        <PolicySection title="Who we share it with">
          <p>Courier partners, payment provider, email and SMS providers, and analytics providers, only as needed to run the store. We do not sell your personal data.</p>
        </PolicySection>
        <PolicySection title="How long we keep it">
          <p>For as long as needed for the purposes above and to meet legal and tax requirements.</p>
        </PolicySection>
        <PolicySection title="Your rights">
          <p>You can ask us to access, correct or delete your personal data, or withdraw consent to marketing, by writing to <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>. These rights follow applicable Indian law, including the Digital Personal Data Protection Act, 2023.</p>
        </PolicySection>
        <PolicySection title="Security">
          <p>We use reasonable safeguards to protect your information. No online service can be completely secure.</p>
        </PolicySection>
        <PolicySection title="Children">
          <p>Our website is not meant for children under 18, and we do not knowingly collect their data.</p>
        </PolicySection>
        <PolicySection title="Changes">
          <p>We may update this policy. The date of the latest update is shown at the top of this page.</p>
        </PolicySection>
      </PolicyBody>
    </ContentPage>
  );
}

import ContentPage, { PolicyBody, PolicySection, linkClass } from "@/components/content/ContentPage";
import { EMAIL, ORDERING_CLOSED_TEXT, PHONE_DISPLAY, PHONE_TEL } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQs | Nutraciti",
  description: "Answers about Nutraciti products, orders, delivery, returns and payments.",
  path: "/faqs",
});

// FAQs from guide 13. Held back until the owner confirms the terms they depend on, so
// that the answers match the policy pages: delivery time, Cash on Delivery, payment
// methods enabled in Razorpay, and order tracking (no order system yet).
// The sunscreen answer matches the directions on the sunscreen product page; both
// should be checked against the pack label.
export default function FaqsPage() {
  return (
    <ContentPage title="Frequently asked questions">
      <PolicyBody>
        <PolicySection title="Where are Nutraciti products made?">
          <p>Nutraciti products are made in India, in a facility certified to ISO 9001:2015, ISO 22716 and WHO-GMP, with U.S. FDA registration for cosmetics.</p>
        </PolicySection>
        <PolicySection title="Are the products suitable for sensitive skin?">
          <p>Everyone&apos;s skin is different. Please do a patch test before first use, and speak to a doctor or dermatologist if you have sensitive skin, a skin condition or known allergies.</p>
        </PolicySection>
        <PolicySection title="How do I do a patch test?">
          <p>Apply a small amount to the inner forearm or behind the ear. Wait 24 hours. If you see redness, itching or irritation, do not use the product.</p>
        </PolicySection>
        <PolicySection title="How long will it take to see results?">
          <p>Skin and hair respond differently, so results vary from person to person. Use each product as directed on its label and page, regularly and over time.</p>
        </PolicySection>
        <PolicySection title="Can I use more than one Nutraciti product together?">
          <p>Many people use a serum, night cream and sunscreen in one routine. Follow each product&apos;s directions, and introduce new products one at a time. If you are unsure, ask a dermatologist.</p>
        </PolicySection>
        <PolicySection title="How often should I reapply sunscreen?">
          <p>Apply generously 15 minutes before going out and reapply every 2 to 3 hours when outdoors, and after swimming or heavy sweating.</p>
        </PolicySection>
        <PolicySection title="Can I order online?">
          <p>{ORDERING_CLOSED_TEXT} Use the enquiry button on any product page, or write to <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>.</p>
        </PolicySection>
        <PolicySection title="What is your return policy?">
          <p>See <a href="/returns" className={linkClass}>Returns and Refunds</a>.</p>
        </PolicySection>
        <PolicySection title="How do I contact you?">
          <p>Email <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a> or call <a href={`tel:${PHONE_TEL}`} className={linkClass}>{PHONE_DISPLAY}</a>. You can also use our <a href="/contact" className={linkClass}>contact page</a>.</p>
        </PolicySection>
      </PolicyBody>
    </ContentPage>
  );
}

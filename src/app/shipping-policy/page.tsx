import ContentPage, { PolicyBody, PolicySection, linkClass } from "@/components/content/ContentPage";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Shipping Policy | Nutraciti",
  description: "Delivery areas, timelines and charges for Nutraciti orders.",
  path: "/shipping-policy",
});

// Draft from guide 12.1, for legal review before publishing.
// Pending owner decisions, deliberately not stated yet: order processing time, standard
// and express delivery times, delivery charges (free-shipping threshold, charge below
// it, express fee), Cash on Delivery availability, limits and fees, courier partner and
// number of delivery attempts, and the window for reporting damaged items.
export default function ShippingPolicyPage() {
  return (
    <ContentPage title="Shipping Policy" lastUpdated="4 December 2026">
      <PolicyBody>
        <PolicySection title="Where we deliver">
          <p>We deliver to serviceable PIN codes across India.</p>
        </PolicySection>
        <PolicySection title="Order processing">
          <p>Orders placed on Sundays and public holidays are processed on the next business day.</p>
        </PolicySection>
        <PolicySection title="Delivery time and charges">
          <p>The delivery time and any delivery charge for your order are confirmed before you pay. Remote locations may take longer.</p>
        </PolicySection>
        <PolicySection title="Tracking">
          <p>When your order ships, we send you the tracking details.</p>
        </PolicySection>
        <PolicySection title="Delivery attempts and address errors">
          <p>Please give a complete and correct address and a working phone number. Orders returned to us because of an incorrect address or no response may be refunded without the delivery charge.</p>
        </PolicySection>
        <PolicySection title="Damaged or wrong item">
          <p>Tell us as soon as possible after delivery at <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a> with your order number and photos of the product and the packaging. We will arrange a replacement or refund.</p>
        </PolicySection>
        <PolicySection title="Contact">
          <p><a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a> | <a href={`tel:${PHONE_TEL}`} className={linkClass}>{PHONE_DISPLAY}</a></p>
        </PolicySection>
      </PolicyBody>
    </ContentPage>
  );
}

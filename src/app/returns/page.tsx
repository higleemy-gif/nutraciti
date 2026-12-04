import ContentPage, { PolicyBody, PolicySection, linkClass } from "@/components/content/ContentPage";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Returns and Refunds | Nutraciti",
  description: "How to return a Nutraciti product and how refunds work.",
  path: "/returns",
});

// Draft from guide 12.2, for legal review before publishing.
// Pending owner decisions, deliberately not stated yet: the return window (the old
// site said 15 days), whether opened personal-care items can be returned, reply time,
// pick-up or self-ship and who pays return shipping, refund time, exchange rules, and
// how Cash on Delivery orders are refunded.
export default function ReturnsPage() {
  return (
    <ContentPage title="Returns and Refunds" lastUpdated="4 December 2026">
      <PolicyBody>
        <PolicySection title="What can be returned">
          <p>Products that are unused, sealed and in their original packaging, and any product that arrives damaged, defective or incorrect.</p>
        </PolicySection>
        <PolicySection title="What cannot be returned">
          <p>Items marked non-returnable on the product page.</p>
        </PolicySection>
        <PolicySection title="How to request a return">
          <p>Email <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a> with your order number and, for damaged or incorrect items, photos. We will reply with the next steps.</p>
        </PolicySection>
        <PolicySection title="Refunds">
          <p>Once we receive and check the product, we refund the amount to your original payment method. Your bank or payment provider may take additional time to show the credit.</p>
        </PolicySection>
        <PolicySection title="Cancellations">
          <p>You can cancel an order before it ships by emailing us. After it ships, please use the return process.</p>
        </PolicySection>
        <PolicySection title="Contact">
          <p><a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a> | <a href={`tel:${PHONE_TEL}`} className={linkClass}>{PHONE_DISPLAY}</a></p>
        </PolicySection>
      </PolicyBody>
    </ContentPage>
  );
}

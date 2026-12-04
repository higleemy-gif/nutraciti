import ContentPage from "@/components/content/ContentPage";
import { ORDERING_CLOSED_TEXT } from "@/lib/brand";

// Shown on the cart, wishlist and sign-in pages while online ordering is closed.
// These pages used to show a pre-filled demo cart, a pre-applied SAVE20 discount and
// an OTP screen that accepted any code (guide 14.1). They come back when a real cart,
// Razorpay checkout and sign-in are built.
export default function OrderingClosed({ title, message }: { title: string; message: string }) {
  return (
    <ContentPage title={title}>
      <div className="max-w-2xl bg-surface-card border border-border-subtle rounded-xl p-space-lg">
        <p className="font-body-lg text-body-lg text-text-heading">{message}</p>
        <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">{ORDERING_CLOSED_TEXT}</p>
        <div className="flex flex-wrap gap-space-sm mt-space-lg">
          <a href="/shop" className="px-space-lg py-3 rounded bg-gradient-gold-end text-on-primary font-button-text text-button-text uppercase tracking-widest hover:bg-primary-container transition-colors">Continue shopping</a>
          <a href="/contact" className="px-space-lg py-3 rounded border border-bronze text-bronze font-button-text text-button-text uppercase tracking-widest hover:bg-surface-container transition-colors">Contact us</a>
        </div>
      </div>
    </ContentPage>
  );
}

import { NO_REVIEWS_TEXT } from "@/lib/badges";

// Reviews are shown only when they are real post-purchase reviews. Until the review
// system exists, every product shows this message and no sample reviews.
export default function ReviewsSection() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="max-w-[1360px] mx-auto w-full px-margin-mobile md:px-margin py-space-xl scroll-mt-28">
      <div className="max-w-3xl space-y-space-xs">
        <span className="font-label-caps text-label-caps tracking-widest uppercase text-primary font-semibold">Customer reviews</span>
        <h2 id="reviews-heading" className="font-headline-lg text-headline-lg text-text-heading">Reviews</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">{NO_REVIEWS_TEXT}</p>
      </div>
    </section>
  );
}

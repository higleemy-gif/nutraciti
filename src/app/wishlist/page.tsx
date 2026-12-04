import OrderingClosed from "@/components/content/OrderingClosed";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Your Wishlist | Nutraciti",
  description: "Products you have saved on Nutraciti.",
  path: "/wishlist",
  noindex: true,
});

export default function WishlistPage() {
  return <OrderingClosed title="Your wishlist" message="Saving products to a wishlist is not available yet." />;
}

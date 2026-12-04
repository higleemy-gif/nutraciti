import OrderingClosed from "@/components/content/OrderingClosed";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Your Cart | Nutraciti",
  description: "Your Nutraciti cart.",
  path: "/cart",
  noindex: true,
});

export default function CartPage() {
  return <OrderingClosed title="Your cart" message="Your cart is empty." />;
}

import OrderingClosed from "@/components/content/OrderingClosed";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sign in | Nutraciti",
  description: "Sign in to your Nutraciti account.",
  path: "/login",
  noindex: true,
});

// The previous sign-in screen was a prototype: it sent no OTP, accepted any code and
// handed out a WELCOME200 coupon. When phone OTP and Google sign-in are wired to
// Supabase, use the guide 14.5 copy ("Sign in or create an account").
export default function LoginPage() {
  return <OrderingClosed title="Sign in" message="Customer accounts are not available yet." />;
}

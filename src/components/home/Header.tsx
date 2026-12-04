import Logo from "@/components/Logo";
import SearchBox from "@/components/home/SearchBox";
import { DesktopNav, MobileNav } from "@/components/home/SiteNav";

// The wishlist, cart and account icons are hidden while online ordering is closed:
// they led to a pre-filled demo cart and a sign-in that did not work (guide 14.1).
// Add them back, with a cart count from the real cart, when checkout is built.
export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full shadow-[0_4px_24px_rgba(126,83,30,0.08)]">
      <div className="relative bg-background-base/95 backdrop-blur-md border-b border-border-subtle">
        <div className="h-20 max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-gutter">
          <div className="flex items-center flex-1 min-w-0"><Logo variant="navbar" /></div>
          <DesktopNav />
          <div className="flex items-center gap-space-xs text-on-surface flex-1 justify-end">
            <SearchBox />
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}

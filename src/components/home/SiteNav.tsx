"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Main menu from guide 5.2. Collections, Ingredients, Skin Quiz and Blog come back
// only when each page exists.
export const NAV = [
  { label: "Shop", href: "/shop" },
  { label: "Skin Care", href: "/shop?category=skin-care" },
  { label: "Hair Care", href: "/shop?category=hair-care" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

function isCurrent(href: string, pathname: string): boolean {
  if (href === "/shop") return pathname === "/shop" || pathname.startsWith("/products/");
  if (href.includes("?")) return false;
  return pathname === href;
}

export function DesktopNav() {
  const pathname = usePathname() ?? "";
  return (
    <nav aria-label="Main" className="hidden lg:flex items-center gap-space-lg flex-none">
      {NAV.map((n) => {
        const current = isCurrent(n.href, pathname);
        return (
          <a
            key={n.href}
            href={n.href}
            aria-current={current ? "page" : undefined}
            className={`font-label-caps text-label-caps uppercase whitespace-nowrap border-b-2 pb-1 transition-colors ${current ? "text-primary font-bold border-primary-container" : "text-on-surface-variant hover:text-on-surface border-transparent"}`}
          >
            {n.label}
          </a>
        );
      })}
    </nav>
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "";
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:text-primary hover:bg-surface-container transition-colors"
      >
        <span aria-hidden="true" className="material-symbols-outlined text-[24px]">{open ? "close" : "menu"}</span>
      </button>
      {open ? (
        <nav id="mobile-menu" aria-label="Main" className="absolute left-0 right-0 top-20 bg-background-base border-b border-border-subtle shadow-[0_8px_24px_rgba(126,83,30,0.12)]">
          <ul className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-sm">
            {NAV.map((n) => {
              const current = isCurrent(n.href, pathname);
              return (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "page" : undefined}
                    className={`block py-3 border-b border-border-subtle/60 last:border-b-0 font-label-caps text-label-caps uppercase tracking-wider ${current ? "text-primary font-bold" : "text-on-surface-variant"}`}
                  >
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}

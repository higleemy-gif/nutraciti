import XLogo from "@/components/icons/XLogo";
import { SOCIAL_LINKS } from "@/lib/brand";

// Replaces the Instagram grid (guide 6.6): no follower count and no placeholder tiles,
// only real social links. Hidden if none are configured.
export default function FollowNutraciti() {
  if (SOCIAL_LINKS.length === 0) return null;
  return (
    <section aria-labelledby="follow-heading" className="w-full py-space-lg bg-surface-card border-t border-border-subtle">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col sm:flex-row items-center justify-between gap-space-md">
        <h2 id="follow-heading" className="font-headline-sm text-headline-sm text-text-heading">Follow Nutraciti</h2>
        <ul className="flex flex-wrap items-center gap-space-sm">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-space-md py-space-sm border border-secondary text-secondary rounded font-button-text text-button-text tracking-wider hover:bg-surface-container hover:text-primary transition-colors">
                {s.name === "X" ? <XLogo className="w-[14px] h-[14px]" /> : null}
                {s.handle}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { AFFILIATE_REL, buildAffiliateUrl } from "@/lib/affiliate";
import { site } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

/** Button to the full tree jewellery selection on Amazon (SiteStripe link in site.amazonShopAll). */
export function ShopAllButton({
  label = "Check all tree jewellery on Amazon",
  variant = "solid",
  className = "",
}: {
  label?: string;
  variant?: "solid" | "outline" | "light";
  className?: string;
}) {
  const href = buildAffiliateUrl(site.amazonShopAll);
  if (!href) return null;

  const styles = {
    solid:
      "inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-cream shadow-[0_16px_32px_-18px_rgba(47,79,25,0.9)] transition-colors duration-300 hover:bg-moss",
    outline:
      "inline-flex items-center justify-center gap-2 rounded-full border border-forest/70 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-forest transition-colors duration-300 hover:bg-forest hover:text-cream",
    light:
      "inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-moss transition-colors duration-300 hover:bg-gold-light",
  }[variant];

  return (
    <a href={href} target="_blank" rel={AFFILIATE_REL} className={`${styles} ${className}`}>
      {label}
      <ArrowUpRight className="h-3.5 w-3.5" />
      <span className="sr-only">(opens Amazon in a new tab)</span>
    </a>
  );
}

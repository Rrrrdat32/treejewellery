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
  variant?: "solid" | "outline" | "light" | "gold";
  className?: string;
}) {
  const href = buildAffiliateUrl(site.amazonShopAll);
  if (!href) return null;

  const styles = {
    solid: "bg-forest px-6 py-3.5 text-sm text-cream hover:bg-moss",
    outline: "border border-forest/40 px-4 py-2 text-[13px] text-forest hover:border-forest hover:bg-forest hover:text-cream",
    light: "bg-cream px-6 py-3.5 text-sm text-moss hover:bg-white",
    gold: "bg-gold px-6 py-3.5 text-sm text-moss hover:bg-gold-light",
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel={AFFILIATE_REL}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-colors duration-300 ${styles} ${className}`}
    >
      {label}
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/10 transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
      <span className="sr-only">(opens Amazon in a new tab)</span>
    </a>
  );
}

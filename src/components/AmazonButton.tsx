import { AFFILIATE_REL, buildAffiliateUrl } from "@/lib/affiliate";
import { ArrowUpRight } from "./Icons";

/**
 * "View on Amazon" call to action. Until a SiteStripe link is pasted into the product
 * (or if the link is not an amazon.com / amzn.to / link.amazon URL), it shows a calm
 * "link coming soon" state instead of an outbound link.
 */
export function AmazonButton({
  url,
  label = "View on Amazon",
  variant = "solid",
  className = "",
}: {
  url?: string;
  label?: string;
  variant?: "solid" | "outline" | "link";
  className?: string;
}) {
  const href = buildAffiliateUrl(url);

  if (!href) {
    const pending = {
      solid:
        "inline-flex items-center justify-center gap-2 rounded-full border border-dashed border-ink/25 px-7 py-4 text-xs uppercase tracking-[0.2em] text-ink/45",
      outline:
        "inline-flex items-center justify-center gap-2 rounded-full border border-dashed border-ink/25 px-6 py-3 text-xs uppercase tracking-[0.2em] text-ink/45",
      link: "inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink/40",
    }[variant];
    return (
      <span aria-disabled="true" title="The Amazon link for this piece is being added" className={`${pending} ${className}`}>
        Amazon link coming soon
      </span>
    );
  }

  const styles = {
    solid:
      "inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-cream transition-colors duration-300 hover:bg-moss",
    outline:
      "inline-flex items-center justify-center gap-2 rounded-full border border-forest/70 px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-forest transition-colors duration-300 hover:bg-forest hover:text-cream",
    link: "inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-forest transition-colors hover:text-bark",
  }[variant];

  return (
    <a href={href} target="_blank" rel={AFFILIATE_REL} className={`${styles} ${className}`}>
      {label}
      <ArrowUpRight className="h-3.5 w-3.5" />
      <span className="sr-only">(opens Amazon in a new tab)</span>
    </a>
  );
}

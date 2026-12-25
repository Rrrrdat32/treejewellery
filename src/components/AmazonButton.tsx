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
      solid: "rounded-full border border-dashed border-bark/30 px-6 py-3.5 text-sm",
      outline: "rounded-full border border-dashed border-bark/30 px-5 py-2.5 text-sm",
      link: "text-xs",
    }[variant];
    return (
      <span
        aria-disabled="true"
        title="The Amazon link for this piece is being added"
        className={`inline-flex items-center justify-center gap-2 text-bark/60 ${pending} ${className}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        Amazon link coming soon
      </span>
    );
  }

  const styles = {
    solid: "rounded-full bg-forest px-6 py-3.5 text-sm text-cream hover:bg-moss",
    outline: "rounded-full border border-forest/40 px-5 py-2.5 text-sm text-forest hover:bg-forest hover:text-cream",
    link: "text-sm text-forest hover:text-bark",
  }[variant];

  return (
    <a href={href} target="_blank" rel={AFFILIATE_REL} className={`inline-flex items-center justify-center gap-2 font-medium transition-colors duration-300 ${styles} ${className}`}>
      {label}
      <ArrowUpRight className="h-3.5 w-3.5" />
      <span className="sr-only">(opens Amazon in a new tab)</span>
    </a>
  );
}

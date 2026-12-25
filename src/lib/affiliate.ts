/**
 * Amazon affiliate link helpers.
 * Links are pasted manually from Amazon Associates SiteStripe. Nothing here
 * logs in to Amazon, scrapes Amazon or calls PA-API / Creators API.
 */

const ALLOWED_HOSTS = new Set([
  "amazon.com",
  "www.amazon.com",
  "smile.amazon.com",
  "amzn.to",
  "link.amazon",
]);

export const AFFILIATE_REL = "nofollow sponsored noopener noreferrer";

/** True for https links on amazon.com, amzn.to or link.amazon (SiteStripe short links). */
export function isValidAffiliateUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && ALLOWED_HOSTS.has(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function storeId(): string {
  return (process.env.NEXT_PUBLIC_AMAZON_STORE_ID || process.env.NEXT_PUBLIC_AMAZON_TAG || "").trim();
}

/**
 * Returns the final outbound URL, or null while a product is still a placeholder
 * (no link yet) or the link is not an allowed Amazon URL.
 * Full amazon.com links get ?tag=<store id> when NEXT_PUBLIC_AMAZON_STORE_ID is set;
 * amzn.to and link.amazon short links already carry the tag and are left untouched.
 */
export function buildAffiliateUrl(url?: string | null): string | null {
  if (!url || !isValidAffiliateUrl(url)) return null;
  const u = new URL(url);
  const tag = storeId();
  if (tag && !["amzn.to", "link.amazon"].includes(u.hostname.toLowerCase()) && !u.searchParams.has("tag")) {
    u.searchParams.set("tag", tag);
  }
  return u.toString();
}

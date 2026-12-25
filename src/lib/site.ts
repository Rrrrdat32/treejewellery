const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || "";

export const site = {
  name: "Tree Jewels",
  domain: "TreeJewellery.com",
  tagline: "Nature-crafted jewelry and heirloom gifts, chosen with care.",
  description:
    "Tree Jewels is a curated editorial guide to tree of life pendants, botanical lockets and heirloom necklaces, thoughtful gifts under $100, jewelry organizers and the care essentials that keep every piece beautiful.",
  // Production always uses the custom domain; previews use their own Vercel URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_ENV === "production"
      ? "https://www.treejewellery.com"
      : vercelHost
        ? `https://${vercelHost}`
        : "http://localhost:3000"),
  group: {
    name: "Ofaba",
    domain: "Ofaba.com",
    url: "https://www.ofaba.com",
    contactUrl: "https://www.ofaba.com/contact",
  },
  /** SiteStripe link to the full tree jewellery selection on Amazon. */
  amazonShopAll: "https://link.amazon/B0bmgTGkE",
  logos: {
    full: "/images/tree-jewellery-logo.png",
    light: "/images/tree-jewellery-logo-light.png",
    dark: "/images/tree-jewellery-logo-dark.png",
    mark: "/images/tree-jewellery-logo-mark.png",
  },
};

export const AMAZON_DISCLOSURE =
  "As an Amazon Associate I earn from qualifying purchases.";

export const mainNav = [
  { href: "/category/nature-tree-pendants", label: "Pendants" },
  { href: "/category/gifts-under-100", label: "Gifts" },
  { href: "/category/organizers-travel", label: "Organizers" },
  { href: "/category/care-storage", label: "Care" },
  { href: "/guides", label: "Guides" },
];

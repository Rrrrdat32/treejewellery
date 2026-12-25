import type { CategorySlug } from "./categories";
import { isValidAffiliateUrl } from "@/lib/affiliate";

export type PriceTier = "Under $25" | "Under $50" | "Under $100" | "$100+";
export type Badge = "Editor's Pick" | "Gift Idea" | "Heirloom Pick" | "Travel Pick";

export interface Product {
  slug: string;
  title: string;
  category: CategorySlug;
  /** Extra categories the product also appears in (filters and category pages). */
  secondaryCategories?: CategorySlug[];
  /** Approximate tier only. Never show a fixed Amazon price on the site. */
  priceTier: PriceTier;
  badge?: Badge;
  /** Secure, compact pieces for travel. */
  travel?: boolean;
  /** One or two sentence editorial note shown on cards. */
  note: string;
  stylingNotes: string;
  whoFor: string;
  careTip: string;
  /**
   * Paste the SiteStripe link here (https://www.amazon.com/..., https://amzn.to/... or https://link.amazon/...).
   * Until it is added, the product shows an "Amazon link coming soon" placeholder instead of a button.
   */
  amazonUrl?: string;
  /** Optional image (a file in /public/images/products or a SiteStripe image URL). */
  image?: { src: string; alt: string };
  featured?: boolean;
  /** ISO date, used by the "Newest" sort. */
  addedAt: string;
}

// Starter selection: replace the notes and add amazonUrl (and an image) as each SiteStripe link is collected.
export const products: Product[] = [
  {
    slug: "tree-of-life-pendant-necklace",
    title: "Sterling Silver Tree of Life Pendant Necklace",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Editor's Pick",
    note: "An openwork tree of life in a round frame, branches and roots joined in one continuous circle.",
    stylingNotes:
      "Wear it alone on an 18 inch chain over a plain crew neck, or shorten it to sit inside an open collar. The round frame keeps the branches from catching on knitwear.",
    whoFor:
      "Anyone marking a new chapter, and a thoughtful gift for a mother, sister or friend who loves nature.",
    careTip:
      "Polish the branches with a soft cloth and store it flat in its own pouch so the openwork does not bend.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    featured: true,
    addedAt: "2026-12-24",
  },
  {
    slug: "botanical-locket-necklace",
    title: "Engraved Botanical Locket Necklace",
    category: "nature-tree-pendants",
    priceTier: "Under $50",
    badge: "Heirloom Pick",
    note: "An oval locket engraved with fern and leaf details that opens to hold two small photos.",
    stylingNotes:
      "A locket reads best a little longer: try 20 inches over a blouse or a fine knit, alone or with one short chain above it.",
    whoFor:
      "Someone who keeps photos close, and a keepsake gift for weddings, new parents or remembrance.",
    careTip:
      "Keep the inside dry, and open the hinge gently with a fingernail rather than a tool.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-23",
  },
  {
    slug: "pressed-flower-resin-pendant",
    title: "Pressed Flower Resin Pendant",
    category: "nature-tree-pendants",
    priceTier: "Under $25",
    note: "Real pressed petals set in clear resin, so every pendant is slightly different.",
    stylingNotes:
      "A light, colourful piece for spring and summer. Pair it with linen and white cotton, and let it be the only colour at the neckline.",
    whoFor:
      "Flower lovers, gardeners and anyone who likes a piece that is one of a kind.",
    careTip:
      "Keep resin out of direct sunlight for long periods and away from perfume and hand cream.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-22",
  },
  {
    slug: "family-tree-birthstone-necklace",
    title: "Family Tree Birthstone Necklace",
    category: "gifts-under-100",
    secondaryCategories: ["nature-tree-pendants"],
    priceTier: "Under $100",
    badge: "Gift Idea",
    note: "A tree of life pendant with a small birthstone for each member of the family.",
    stylingNotes:
      "Choose a chain length that lets the stones sit just below the collarbone, where they catch the light.",
    whoFor:
      "Mothers and grandmothers: a classic for Mother's Day, birthdays and a new grandchild.",
    careTip:
      "Clean around the stones with a soft, dry brush; avoid ultrasonic cleaners with glued settings.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    featured: true,
    addedAt: "2026-12-21",
  },
  {
    slug: "leaf-charm-bracelet",
    title: "Delicate Leaf Charm Bracelet",
    category: "gifts-under-100",
    priceTier: "Under $25",
    badge: "Gift Idea",
    note: "A fine chain bracelet with small leaf charms that move as you do.",
    stylingNotes:
      "Stack it with a watch or a plain bangle, or wear it alone on a bare wrist in summer.",
    whoFor:
      "An easy gift for a friend, teacher or bridesmaid.",
    careTip:
      "Take it off before washing up or showering to keep the finish bright.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-20",
  },
  {
    slug: "acorn-oak-leaf-earrings",
    title: "Acorn & Oak Leaf Stud Earrings",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    note: "Mismatched studs, an acorn on one ear and an oak leaf on the other.",
    stylingNotes:
      "Wear them with hair tucked back so both shapes show; they pair naturally with a tree of life pendant.",
    whoFor:
      "Autumn lovers and anyone who enjoys a playful, quietly unexpected detail.",
    careTip:
      "Clean the posts with a little rubbing alcohol and keep the pair together in a small pouch.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-19",
  },
  {
    slug: "tree-of-life-gift-set",
    title: "Tree of Life Necklace & Earring Gift Set",
    category: "gifts-under-100",
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "A matching necklace and earrings, boxed and ready to give.",
    stylingNotes:
      "Wear the set together for an occasion, or split it: the earrings alone are an easy everyday pair.",
    whoFor:
      "A last-minute gift that still feels considered: birthdays, holidays and thank-yous.",
    careTip:
      "Keep the gift box: it doubles as storage that keeps the pieces apart.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-18",
  },
  {
    slug: "wooden-tree-jewelry-stand",
    title: "Wooden Tree Jewelry Stand",
    category: "organizers-travel",
    priceTier: "Under $50",
    badge: "Editor's Pick",
    note: "A tree-shaped stand that hangs necklaces and bracelets from its branches, with a dish at the base for rings.",
    stylingNotes:
      "Set it on a dresser or by the mirror so the pieces you wear most are always in view.",
    whoFor:
      "Anyone whose chains end up in a tangle, and a pretty housewarming gift.",
    careTip:
      "Dust the branches with a dry cloth; keep it away from a steamy bathroom to protect the wood.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    featured: true,
    addedAt: "2026-12-17",
  },
  {
    slug: "velvet-travel-jewelry-case",
    title: "Velvet Travel Jewelry Case",
    category: "organizers-travel",
    priceTier: "Under $25",
    badge: "Travel Pick",
    travel: true,
    note: "A compact zip case with ring rolls, earring rows and necklace hooks to keep chains apart.",
    stylingNotes:
      "Small enough for a carry-on or a handbag, with room for a week's worth of pieces.",
    whoFor:
      "Frequent travellers and anyone heading to a wedding or weekend away.",
    careTip:
      "Fasten every chain on its hook before closing so pendants cannot knot together.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-16",
  },
  {
    slug: "ceramic-leaf-ring-dish",
    title: "Ceramic Leaf Ring Dish",
    category: "organizers-travel",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    note: "A small glazed dish shaped like a leaf, for rings and studs by the sink or bedside.",
    stylingNotes:
      "Keep one wherever you take jewelry off: the kitchen sink, the bedside table, the entry shelf.",
    whoFor:
      "Someone who always takes rings off to wash up, and a lovely small gift.",
    careTip:
      "Wipe it clean with a damp cloth; it is not a place to leave pieces wet.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-15",
  },
  {
    slug: "jewelry-polishing-cloth",
    title: "Jewelry Polishing Cloth",
    category: "care-storage",
    secondaryCategories: ["editorial-guides"],
    priceTier: "Under $25",
    badge: "Editor's Pick",
    note: "A two-layer cloth that lifts tarnish from silver and brightens gold.",
    stylingNotes:
      "Use the inner layer to clean and the outer layer to shine; work along the branches rather than across them.",
    whoFor:
      "Every jewelry drawer, especially for sterling silver tree pendants.",
    careTip:
      "Never wash the cloth: the polishing compound is what does the work.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-14",
  },
  {
    slug: "anti-tarnish-pouches",
    title: "Anti-Tarnish Jewelry Pouches",
    category: "care-storage",
    priceTier: "Under $25",
    note: "Soft pouches treated to slow tarnish, one piece to a pouch.",
    stylingNotes:
      "Store each pendant in its own pouch so branches and chains cannot scratch each other.",
    whoFor:
      "Anyone with sterling silver that darkens between wears.",
    careTip:
      "Close the pouch fully and keep it away from humid rooms for the best protection.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-13",
  },
  {
    slug: "gentle-jewelry-cleaner",
    title: "Gentle Jewelry Cleaning Solution",
    category: "care-storage",
    secondaryCategories: ["editorial-guides"],
    priceTier: "Under $25",
    note: "A mild cleaner with a soft brush for the fine openwork of tree and leaf designs.",
    stylingNotes:
      "Brush gently into the gaps between branches, rinse in lukewarm water and pat dry.",
    whoFor:
      "Anyone whose pendants have lost their sparkle in the detail.",
    careTip:
      "Check the label before using it on pearls, opals or resin, which need a damp cloth only.",
    // amazonUrl: "https://amzn.to/...", // paste the SiteStripe link here
    addedAt: "2026-12-12",
  },
];

// Build-time guard: a pasted link must be an allowed Amazon URL.
const invalid = products.filter((p) => p.amazonUrl && !isValidAffiliateUrl(p.amazonUrl));
if (invalid.length) {
  throw new Error(
    `Invalid Amazon affiliate URL for: ${invalid.map((p) => p.slug).join(", ")}. Use https://www.amazon.com/..., https://amzn.to/... or https://link.amazon/... links.`,
  );
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsInCategory(slug: CategorySlug): Product[] {
  return products.filter((p) => p.category === slug || p.secondaryCategories?.includes(slug));
}

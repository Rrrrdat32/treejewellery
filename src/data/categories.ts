export type CategorySlug =
  | "nature-tree-pendants"
  | "gifts-under-100"
  | "organizers-travel"
  | "care-storage"
  | "editorial-guides";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  kicker: string;
  description: string;
  intro: string;
}

export const categories: Category[] = [
  {
    slug: "nature-tree-pendants",
    name: "Nature & Tree Pendants",
    shortName: "Pendants",
    kicker: "Tree of life · Leaves · Botanicals",
    description: "Pendants shaped by branches, leaves and roots, made to be worn close.",
    intro:
      "Tree of life necklaces, leaf and acorn motifs and botanical lockets: pieces with a story to tell, chosen for clean detailing, sturdy bails and chains that sit well.",
  },
  {
    slug: "gifts-under-100",
    name: "Gifts Under $100",
    shortName: "Gifts",
    kicker: "Birthdays · Mothers · Milestones",
    description: "Meaningful, nature-inspired gifts that feel far more special than their price.",
    intro:
      "Family tree necklaces, birthstone pieces and boxed gift sets for birthdays, anniversaries and new beginnings. Each pick sat under $100 when we added it.",
  },
  {
    slug: "organizers-travel",
    name: "Jewelry Organizers & Travel Cases",
    shortName: "Organizers",
    kicker: "Stands · Dishes · Travel cases",
    description: "Keep chains untangled and favourites within reach, at home or away.",
    intro:
      "Tree-shaped stands, ring dishes and compact travel cases that keep every pendant visible, separated and safe.",
  },
  {
    slug: "care-storage",
    name: "Care, Polishing & Storage",
    shortName: "Care",
    kicker: "Cloths · Cleaners · Anti-tarnish",
    description: "The small rituals that keep metal bright and fine detail clear.",
    intro:
      "Tree pendants are full of fine branches and openwork that collect dust and tarnish. A soft cloth, a gentle cleaner and anti-tarnish storage keep the detail crisp for years.",
  },
  {
    slug: "editorial-guides",
    name: "Editorial Guides",
    shortName: "Guides",
    kicker: "Choosing · Gifting · Care",
    description: "Clear, practical guides to choosing, gifting and caring for nature jewelry.",
    intro:
      "Short reads to help you choose well: what a tree of life means, which metal suits everyday wear and how to clean delicate openwork, with the tools that make it easier.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

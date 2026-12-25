export interface GuideSection {
  heading: string;
  body: string[];
}

export interface Guide {
  slug: string;
  title: string;
  label: "Sizing" | "Gifting" | "Care" | "Materials";
  excerpt: string;
  readTime: string;
  sections: GuideSection[];
  relatedProducts: string[];
}

export const guides: Guide[] = [
  {
    slug: "how-to-choose-a-tree-of-life-necklace",
    title: "How to Choose a Tree of Life Necklace",
    label: "Sizing",
    excerpt: "What the symbol means, which size and chain length to pick, and the details that separate a lasting pendant from a flimsy one.",
    readTime: "5 min read",
    sections: [
      {
        heading: "What the tree of life stands for",
        body: [
          "Across many cultures the tree of life joins roots, trunk and branches into one shape: family, growth and the idea that everything is connected. That is why it is such a popular gift for mothers, new beginnings and remembrance.",
          "Some designs show roots and branches meeting in a closed circle, others leave the tree open. Neither is more correct: choose the one whose shape you like.",
        ],
      },
      {
        heading: "Pendant size and chain length",
        body: [
          "A pendant of about 15 to 20 mm is easy to wear every day; 25 mm and above makes more of a statement and suits longer chains.",
          "16 inches sits at the collarbone, 18 inches just below it and 20 inches or more over a high neckline. If you are unsure, 18 inches is the most versatile, especially with an extender.",
        ],
      },
      {
        heading: "Details worth checking",
        body: [
          "Look at the bail, the loop that holds the chain: it should be soldered closed and wide enough to slide freely. Thin, separate branches can bend, so a framed design is sturdier for daily wear.",
          "Check the metal stamp in the listing, such as 925 for sterling silver, and read recent reviews for comments on tarnish and chain strength.",
        ],
      },
    ],
    relatedProducts: ["toupop-tree-of-life-crystal-necklace", "loove-celtic-tree-of-life-necklace", "aniu-inspirational-tree-of-life-necklace"],
  },
  {
    slug: "nature-jewelry-gifts-under-100",
    title: "Nature Jewelry Gifts Under $100",
    label: "Gifting",
    excerpt: "Thoughtful ideas for mothers, friends and milestones, and how to choose when you do not know their style.",
    readTime: "4 min read",
    sections: [
      {
        heading: "Start with the person, not the piece",
        body: [
          "Think about what they already wear: mostly silver or gold, delicate or bold, necklaces or earrings. Matching that is more important than the motif.",
          "If they never wear jewelry, a ring dish or a tree-shaped stand is a safer, still personal, gift.",
        ],
      },
      {
        heading: "Ideas by occasion",
        body: [
          "Mother's Day and new grandchildren: a family tree necklace with birthstones. Birthdays: a leaf bracelet or acorn studs. Weddings and anniversaries: an engraved locket for a photo.",
          "Thank-you gifts for teachers or bridesmaids work best as small, simple pieces in a matching set.",
        ],
      },
      {
        heading: "Make it feel complete",
        body: [
          "Add a polishing cloth or an anti-tarnish pouch: it keeps the gift looking new and shows you thought past the unboxing.",
          "Prices on Amazon change. We list approximate tiers only, so check the current price before you order.",
        ],
      },
    ],
    relatedProducts: ["aniu-tree-of-life-bracelet", "loove-tree-of-life-birthstone-earrings", "onefinity-abalone-heart-tree-of-life-necklace", "mygift-bronze-bird-nest-earring-tree"],
  },
  {
    slug: "jewelry-metals-explained",
    title: "Sterling Silver, Vermeil or Plated? Jewelry Metals Explained",
    label: "Materials",
    excerpt: "What the labels mean, how each metal wears over time and which to choose for sensitive skin.",
    readTime: "5 min read",
    sections: [
      {
        heading: "Sterling silver",
        body: [
          "Marked 925, it is 92.5% silver. It is durable and affordable, and it tarnishes over time, which a polishing cloth removes in seconds. Many people like the soft patina it takes on in the grooves of a tree design.",
        ],
      },
      {
        heading: "Gold vermeil and gold plated",
        body: [
          "Vermeil is a thicker layer of gold over sterling silver, so it lasts longer and the base underneath is still precious metal. Gold plating is a thin layer over a base metal such as brass and wears faster with daily contact.",
          "Both last longest when kept dry and away from perfume and lotion.",
        ],
      },
      {
        heading: "Stainless steel and sensitive skin",
        body: [
          "Surgical stainless steel does not tarnish and suits people who react to cheaper alloys. If you have a nickel allergy, look for listings that say nickel-free or hypoallergenic and read the full material description.",
        ],
      },
    ],
    relatedProducts: ["loove-celtic-tree-of-life-necklace", "helen-de-lete-tree-of-life-open-ring", "oefcan-moss-leaf-open-ring"],
  },
  {
    slug: "how-to-clean-and-store-tree-pendants",
    title: "How to Clean and Store Delicate Tree Pendants",
    label: "Care",
    excerpt: "Openwork branches collect dust and tarnish. A simple routine keeps the detail crisp and the chain free of knots.",
    readTime: "4 min read",
    sections: [
      {
        heading: "A five minute clean",
        body: [
          "Soak the pendant for a few minutes in lukewarm water with a drop of mild cleaner, then work a soft brush gently between the branches. Rinse, pat dry with a lint-free cloth and let it air dry completely before storing.",
          "Finish with a polishing cloth, working along the branches rather than across them so threads do not catch.",
        ],
      },
      {
        heading: "What to avoid",
        body: [
          "Do not use toothpaste, baking soda or paper towels: they scratch. Keep chlorine, hot tubs and perfume away from silver and plated pieces, and check before cleaning pearls, opals or resin, which need a damp cloth only.",
        ],
      },
      {
        heading: "Store it well",
        body: [
          "Keep each pendant in its own anti-tarnish pouch or on a stand, with the clasp fastened so the chain cannot tangle. A small silica gel sachet in the drawer helps in humid rooms.",
          "When travelling, use a case with necklace hooks so pendants stay apart.",
        ],
      },
    ],
    relatedProducts: ["mygift-bronze-bird-nest-earring-tree", "more-less-antler-jewelry-stand", "onefinity-abalone-tree-of-life-bracelet"],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

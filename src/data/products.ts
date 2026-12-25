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
    slug: "toupop-tree-of-life-crystal-necklace",
    title: "TOUPOP Tree of Life Necklace in 925 Sterling Silver with Crystal",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $100",
    badge: "Editor's Pick",
    note: "A Celtic tree of life in 14K gold-plated sterling silver, its roots and branches wrapped around a ring of iridescent crystal that flashes blue and violet.",
    stylingNotes:
      "At about 1 x 0.8 inches the pendant is a gentle statement: let it sit alone on the 18 inch rolo chain over a plain neckline, or use the 2 inch extender to drop it below a crew neck. The gold version warms knitwear in winter; silver and rose gold options suit cooler tones.",
    whoFor:
      "A meaningful gift for a mother, wife, sister or friend marking a fresh start, a birthday or the holidays. It is also offered in silver, rose gold and white gold with blue, purple and turquoise crystal.",
    careTip:
      "Gold plating lasts longest kept dry: take it off before showering or swimming, wipe it with a soft cloth after wear and store it in its own pouch so the crystal ring is not scratched.",
    amazonUrl: "https://link.amazon/B0gM07fHP",
    image: {
      src: "/images/products/toupop-tree-of-life-crystal-necklace.png",
      alt: "TOUPOP gold tree of life pendant necklace with an iridescent crystal ring",
    },
    featured: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "rnivida-tree-of-life-heart-necklace",
    title: "Rnivida Tree of Life Heart Pendant Necklace",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Gift Idea",
    note: "A tree of life framed in an open heart, its leafy branches and twisting roots finished in bright gold tone on a fine curb chain.",
    stylingNotes:
      "The heart outline keeps the branches protected and the shape easy to read from a distance. Wear it alone at the collarbone with a V or scoop neck, or layer it under a longer plain chain. It also comes in silver, and in a round frame for a less romantic look.",
    whoFor:
      "A sweet, affordable gift for a mother, daughter or best friend: birthdays, anniversaries, or a small 'thinking of you'. Family tree lovers will read the roots and branches as a nod to home.",
    careTip:
      "Plated finishes wear with contact: put it on after perfume and lotion, keep it out of water, and polish gently with a dry soft cloth before storing it flat.",
    amazonUrl: "https://link.amazon/B0a9zzfHG",
    image: {
      src: "/images/products/rnivida-tree-of-life-heart-necklace.png",
      alt: "Rnivida gold tree of life pendant necklace inside an open heart",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "loove-celtic-tree-of-life-necklace",
    title: "LOOVE Celtic Tree of Life Pendant Necklace in S925 Sterling Silver",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $100",
    badge: "Heirloom Pick",
    note: "A Celtic tree of life in gold-finished S925 sterling silver, its roots and leafy crown held inside a beaded round frame, on a box chain.",
    stylingNotes:
      "At about 1.25 x 0.86 inches it is a confident, medallion-style pendant. The 20 inch box chain (plus a 2 inch extender) lets it fall just below the collarbone over a crew neck or a shirt. It also comes in silver and rose gold, and in gemstone versions such as moonstone, abalone shell, turquoise, obsidian, amethyst and lapis lazuli.",
    whoFor:
      "A heartfelt gift for a mother, sister, daughter or partner who loves family and heritage, for birthdays, graduations, Mother's Day or Christmas. Its classic Celtic look suits men too.",
    careTip:
      "Polish the gold finish with a soft cloth along the branches, keep it dry and away from perfume, and store it in a pouch so the beaded frame does not scratch other pieces.",
    amazonUrl: "https://link.amazon/B0hk4tY8A",
    image: {
      src: "/images/products/loove-celtic-tree-of-life-necklace.png",
      alt: "LOOVE gold Celtic tree of life pendant in a beaded round frame on a box chain",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "onefinity-abalone-heart-tree-of-life-necklace",
    title: "ONEFINITY Heart Tree of Life Necklace in Sterling Silver with Abalone Shell",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $100",
    badge: "Gift Idea",
    note: "A heart-shaped 925 sterling silver pendant with a rope-twist rim, a detailed tree of life over a shimmering abalone shell inlay in blues and greens.",
    stylingNotes:
      "At about 0.91 x 1.13 inches it is a gentle, everyday size. The abalone shifts from teal to violet as it moves, so it brightens a plain white tee or a black dress. The line also offers malachite, opal, onyx, turquoise, mother of pearl and family-tree versions for two or three.",
    whoFor:
      "A warm gift for a mom, daughter, sister, grandmother or best friend, for Christmas, birthdays or anniversaries. The silver is hypoallergenic and nickel-free, so it suits sensitive skin. It comes in a gift box.",
    careTip:
      "Keep the abalone away from water, perfume and harsh cleaners, polish only the silver with a soft cloth, and store it flat in its box so the shell is not knocked.",
    amazonUrl: "https://link.amazon/B0j46ZNmw",
    image: {
      src: "/images/products/onefinity-abalone-heart-tree-of-life-necklace.png",
      alt: "Silver heart tree of life pendant with a blue-green abalone shell inlay on a chain",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "amethyst-teardrop-tree-of-life-necklace",
    title: "Tree of Life Amethyst Teardrop Crystal Pendant Necklace",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "A teardrop of deep purple amethyst wrapped in silver-tone tree of life branches, a slender figure rising from the roots into the crown.",
    stylingNotes:
      "The pendant is about 0.8 x 1.21 inches and hangs from a 20 inch stainless box chain with a 2 inch extender, so it works layered over knitwear or on its own with an open neckline. It also comes in turquoise, moonstone, obsidian, malachite, aventurine, carnelian and rose quartz, in heart, teardrop or crescent shapes.",
    whoFor:
      "Crystal lovers and anyone drawn to nature and meaning in their jewelry. It arrives in a gift box with a polishing cloth, ready for birthdays, Christmas, Mother's Day or Valentine's Day.",
    careTip:
      "Wipe the setting with the included polishing cloth, keep the stone out of long direct sunlight so amethyst keeps its colour, and take it off before swimming or showering.",
    amazonUrl: "https://link.amazon/B08c4ZUbG",
    addedAt: "2026-12-25",
  },
  {
    slug: "loove-tree-of-life-birthstone-earrings",
    title: "LOOVE S925 Sterling Silver Tree of Life Birthstone Teardrop Earrings",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "Sterling silver tree of life branches wrapped over a faceted teardrop birthstone, on secure leverback hooks. Shown here in sunny citrine, the November stone.",
    stylingNotes:
      "Each drop is about 0.43 x 1.25 inches, long enough to catch the light without feeling heavy. Pair them with a tree of life pendant for a matching set, or wear them alone with hair pulled back. Choose the stone by birth month: garnet, amethyst, aquamarine-blue, clear CZ, emerald green, purple, ruby red, peridot, sapphire, pink, citrine or blue.",
    whoFor:
      "A personal birthday gift for a mom, wife, sister or friend, chosen by her birth month. Citrine is also the traditional stone for a 13th wedding anniversary. The silver is hypoallergenic, and they come in a gift box with a cleaning cloth.",
    careTip:
      "Close the leverbacks before storing, wipe them with the included cloth after wearing, and keep them in the box apart from other pieces so the stones and branches do not scratch.",
    amazonUrl: "https://link.amazon/B07uqhXs5",
    image: {
      src: "/images/products/loove-tree-of-life-birthstone-earrings.png",
      alt: "Pair of silver tree of life leverback earrings with yellow citrine teardrop stones",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "aniu-inspirational-tree-of-life-necklace",
    title: "Aniu S925 Sterling Silver Tree of Life Necklace with Inspirational Engraving",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "A round 925 sterling silver disc with a sculpted tree of life on the front and an encouraging message engraved on the back: braver, stronger, smarter and more loved than you know.",
    stylingNotes:
      "At about 0.79 inches across and only 5.45 g, it is light enough to wear every day. The 20 inch chain with a 2 inch extender sits neatly at the collarbone. The range also includes gold, abalone shell, moonstone, turquoise, blue opal and jade versions.",
    whoFor:
      "A meaningful gift for a wife, mom, daughter, sister or friend who could use a reminder of her strength, for birthdays, graduations, Mother's Day, Valentine's Day or anniversaries. It is hypoallergenic, nickel-free and comes in a gift box.",
    careTip:
      "Polish both sides gently with a soft silver cloth so the engraving stays crisp, take it off before swimming or showering, and store it in its box to slow tarnish.",
    amazonUrl: "https://link.amazon/B0aUFBfCO",
    image: {
      src: "/images/products/aniu-inspirational-tree-of-life-necklace.png",
      alt: "Round silver tree of life pendant, front and engraved inspirational back",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "abalone-teardrop-tree-of-life-necklace",
    title: "Sterling Silver Tree of Life Teardrop Necklace with Abalone Shell",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "A slender S925 sterling silver teardrop framing a leafy tree of life over iridescent abalone shell that shifts between peacock blue, teal and green.",
    stylingNotes:
      "The pendant is about 0.63 x 1.3 inches, a long, narrow shape that lengthens the neckline. It hangs from a 20 inch stainless box chain with a 2 inch extender. The same tree also comes as a locket, a keepsake urn pendant, and with moonstone, obsidian, turquoise, opal or birthstone settings.",
    whoFor:
      "A meaningful family-tree gift for a mother, wife, friend or yourself, especially for anyone who loves ocean colours. It comes in a gift box with a jewelry cleaning cloth.",
    careTip:
      "Keep the shell away from water, perfume and lotion, clean only the silver with the included cloth, and store it flat in its box so the inlay is protected.",
    amazonUrl: "https://link.amazon/B00Tc6Ydr",
    image: {
      src: "/images/products/abalone-teardrop-tree-of-life-necklace.png",
      alt: "Silver teardrop tree of life pendant with blue-green abalone shell on a box chain",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "zaxsj-celtic-tree-of-life-ring",
    title: "Zaxsj Retro Celtic Tree of Life Open Ring in 925 Sterling Silver",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "An oxidized 925 sterling silver wrap ring: a leafy tree of life crown on one end and its roots curling round to meet it on the other, with a vintage, hand-worked look.",
    stylingNotes:
      "The open band adjusts to fit roughly sizes 7 to 9, so it is an easy gift when you don't know her ring size. The darkened finish shows off every leaf, and it stacks nicely with plain silver bands or pairs with a tree of life pendant.",
    whoFor:
      "A sweet gift for a daughter, mother, wife, sister, grandmother or friend who loves Celtic and nature symbols, for birthdays, anniversaries, Valentine's Day or Christmas. It is hypoallergenic and lead and nickel free.",
    careTip:
      "Adjust the band gently and only a little at a time, wipe it with a soft cloth instead of a dip cleaner so the antiqued detail stays dark, and take it off before washing hands or swimming.",
    amazonUrl: "https://link.amazon/B0bdD08J6",
    image: {
      src: "/images/products/zaxsj-celtic-tree-of-life-ring.png",
      alt: "Oxidized sterling silver open ring shaped as a tree of life with branches and roots",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "helen-de-lete-tree-of-life-open-ring",
    title: "Helen de Lete Tree of Life Sterling Silver Open Ring",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "A sculptural 925 sterling silver ring: the band spirals up into a tall tree whose branches climb the finger, tipped with small enamelled leaves in turquoise and green.",
    stylingNotes:
      "It is a statement piece that covers most of the finger, so let it be the only ring on that hand. At just 3.42 g it is lighter than it looks, and the open spiral adjusts from about size 6 to 10. It suits women and men.",
    whoFor:
      "Nature lovers who like bold, artistic jewelry, and anyone shopping for a ring gift without knowing the exact size.",
    careTip:
      "Shape the spiral gently with your fingers, not pliers, wipe the silver with a soft cloth while avoiding rubbing the enamel leaves, and take it off for washing up and swimming.",
    amazonUrl: "https://link.amazon/B0aXWE1bZ",
    image: {
      src: "/images/products/helen-de-lete-tree-of-life-open-ring.png",
      alt: "Silver spiral open ring shaped as a tall tree with small turquoise and green leaves",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "onefinity-abalone-tree-of-life-ring",
    title: "ONEFINITY Sterling Silver Abalone Shell Tree of Life Ring",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "A round tree of life set over shimmering abalone shell in a rope-twist bezel, on a split 925 sterling silver band engraved inside with \"Love You Forever\".",
    stylingNotes:
      "The abalone flashes teal, violet and green against the antiqued silver tree, so it works as an everyday ring with jeans or as a pop of colour with black. It comes in sizes 6 to 10, so check her ring size before ordering.",
    whoFor:
      "A loving gift for a wife, mother, grandmother, best friend or daughter, for birthdays, Christmas or an anniversary. It is hypoallergenic and nickel-free, and comes in a gift box with a polishing cloth.",
    careTip:
      "Take it off before washing hands, cleaning or swimming so the shell stays bright, polish the silver band with the included cloth, and store it in its box.",
    amazonUrl: "https://link.amazon/B05LJhBPA",
    image: {
      src: "/images/products/onefinity-abalone-tree-of-life-ring.png",
      alt: "Silver tree of life ring with abalone shell and Love You Forever engraved inside the band",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "oefcan-moss-leaf-open-ring",
    title: "Dainty Sterling Silver Leaf Open Ring with Moss Green Cubic Zirconia",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "Two leafy sprigs in solid 925 sterling silver wrap past each other across the finger, set with moss green marquise stones and rows of tiny clear pavé leaves.",
    stylingNotes:
      "Fine and low, so it stacks easily with plain bands or sits alone for everyday wear. The open design adjusts around a size 8 to fit most fingers. It also comes in yellow, violet, orange, ruby, green and white opal versions, plus a turquoise feather style.",
    whoFor:
      "A fresh, botanical gift for women and teens who love green and garden-inspired jewelry, from stocking stuffers to birthdays and Valentine's Day. It comes in a gift box with a polishing cloth.",
    careTip:
      "Open or close the band gently and only a little at a time, polish with the included cloth, and keep it away from lotion and chlorine so the small stones stay bright.",
    amazonUrl: "https://link.amazon/B0fkyaQvm",
    image: {
      src: "/images/products/oefcan-moss-leaf-open-ring.png",
      alt: "Silver open ring of two leaf sprigs set with moss green and clear stones",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "aniu-tree-of-life-bracelet",
    title: "Aniu S925 Sterling Silver Tree of Life Bracelet",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "A round openwork tree of life medallion in 925 sterling silver, framed by a rope-twist edge and set between two lengths of fine rolo chain.",
    stylingNotes:
      "The medallion is about 0.81 inches across and the whole bracelet weighs just 5 g, so it is comfortable all day. The 6.3 inch chain with a 0.78 inch extender fits most wrists and stacks easily with a watch or bangles. Pair it with a matching tree of life pendant for a set. Longer and abalone shell versions are also available.",
    whoFor:
      "An easy, meaningful gift for a mom, wife, sister or friend, for birthdays, anniversaries, Mother's Day or Christmas. It is hypoallergenic, nickel and lead free, and arrives in a gift box.",
    careTip:
      "Fasten the clasp before storing so the fine chain does not tangle, polish the openwork gently with a soft silver cloth, and take it off for washing up and swimming.",
    amazonUrl: "https://link.amazon/B0fkc5LwJ",
    image: {
      src: "/images/products/aniu-tree-of-life-bracelet.png",
      alt: "Sterling silver chain bracelet with a round openwork tree of life medallion",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "onefinity-abalone-tree-of-life-bracelet",
    title: "ONEFINITY Sterling Silver Abalone Shell Tree of Life Bracelet",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "A round 925 sterling silver tree of life charm with a rope-twist rim, set over shimmering abalone shell and joined to a fine curb chain on both sides.",
    stylingNotes:
      "The charm is about 0.66 x 0.85 inches, and the 7 inch chain with a 2 inch extender fits most wrists. The blue-green shell pairs beautifully with the matching ONEFINITY abalone ring or heart necklace for a coordinated set. It also comes in turquoise, opal, blue crystal, black onyx and a sister tree design.",
    whoFor:
      "A thoughtful gift for a mom, wife, grandma, sister or best friend, for birthdays, Christmas or an anniversary. It is hypoallergenic and nickel-free, suits sensitive skin, and arrives in a gift box.",
    careTip:
      "Keep the shell away from water, perfume and hand cream, polish only the silver with a soft cloth, and lay it flat in its box so the chain does not tangle.",
    amazonUrl: "https://link.amazon/B0cjgy6ha",
    image: {
      src: "/images/products/onefinity-abalone-tree-of-life-bracelet.png",
      alt: "Silver chain bracelet with a round tree of life charm over blue-green abalone shell",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "boho-leather-wrap-tree-of-life-bracelet",
    title: "Boho Multi-Layer Leather Wrap Cuff Bracelet with Tree of Life Charm",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Gift Idea",
    note: "Four stacked strands in one cuff: metallic leather, a sparkling rhinestone band, a braided cord and a beaded row of pearls, all anchored by an openwork tree of life disc.",
    stylingNotes:
      "It gives the look of a full bracelet stack in a single piece, so it lifts jeans and a tee, a sweater or a sundress. The 7.67 inch cuff fits roughly 5.5 to 6.5 inch wrists and closes with an easy magnetic-style clasp. Shown in silver grey; it also comes in black, brown, beige, blue, green and gold mixes.",
    whoFor:
      "A low-cost gift that still feels special, for a mom, sister, wife or adult daughter who loves boho and western style. Great as a stocking stuffer or a little birthday extra.",
    careTip:
      "Keep the leather dry and away from perfume and lotion, wipe it with a soft dry cloth, and store it flat so the layers keep their shape.",
    amazonUrl: "https://link.amazon/B08rCgucc",
    image: {
      src: "/images/products/boho-leather-wrap-tree-of-life-bracelet.png",
      alt: "Silver grey multi-layer leather wrap bracelet with rhinestones, pearls and a tree of life disc",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "johitiya-double-bead-chain-tree-of-life-bracelet",
    title: "JO.HITIYA 925 Sterling Silver Double Bead Chain Tree of Life Bracelet",
    category: "nature-tree-pendants",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "Two fine 925 sterling silver chains worn as one: a plain cable chain and a satellite chain dotted with polished silver beads, meeting at a small round tree of life charm.",
    stylingNotes:
      "Delicate and layered without fuss, it shows at the wrist under a sleeve and stacks well with a watch. The 6.7 inch chain plus a 1.5 inch extender fits most wrists, finished with a lobster clasp and a tiny heart tag. Other designs in the same line include Celtic knot versions.",
    whoFor:
      "A dainty everyday gift for a girlfriend, wife, daughter or friend, for birthdays, anniversaries or Valentine's Day. It is hypoallergenic and arrives in a branded gift box, no wrapping needed.",
    careTip:
      "Fasten the clasp before putting it away so the two chains don't knot, polish with a soft silver cloth, and keep it dry and away from perfume.",
    amazonUrl: "https://link.amazon/B0fPWwr3S",
    image: {
      src: "/images/products/johitiya-double-bead-chain-tree-of-life-bracelet.png",
      alt: "Silver double chain bracelet with polished beads and a round tree of life charm",
    },
    addedAt: "2026-12-25",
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
    slug: "more-less-antler-jewelry-stand",
    title: "MORE&LESS Antler Tree Jewelry Display Stand",
    category: "organizers-travel",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $25",
    badge: "Gift Idea",
    note: "A resting deer whose branching antlers become a jewelry tree: hang necklaces and bracelets from the tines and drop rings and studs in the oval tray below.",
    stylingNotes:
      "Set it on a dresser, vanity or bedside table where the pieces you wear most stay in sight and untangled. It comes apart into tray and antlers, and some versions add a drawer box. Colours include soft pink, matcha green and white, with gold and silver options too.",
    whoFor:
      "Anyone whose chains end up in a knot, teens decorating a room, and a playful small gift for nature and woodland lovers. At about 9.6 x 4.7 x 8.3 inches it suits a compact space.",
    careTip:
      "It is lightweight plastic: wipe it with a damp cloth, keep heavy chains spread across several branches, and fasten clasps so pendants hang straight instead of tangling.",
    amazonUrl: "https://link.amazon/B04bRf60l",
    image: {
      src: "/images/products/more-less-antler-jewelry-stand.png",
      alt: "Pink deer antler jewelry stand holding necklaces, bracelets and rings on an oval tray",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "mygift-bronze-bird-nest-earring-tree",
    title: "MyGift 14 Inch Bronze Tree Earring Stand with Bird Nest and Tray",
    category: "organizers-travel",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Editor's Pick",
    note: "An antiqued bronze-tone tree with pierced leaves for earrings, sixteen branches for necklaces and bracelets, a wired bird nest for rings and a round tray at its foot.",
    stylingNotes:
      "Its leaves hold up to 48 pairs of earrings, and the little bird and nest make it read as a sculpture on the dresser. At about 17 x 13.5 x 3 inches it suits a vanity or a bedroom shelf, and the warm bronze sits well beside wood, linen and plants.",
    whoFor:
      "Anyone whose earrings have outgrown the jewelry box. It arrives already assembled, so it makes an easy housewarming, wedding or birthday gift.",
    careTip:
      "Dust the leaves with a soft dry brush, keep it away from bathroom steam so the antiqued finish lasts, and hang heavier necklaces on the lower branches so the tree stays balanced.",
    amazonUrl: "https://link.amazon/B0fSiMO43",
    image: {
      src: "/images/products/mygift-bronze-bird-nest-earring-tree.png",
      alt: "Bronze tree earring stand with leaf earring holders, a bird, a wire nest and a round tray",
    },
    addedAt: "2026-12-25",
  },
  {
    slug: "more-less-tree-deer-jewelry-rack",
    title: "MORE&LESS Branch Jewelry Rack with Deer and Wood Tray",
    category: "organizers-travel",
    secondaryCategories: ["gifts-under-100"],
    priceTier: "Under $50",
    badge: "Gift Idea",
    note: "A metal branching tree for necklaces and bracelets, with a small deer standing in the woodland and a tray at the base for rings, studs or a bit of aromatherapy.",
    stylingNotes:
      "At roughly 9 x 3.8 x 11.3 inches it is compact enough for a desk, dressing table, nightstand or bathroom counter. It also comes with silver, brass or antique copper trays if you want to match your room.",
    whoFor:
      "A thoughtful pick for nature lovers and anyone who wants their everyday chains untangled and on show rather than hidden in a drawer.",
    careTip:
      "Wipe the metal with a dry cloth, empty the tray now and then so small pieces don't get lost, and keep perfume and lotions off the branches.",
    amazonUrl: "https://link.amazon/B0ewTF2GP",
    addedAt: "2026-12-25",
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

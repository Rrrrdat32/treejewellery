import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";
import { ProductGrid } from "@/components/ProductGrid";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, SectionHeading } from "@/components/SectionHeading";
import { Disclosure } from "@/components/Disclosure";
import { CategoryArt } from "@/components/CategoryArt";
import { ShopAllButton } from "@/components/ShopAllButton";
import { GrowingBranch, Marquee } from "@/components/Botanical";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { site } from "@/lib/site";

const curate = [
  { title: "Meaning first", text: "Roots and family, growth, seasons and remembrance. We choose designs where the symbol is drawn with care, not stamped on." },
  { title: "Built to be worn", text: "We check the bail, the clasp, the chain and the metal stamp, and favour framed designs that stand up to daily wear." },
  { title: "Honest notes", text: "Every pick has styling notes, who it suits and a care tip. Approximate price tiers only, because Amazon prices change." },
  { title: "Kept beautiful", text: "Fine branches need gentle care, so we pair jewelry with the stands, cloths and pouches that keep it new for years." },
];

const tileStyles: Record<string, string> = {
  "nature-tree-pendants": "bg-forest text-cream lg:col-span-2 lg:row-span-2",
  "gifts-under-100": "bg-gold/20 text-moss lg:col-span-2",
  "organizers-travel": "bg-sage text-moss",
  "care-storage": "bg-white text-moss ring-1 ring-bark/10",
};

export default function HomePage() {
  const featured = products.find((p) => p.featured) ?? products[0];
  const productCategories = categories.filter((c) => c.slug !== "editorial-guides");

  return (
    <>
      {/* Hero */}
      <section className="px-3 pt-4 sm:px-5">
        <div className="leaf relative mx-auto max-w-site overflow-hidden bg-moss text-cream">
          <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-forest blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute bottom-0 right-1/3 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
          <GrowingBranch className="pointer-events-none absolute -bottom-10 left-[38%] hidden h-[30rem] w-auto text-gold-light/40 lg:block" />

          <div className="relative grid items-center gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:px-14 lg:py-20">
            <Reveal>
              <Eyebrow tone="dark">Nature-crafted jewelry & heirloom gifts</Eyebrow>
              <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.02] sm:text-6xl xl:text-7xl">
                Jewelry with <em className="font-normal text-gold-light">roots</em>, gifts that grow in meaning.
              </h1>
              <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-cream/75">
                Tree of life pendants, botanical lockets and thoughtful gifts, chosen for their story and their craft, with the
                stands and care essentials that keep them beautiful.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <ShopAllButton variant="gold" />
                <Link href="#edit" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-cream/85 underline decoration-gold/50 underline-offset-8 hover:text-cream">
                  Explore our picks
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="relative mx-auto w-full max-w-md lg:mr-0">
              <div className="leaf-alt relative bg-cream px-8 pb-36 pt-14 shadow-[0_50px_90px_-45px_rgba(0,0,0,0.6)]">
                <Image src={site.logos.light} alt="Tree Jewels" width={1468} height={556} priority className="mx-auto h-auto w-full max-w-[18rem]" />
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {["Tree of life", "Botanical lockets", "Gifts under $100"].map((t, i) => (
                    <span
                      key={t}
                      className={`rounded-full border border-forest/25 bg-white px-3 py-1 text-xs font-medium text-forest ${i === 1 ? "-rotate-2" : "rotate-1"}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {featured && (
                  <Link
                    href={`/products/${featured.slug}`}
                    className="leaf-sm group absolute inset-x-5 bottom-5 flex items-center gap-4 bg-moss p-4 text-cream transition hover:bg-forest"
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream/10">
                      <CategoryArt slug={featured.category} className="h-9 w-9 text-gold-light" />
                    </span>
                    <span className="min-w-0">
                      <span className="text-[11px] font-medium text-gold-light">{featured.badge ?? "Featured"}</span>
                      <span className="mt-0.5 block font-serif text-lg leading-snug">{featured.title}</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 transition-transform group-hover:rotate-45" />
                  </Link>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Ribbon */}
      <section className="py-8" aria-label="What you will find">
        <Marquee items={["Tree of life", "Oak & acorn", "Botanical lockets", "Pressed flowers", "Family trees", "Heirloom gifts"]} />
      </section>

      {/* Categories bento */}
      <section className="mx-auto max-w-site px-5 py-12 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading kicker="Explore the grove" title="Four ways in" />
          <p className="max-w-sm text-sm leading-relaxed text-ink/60">Start with a pendant, a gift, a home for your jewelry or the small rituals that keep it bright.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-4">
          {productCategories.map((c, i) => {
            const big = c.slug === "nature-tree-pendants";
            return (
              <Reveal key={c.slug} delay={i * 0.06} className={`${i % 2 ? "leaf-alt" : "leaf"} ${tileStyles[c.slug]} group relative overflow-hidden`}>
                <Link href={`/category/${c.slug}`} className="flex h-full min-h-[14rem] flex-col p-7">
                  <div className="flex items-start justify-between">
                    <span className="font-serif text-sm italic opacity-70">0{i + 1}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-black/10">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                  <CategoryArt
                    slug={c.slug}
                    className={`${big ? "absolute -bottom-6 -right-6 h-72 w-72 opacity-25" : "mt-4 h-12 w-12"} transition-transform duration-700 group-hover:scale-105`}
                  />
                  <div className="relative mt-auto">
                    <h3 className={`font-serif font-medium leading-tight ${big ? "text-4xl sm:text-5xl" : "text-2xl"}`}>{c.name}</h3>
                    <p className={`mt-2 text-sm leading-relaxed opacity-75 ${big ? "max-w-sm" : ""}`}>{c.description}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Collection */}
      <section id="edit" className="mx-auto max-w-site scroll-mt-28 px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="Field notes"
            title="Pieces with a story"
            text="Search, filter and sort the collection. Every pick opens its own notes and links to Amazon, where you buy directly."
          />
          <ShopAllButton variant="outline" />
        </div>
        <div className="mt-10">
          <ProductGrid products={products} tabs={productCategories.map((c) => ({ slug: c.slug, label: c.shortName }))} />
        </div>
        <Disclosure className="mt-10" />
      </section>

      {/* How we curate */}
      <section className="px-3 sm:px-5">
        <div className="leaf-alt relative mx-auto max-w-site overflow-hidden bg-sage px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
          <SectionHeading kicker="How we curate" title="Chosen like an heirloom, not a trend." align="center" />
          <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div aria-hidden className="absolute left-[12%] right-[12%] top-8 hidden border-t-2 border-dashed border-forest/25 lg:block" />
            {curate.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1} className="relative text-center">
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream ring-8 ring-sage">
                  <span className="absolute inset-1.5 rounded-full border border-forest/30" />
                  <span className="absolute inset-3 rounded-full border border-dashed border-gold/60" />
                  <span className="relative font-serif text-xl italic text-forest">{i + 1}</span>
                </span>
                <h3 className="mt-5 font-serif text-2xl font-medium text-moss">{c.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink/65">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Guides, journal style */}
      <section className="mx-auto max-w-site px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading kicker="Field guides" title="Choose well, care well." text="Short, practical reads on choosing, gifting and caring for nature jewelry." />
            <Link href="/guides" className="mt-8 inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-medium text-moss hover:bg-sage-deep">
              All guides <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ol className="divide-y divide-dashed divide-bark/25 border-y border-dashed border-bark/25">
            {guides.map((g, i) => (
              <li key={g.slug}>
                <Reveal delay={i * 0.06}>
                  <Link href={`/guides/${g.slug}`} className="group grid grid-cols-[3.5rem_1fr_auto] items-start gap-4 py-7">
                    <span className="font-serif text-4xl italic text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="text-xs font-medium text-bark">{g.label} · {g.readTime}</span>
                      <span className="mt-1 block font-serif text-2xl font-medium leading-snug text-moss transition-colors group-hover:text-forest">
                        {g.title}
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-ink/60">{g.excerpt}</span>
                    </span>
                    <span className="mt-2 flex h-10 w-10 items-center justify-center rounded-full border border-bark/20 text-moss transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="px-3 sm:px-5">
        <div className="leaf relative mx-auto flex max-w-site flex-col items-center overflow-hidden bg-gold/25 px-6 py-16 text-center sm:px-10">
          <GrowingBranch className="pointer-events-none absolute -left-10 -top-16 h-80 w-auto text-forest/20" />
          <Eyebrow>The whole grove</Eyebrow>
          <h2 className="relative mt-5 max-w-2xl font-serif text-4xl font-medium leading-tight text-moss sm:text-5xl">
            Wander every tree, leaf and branch on Amazon.
          </h2>
          <ShopAllButton className="relative mt-8" />
        </div>
      </section>
    </>
  );
}

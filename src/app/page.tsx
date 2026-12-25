import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";
import { ProductGrid } from "@/components/ProductGrid";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Disclosure } from "@/components/Disclosure";
import { CategoryArt, LeafIcon } from "@/components/CategoryArt";
import { ShopAllButton } from "@/components/ShopAllButton";
import { ArrowRight } from "@/components/Icons";
import { site } from "@/lib/site";

const curate = [
  {
    title: "Meaning first",
    text: "Every piece carries a story: roots and family, growth, seasons and remembrance. We choose designs where the symbol is drawn with care, not stamped on.",
  },
  {
    title: "Built to be worn",
    text: "We look at the bail, the clasp, the chain and the metal stamp, and favour framed or solid designs that stand up to daily wear.",
  },
  {
    title: "Honest notes",
    text: "Each pick comes with styling notes, who it suits and a care tip. We list approximate price tiers only, because Amazon prices change.",
  },
  {
    title: "Kept beautiful",
    text: "Fine branches need gentle care. We pair jewelry with the organizers, cloths and storage that keep it looking new for years.",
  },
];

export default function HomePage() {
  const featured = products.find((p) => p.featured) ?? products[0];
  const productCategories = categories.filter((c) => c.slug !== "editorial-guides");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-forest/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-site items-center gap-14 px-5 py-16 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:py-24">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-[10px] uppercase tracking-luxe text-bark">
              <LeafIcon className="h-3.5 w-3.5 text-forest" /> Nature-crafted jewelry · Heirloom gifts
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
              Jewelry with roots, <span className="italic text-forest">gifts that grow</span> in meaning.
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink/65">
              Tree of life pendants, botanical lockets and thoughtful gifts, chosen for their story and their craft, with the
              organizers and care essentials that keep them beautiful.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ShopAllButton />
              <Link
                href="#edit"
                className="inline-flex items-center justify-center gap-2 px-2 py-3 text-xs uppercase tracking-[0.22em] text-bark transition-colors hover:text-forest"
              >
                Browse the edit <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] bg-moss shadow-[0_40px_80px_-40px_rgba(47,79,25,0.8)]">
              <div aria-hidden className="absolute inset-4 rounded-t-[999px] border border-gold/30" />
              <div aria-hidden className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-3xl" />
              <div className="absolute inset-x-8 top-[22%] flex justify-center">
                <Image src={site.logos.dark} alt="Tree Jewels" width={1468} height={556} priority className="h-auto w-full max-w-[19rem]" />
              </div>
              <span aria-hidden className="absolute left-1/2 top-[58%] h-3 w-3 -translate-x-1/2 rotate-45 bg-gold" />
              {featured && (
                <Link
                  href={`/products/${featured.slug}`}
                  className="absolute inset-x-6 bottom-6 block bg-cream/95 p-5 backdrop-blur transition hover:bg-white"
                >
                  <span className="text-[10px] uppercase tracking-[0.25em] text-forest">{featured.badge ?? "Featured"}</span>
                  <span className="mt-2 block font-serif text-xl leading-snug text-ink">{featured.title}</span>
                  <span className="mt-2 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-bark">
                    Read the notes <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Categories */}
      <section className="border-y border-bark/10 bg-white">
        <div className="mx-auto max-w-site px-5 py-16 lg:px-8">
          <div className="grid gap-px overflow-hidden bg-bark/10 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.05} className="bg-white">
                <Link href={c.slug === "editorial-guides" ? "/guides" : `/category/${c.slug}`} className="group flex h-full flex-col p-7">
                  <CategoryArt slug={c.slug} className="h-12 w-12 text-forest transition-transform duration-500 group-hover:-translate-y-1" />
                  <h2 className="mt-6 font-serif text-2xl leading-snug text-ink">{c.name}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/55">{c.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-bark group-hover:text-forest">
                    Explore <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The edit */}
      <section id="edit" className="mx-auto max-w-site scroll-mt-24 px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="The edit"
            title="Pieces with a story"
            text="Search, filter and sort our current selection. Each pick opens its own notes, and links to Amazon where you buy directly."
          />
          <ShopAllButton variant="outline" />
        </div>
        <div className="mt-12">
          <ProductGrid products={products} tabs={productCategories.map((c) => ({ slug: c.slug, label: c.shortName }))} />
        </div>
        <Disclosure className="mt-10" />
      </section>

      {/* How we curate */}
      <section className="relative overflow-hidden bg-moss text-cream">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto max-w-site px-5 py-20 lg:px-8 lg:py-28">
          <Reveal>
            <p className="text-[10px] uppercase tracking-luxe text-gold-light">How we curate</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">Chosen like an heirloom, not a trend.</h2>
          </Reveal>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {curate.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <span className="font-serif text-4xl italic text-gold-light">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-2xl">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto max-w-site px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading kicker="Editorial guides" title="Choose well, care well." />
          <Link href="/guides" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-bark hover:text-forest">
            All guides <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {guides.map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.06}>
              <Link
                href={`/guides/${g.slug}`}
                className="group flex h-full flex-col border border-bark/10 bg-white p-7 transition hover:border-forest/40 hover:shadow-[0_22px_45px_-28px_rgba(47,79,25,0.45)]"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-bark">{g.label} · {g.readTime}</span>
                <h3 className="mt-4 font-serif text-2xl leading-snug text-ink">{g.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">{g.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-ink/70 group-hover:text-forest">
                  Read <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

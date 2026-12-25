import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { productsInCategory } from "@/data/products";
import { guides } from "@/data/guides";
import { ProductGrid } from "@/components/ProductGrid";
import { Reveal } from "@/components/Reveal";
import { Disclosure } from "@/components/Disclosure";
import { CategoryArt } from "@/components/CategoryArt";
import { ShopAllButton } from "@/components/ShopAllButton";
import { ArrowRight } from "@/components/Icons";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return { title: category.name, description: category.intro };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const items = productsInCategory(category.slug);
  const isGuides = category.slug === "editorial-guides";
  const isPendants = category.slug === "nature-tree-pendants";

  return (
    <>
      <section className="mx-3 mt-4 leaf bg-sage sm:mx-5 2xl:mx-auto 2xl:max-w-site">
        <div className="mx-auto grid max-w-site gap-10 px-5 py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8 lg:py-20">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-ink/40">
              <Link href="/" className="hover:text-forest">Home</Link> <span className="mx-2">/</span> {category.shortName}
            </nav>
            <p className="mt-8 inline-flex rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-medium text-forest">{category.kicker}</p>
            <h1 className="mt-4 font-serif text-5xl font-medium leading-tight text-moss sm:text-6xl">{category.name}</h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/60">{category.intro}</p>
            {isPendants && <ShopAllButton className="mt-8" />}
          </Reveal>
          <CategoryArt slug={category.slug} className="hidden h-28 w-28 text-forest lg:block" />
        </div>
      </section>

      {isGuides && (
        <section className="mx-auto max-w-site px-5 pt-16 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group flex flex-col border border-bark/10 bg-white p-8 transition hover:border-forest/40"
              >
                <span className="text-xs font-medium text-bark">{g.label} · {g.readTime}</span>
                <h2 className="mt-4 font-serif text-2xl font-medium text-moss">{g.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{g.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-ink/70 group-hover:text-forest">
                  Read <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
          <h2 className="mt-20 font-serif text-3xl font-medium text-moss">Tools from the guides</h2>
        </section>
      )}

      <section className="mx-auto max-w-site px-5 py-12 lg:px-8 lg:py-16">
        <ProductGrid products={items} />
        <Disclosure className="mt-10" />
      </section>
    </>
  );
}

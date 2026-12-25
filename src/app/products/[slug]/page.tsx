import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { getCategory } from "@/data/categories";
import { guides } from "@/data/guides";
import { ProductImage } from "@/components/ProductImage";
import { ProductCard } from "@/components/ProductCard";
import { AmazonButton } from "@/components/AmazonButton";
import { Disclosure } from "@/components/Disclosure";
import { Reveal } from "@/components/Reveal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.title, description: product.note };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = products
    .filter((p) => p.slug !== product.slug && (p.category === product.category || p.secondaryCategories?.includes(product.category)))
    .slice(0, 4);
  const relatedGuides = guides.filter((g) => g.relatedProducts.includes(product.slug));

  const details = [
    { title: "Styling notes", text: product.stylingNotes },
    { title: "Who it's for", text: product.whoFor },
    { title: "Care tip", text: product.careTip },
  ];

  return (
    <>
      <section className="mx-auto max-w-site px-5 py-12 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-[10px] uppercase tracking-[0.25em] text-ink/40">
          <Link href="/" className="hover:text-forest">Home</Link>
          <span className="mx-2">/</span>
          {category && (
            <>
              <Link href={`/category/${category.slug}`} className="hover:text-forest">{category.shortName}</Link>
              <span className="mx-2">/</span>
            </>
          )}
          <span className="text-ink/60">{product.title}</span>
        </nav>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <ProductImage product={product} priority sizes="(min-width: 1024px) 50vw, 100vw" className="ring-1 ring-ink/5" />
          </Reveal>
          <Reveal delay={0.1} className="lg:pt-6">
            <div className="flex flex-wrap items-center gap-3">
              {category && <span className="text-[10px] uppercase tracking-luxe text-forest">{category.name}</span>}
              {product.badge && (
                <span className="border border-gold/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-ink">{product.badge}</span>
              )}
            </div>
            <h1 className="mt-5 font-serif text-4xl leading-tight text-ink sm:text-5xl">{product.title}</h1>
            <p className="mt-4 text-xs uppercase tracking-[0.25em] text-ink/50">
              Price tier: <span className="text-forest">{product.priceTier}</span>
            </p>
            <p className="mt-6 font-serif text-2xl italic leading-relaxed text-ink/80">{product.note}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <AmazonButton url={product.amazonUrl} />
              <span className="text-xs text-ink/45">Check the current price and options on Amazon.</span>
            </div>
            <Disclosure className="mt-6" />

            <dl className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
              {details.map((d) => (
                <div key={d.title} className="grid gap-2 py-6 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-[10px] uppercase tracking-[0.25em] text-forest">{d.title}</dt>
                  <dd className="text-[15px] leading-relaxed text-ink/70">{d.text}</dd>
                </div>
              ))}
            </dl>

            {relatedGuides.length > 0 && (
              <div className="mt-10">
                <p className="text-[10px] uppercase tracking-[0.25em] text-ink/45">Featured in</p>
                <ul className="mt-3 space-y-2">
                  {relatedGuides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/guides/${g.slug}`} className="font-serif text-xl text-ink underline decoration-gold/40 underline-offset-4 hover:text-forest">
                        {g.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-ink/5 bg-white">
          <div className="mx-auto max-w-site px-5 py-20 lg:px-8">
            <h2 className="font-serif text-3xl text-ink sm:text-4xl">You may also like</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

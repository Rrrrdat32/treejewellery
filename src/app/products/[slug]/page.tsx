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
import { ShopAllButton } from "@/components/ShopAllButton";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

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
    .slice(0, 3);
  const relatedGuides = guides.filter((g) => g.relatedProducts.includes(product.slug));

  const details = [
    { title: "Styling notes", text: product.stylingNotes },
    { title: "Who it's for", text: product.whoFor },
    { title: "Care tip", text: product.careTip },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            ...(category ? [{ "@type": "ListItem", position: 2, name: category.name, item: site.url + "/category/" + category.slug }] : []),
            { "@type": "ListItem", position: category ? 3 : 2, name: product.title, item: site.url + "/products/" + product.slug },
          ],
        }}
      />
      <section className="mx-auto max-w-site px-5 py-12 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-ink/40">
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
            <ProductImage product={product} priority sizes="(min-width: 1024px) 50vw, 100vw" className="ring-1 ring-bark/10" />
          </Reveal>
          <Reveal delay={0.1} className="lg:pt-6">
            <div className="flex flex-wrap items-center gap-3">
              {category && <span className="inline-flex rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-medium text-forest">{category.name}</span>}
              {product.badge && (
                <span className="rounded-full bg-moss px-3.5 py-1.5 text-xs font-medium text-cream">{product.badge}</span>
              )}
            </div>
            <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-moss sm:text-5xl">{product.title}</h1>
            <p className="mt-4 inline-flex rounded-full bg-gold/15 px-3.5 py-1.5 text-xs font-medium text-bark">Price tier: {product.priceTier}</p>
            <p className="mt-6 font-serif text-2xl italic leading-relaxed text-moss/80">{product.note}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <AmazonButton url={product.amazonUrl} />
              <span className="text-xs text-ink/45">Check the current price and options on Amazon.</span>
            </div>
            <Disclosure className="mt-6" />

            <div className="mt-12 grid gap-3">
              {details.map((d, i) => (
                <div key={d.title} className={`${i % 2 ? "leaf-alt" : "leaf"} bg-sage/70 p-6`}>
                  <h2 className="font-serif text-lg italic text-bark">{d.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{d.text}</p>
                </div>
              ))}
            </div>
            <ShopAllButton variant="outline" className="mt-8" />

            {relatedGuides.length > 0 && (
              <div className="mt-10">
                <p className="text-xs font-medium text-ink/45">Featured in</p>
                <ul className="mt-3 space-y-2">
                  {relatedGuides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/guides/${g.slug}`} className="font-serif text-xl font-medium text-moss underline decoration-gold/40 underline-offset-4 hover:text-forest">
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
        <section className="mx-3 leaf-alt bg-sage/70 sm:mx-5 2xl:mx-auto 2xl:max-w-site">
          <div className="mx-auto max-w-site px-5 py-20 lg:px-8">
            <h2 className="font-serif text-3xl font-medium text-moss sm:text-4xl">You may also like</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

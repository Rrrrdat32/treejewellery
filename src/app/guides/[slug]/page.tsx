import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/data/guides";
import { getProduct, type Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Disclosure } from "@/components/Disclosure";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return { title: guide.title, description: guide.excerpt };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guide.relatedProducts
    .map((s) => getProduct(s))
    .filter((p): p is Product => Boolean(p));

  return (
    <article>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.excerpt,
            mainEntityOfPage: site.url + "/guides/" + guide.slug,
            author: { "@type": "Organization", name: site.name, url: site.url },
            publisher: { "@type": "Organization", name: site.name, url: site.url },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: "Guides", item: site.url + "/guides" },
              { "@type": "ListItem", position: 3, name: guide.title, item: site.url + "/guides/" + guide.slug },
            ],
          },
        ]}
      />
      <header className="mx-3 mt-4 leaf bg-sage sm:mx-5 2xl:mx-auto 2xl:max-w-site">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center lg:py-20">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-ink/40">
            <Link href="/guides" className="hover:text-forest">Guides</Link> <span className="mx-2">/</span> {guide.label}
          </nav>
          <h1 className="mt-8 font-serif text-4xl font-medium leading-tight text-moss sm:text-6xl">{guide.title}</h1>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-ink/60">{guide.excerpt}</p>
          <p className="mt-6 text-xs font-medium text-forest">{guide.readTime}</p>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-5 py-16">
        {guide.sections.map((s) => (
          <section key={s.heading} className="mb-12">
            <h2 className="font-serif text-3xl font-medium text-moss">{s.heading}</h2>
            {s.body.map((para, i) => (
              <p key={i} className="mt-4 text-[16px] leading-[1.8] text-ink/75">{para}</p>
            ))}
          </section>
        ))}
        <Disclosure />
      </div>

      {related.length > 0 && (
        <section className="mx-3 leaf-alt bg-sage/70 sm:mx-5 2xl:mx-auto 2xl:max-w-site">
          <div className="mx-auto max-w-site px-5 py-20 lg:px-8">
            <p className="inline-flex rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-medium text-forest">Shop this guide</p>
            <h2 className="mt-4 font-serif text-3xl font-medium text-moss sm:text-4xl">Pieces and tools mentioned</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

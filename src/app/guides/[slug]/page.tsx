import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/data/guides";
import { getProduct, type Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Disclosure } from "@/components/Disclosure";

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
      <header className="border-b border-ink/5 bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center lg:py-20">
          <nav aria-label="Breadcrumb" className="text-[10px] uppercase tracking-[0.25em] text-ink/40">
            <Link href="/guides" className="hover:text-forest">Guides</Link> <span className="mx-2">/</span> {guide.label}
          </nav>
          <h1 className="mt-8 font-serif text-4xl leading-tight text-ink sm:text-6xl">{guide.title}</h1>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-ink/60">{guide.excerpt}</p>
          <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-forest">{guide.readTime}</p>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-5 py-16">
        {guide.sections.map((s) => (
          <section key={s.heading} className="mb-12">
            <h2 className="font-serif text-3xl text-ink">{s.heading}</h2>
            {s.body.map((para, i) => (
              <p key={i} className="mt-4 text-[16px] leading-[1.8] text-ink/75">{para}</p>
            ))}
          </section>
        ))}
        <Disclosure />
      </div>

      {related.length > 0 && (
        <section className="border-t border-ink/5 bg-white">
          <div className="mx-auto max-w-site px-5 py-20 lg:px-8">
            <p className="text-[10px] uppercase tracking-luxe text-forest">Shop this guide</p>
            <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">Pieces and tools mentioned</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

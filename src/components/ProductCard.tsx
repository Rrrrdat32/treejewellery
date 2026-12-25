import Link from "next/link";
import type { Product } from "@/data/products";
import { products } from "@/data/products";
import { getCategory } from "@/data/categories";
import { ProductImage } from "./ProductImage";
import { AmazonButton } from "./AmazonButton";
import { ArrowRight } from "./Icons";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const category = getCategory(product.category);
  const href = `/products/${product.slug}`;
  const number = String(products.findIndex((p) => p.slug === product.slug) + 1).padStart(2, "0");
  return (
    <article className="leaf group flex h-full flex-col bg-white/90 p-3 ring-1 ring-bark/10 transition duration-500 hover:ring-forest/30 hover:shadow-[0_30px_60px_-35px_rgba(47,79,25,0.55)]">
      <Link href={href} className="relative block" aria-label={product.title}>
        <ProductImage product={product} priority={priority} />
        <span className="absolute left-4 top-4 font-serif text-sm italic text-bark/70">No. {number}</span>
        {product.badge && (
          <span className="absolute right-4 top-4 rounded-full bg-moss px-3 py-1 text-[11px] font-medium text-cream">{product.badge}</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
          <span className="rounded-full bg-sage px-2.5 py-1 text-forest">{category?.shortName}</span>
          <span className="rounded-full bg-gold/15 px-2.5 py-1 text-bark">{product.priceTier}</span>
        </div>
        <h3 className="mt-3 font-serif text-[1.35rem] font-medium leading-snug text-moss">
          <Link href={href} className="transition-colors group-hover:text-forest">
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{product.note}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-dashed border-bark/20 pt-4">
          <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-medium text-moss transition-colors hover:text-forest">
            Field notes <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <AmazonButton url={product.amazonUrl} variant="link" />
        </div>
      </div>
    </article>
  );
}

import Link from "next/link";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/categories";
import { ProductImage } from "./ProductImage";
import { AmazonButton } from "./AmazonButton";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const category = getCategory(product.category);
  const href = `/products/${product.slug}`;
  return (
    <article className="group flex h-full flex-col bg-white ring-1 ring-ink/5 transition duration-500 hover:shadow-[0_22px_45px_-28px_rgba(47,79,25,0.45)] motion-safe:hover:-translate-y-1">
      <Link href={href} className="relative block" aria-label={product.title}>
        <ProductImage product={product} priority={priority} />
        {product.badge && (
          <span className="absolute left-3 top-3 bg-cream/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ink">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-ink/45">
          <span>{category?.shortName}</span>
          <span className="text-forest">{product.priceTier}</span>
        </div>
        <h3 className="mt-3 font-serif text-xl leading-snug text-ink">
          <Link href={href} className="transition-colors hover:text-forest">
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{product.note}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <Link href={href} className="text-xs uppercase tracking-[0.2em] text-ink/60 transition-colors hover:text-ink">
            Details
          </Link>
          <AmazonButton url={product.amazonUrl} variant="link" />
        </div>
      </div>
    </article>
  );
}

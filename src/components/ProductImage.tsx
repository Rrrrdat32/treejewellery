import Image from "next/image";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/categories";
import { CategoryArt } from "./CategoryArt";

export function ProductImage({
  product,
  priority = false,
  sizes = "(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 100vw",
  className = "",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const category = getCategory(product.category);
  return (
    <div className={`leaf relative aspect-square overflow-hidden ${product.image ? "bg-white" : "bg-sage"} ${className}`}>
      {product.image ? (
        <Image src={product.image.src} alt={product.image.alt} fill sizes={sizes} priority={priority} className="object-contain p-6" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_38%,#FFFFFF_0%,#F1F4EA_38%,#DCE5CE_100%)]">
          <svg aria-hidden viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-forest/10">
            <circle cx="100" cy="88" r="58" fill="none" stroke="currentColor" />
            <circle cx="100" cy="88" r="72" fill="none" stroke="currentColor" strokeDasharray="2 5" />
          </svg>
          <CategoryArt slug={product.category} className="relative h-16 w-16 text-forest sm:h-20 sm:w-20" />
          <span className="relative mt-4 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-bark">{category?.shortName}</span>
          <span className="sr-only">Product image coming soon</span>
        </div>
      )}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { PriceTier, Product } from "@/data/products";
import { getCategory } from "@/data/categories";
import { ProductCard } from "./ProductCard";
import { SearchIcon } from "./Icons";

type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "az";

const tierRank: Record<PriceTier, number> = {
  "Under $25": 1,
  "Under $50": 2,
  "Under $100": 3,
  "$100+": 4,
};

const sortLabels: Record<SortKey, string> = {
  featured: "Featured",
  newest: "Newest",
  "price-asc": "Price tier: low to high",
  "price-desc": "Price tier: high to low",
  az: "A to Z",
};

export function ProductGrid({
  products,
  tabs = [],
  initialTab = "all",
}: {
  products: Product[];
  tabs?: { slug: string; label: string }[];
  initialTab?: string;
}) {
  const [active, setActive] = useState(initialTab);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const reduce = useReducedMotion();

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = products.filter(
      (p) =>
        active === "all" ||
        (active === "travel" && p.travel) ||
        p.category === active ||
        (p.secondaryCategories as string[] | undefined)?.includes(active),
    );
    if (q) {
      result = result.filter((p) =>
        [p.title, p.note, p.priceTier, p.badge ?? "", getCategory(p.category)?.name ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(q),
      );
    }
    const sorted = [...result];
    switch (sort) {
      case "featured":
        sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
        break;
      case "newest":
        sorted.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
        break;
      case "price-asc":
        sorted.sort((a, b) => tierRank[a.priceTier] - tierRank[b.priceTier]);
        break;
      case "price-desc":
        sorted.sort((a, b) => tierRank[b.priceTier] - tierRank[a.priceTier]);
        break;
      case "az":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }
    return sorted;
  }, [products, active, query, sort]);

  return (
    <div>
      {tabs.length > 0 && (
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div role="tablist" aria-label="Filter by category" className="flex min-w-max gap-2 border-b border-ink/10">
            {[{ slug: "all", label: "All" }, ...tabs].map((t) => {
              const selected = active === t.slug;
              return (
                <button
                  key={t.slug}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(t.slug)}
                  className={`relative px-4 py-3 text-xs uppercase tracking-[0.22em] transition-colors ${
                    selected ? "text-ink" : "text-ink/45 hover:text-ink"
                  }`}
                >
                  {t.label}
                  {selected && (
                    <motion.span
                      layoutId="tab-underline"
                      className="absolute inset-x-3 -bottom-px h-px bg-gold"
                      transition={{ duration: reduce ? 0 : 0.35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative flex w-full max-w-sm items-center">
          <span className="sr-only">Search the edit</span>
          <SearchIcon className="pointer-events-none absolute left-4 h-4 w-4 text-ink/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tree of life, lockets, travel case..."
            className="w-full border border-ink/15 bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-ink/35 focus:border-gold focus:outline-none"
          />
        </label>
        <div className="flex items-center gap-4">
          <span className="text-xs uppercase tracking-[0.2em] text-ink/45">
            {list.length} {list.length === 1 ? "piece" : "pieces"}
          </span>
          <label className="flex items-center gap-2">
            <span className="sr-only">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="border border-ink/15 bg-white px-3 py-3 text-xs uppercase tracking-[0.15em] text-ink focus:border-gold focus:outline-none"
            >
              {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {sortLabels[k]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="mt-16 text-center font-serif text-2xl text-ink/60">Nothing matches that search yet.</p>
      ) : (
        <motion.div layout={!reduce} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} priority={i < 4} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

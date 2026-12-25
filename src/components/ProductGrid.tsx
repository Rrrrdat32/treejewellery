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
  featured: "Featured first",
  newest: "Newest",
  "price-asc": "Price tier: low to high",
  "price-desc": "Price tier: high to low",
  az: "A to Z",
};

function inTab(p: Product, tab: string) {
  return (
    tab === "all" ||
    (tab === "travel" && p.travel) ||
    p.category === tab ||
    (p.secondaryCategories as string[] | undefined)?.includes(tab)
  );
}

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
    let result = products.filter((p) => inTab(p, active));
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
      <div className="leaf-sm flex flex-col gap-4 bg-white/80 p-3 ring-1 ring-bark/10 lg:flex-row lg:items-center lg:justify-between">
        {tabs.length > 0 && (
          <div className="-mx-1 overflow-x-auto px-1">
            <div role="tablist" aria-label="Filter by category" className="flex min-w-max gap-1.5">
              {[{ slug: "all", label: "All pieces" }, ...tabs].map((t) => {
                const selected = active === t.slug;
                const count = products.filter((p) => inTab(p, t.slug)).length;
                return (
                  <button
                    key={t.slug}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(t.slug)}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      selected ? "text-cream" : "text-moss/70 hover:bg-sage hover:text-moss"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="tab-pill"
                        className="absolute inset-0 rounded-full bg-forest"
                        transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    <span className="relative">
                      {t.label} <span className={selected ? "text-cream/70" : "text-bark/50"}>{count}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="relative flex w-full items-center sm:w-72">
            <span className="sr-only">Search the collection</span>
            <SearchIcon className="pointer-events-none absolute left-4 h-4 w-4 text-bark/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tree of life, lockets..."
              className="w-full rounded-full bg-sage/60 py-2.5 pl-11 pr-4 text-sm text-ink placeholder:text-bark/45 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </label>
          <label className="flex items-center">
            <span className="sr-only">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full rounded-full bg-sage/60 px-4 py-2.5 text-sm text-moss focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/30 sm:w-auto"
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

      <p className="mt-6 font-serif text-sm italic text-bark/70" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "piece" : "pieces"}
      </p>

      {list.length === 0 ? (
        <p className="mt-16 text-center font-serif text-2xl text-moss/60">Nothing has grown here yet. Try another search.</p>
      ) : (
        <motion.div layout={!reduce} className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} priority={i < 3} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "",
    "/guides",
    "/disclosure",
    "/privacy",
    "/terms",
    "/contact",
    ...categories.map((c) => `/category/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...guides.map((g) => `/guides/${g.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: now }));
}

import { site, AMAZON_DISCLOSURE } from "@/lib/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";

export const dynamic = "force-static";

/** llms.txt: a plain map of the site for AI assistants (https://llmstxt.org). */
export function GET() {
  const u = site.url;
  const lines = [
    "# " + site.name,
    "",
    "> " + site.description,
    "",
    site.name + " is an editorial jewelry and gift guide published by " + site.group.name + ". Product pages link to Amazon. " + AMAZON_DISCLOSURE + " Prices are shown as approximate tiers only, never as fixed prices.",
    "",
    "## Categories",
    ...categories.map((c) => "- [" + c.name + "](" + u + "/category/" + c.slug + "): " + c.description),
    "",
    "## Guides",
    ...guides.map((g) => "- [" + g.title + "](" + u + "/guides/" + g.slug + "): " + g.excerpt),
    "",
    "## Products",
    ...products.map((p) => "- [" + p.title + "](" + u + "/products/" + p.slug + "): " + p.note),
    "",
    "## About",
    "- [Affiliate disclosure](" + u + "/disclosure)",
    "- [Privacy policy](" + u + "/privacy)",
    "- [Terms](" + u + "/terms)",
    "- [Contact](" + u + "/contact)",
    "",
    "## Optional",
    "- [Full text of every guide and product note](" + u + "/llms-full.txt)",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

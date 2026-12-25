import { site, AMAZON_DISCLOSURE } from "@/lib/site";
import { getCategory } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";

export const dynamic = "force-static";

/** llms-full.txt: the full editorial text of the site in one file for AI assistants. */
export function GET() {
  const u = site.url;
  const lines: string[] = [
    "# " + site.name + " (full text)",
    "",
    "> " + site.description,
    "",
    AMAZON_DISCLOSURE + " Prices are approximate tiers only.",
    "",
    "## Guides",
    "",
  ];
  for (const g of guides) {
    lines.push("### " + g.title, u + "/guides/" + g.slug, "", g.excerpt, "");
    for (const s of g.sections) {
      lines.push("#### " + s.heading, "");
      for (const b of s.body) lines.push(b, "");
    }
  }
  lines.push("## Products", "");
  for (const p of products) {
    const c = getCategory(p.category);
    lines.push(
      "### " + p.title,
      u + "/products/" + p.slug,
      "",
      "- Category: " + (c ? c.name : p.category),
      "- Price tier: " + p.priceTier + " (approximate)",
      "- Note: " + p.note,
      "- Styling notes: " + p.stylingNotes,
      "- Who it is for: " + p.whoFor,
      "- Care tip: " + p.careTip,
      "",
    );
  }
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

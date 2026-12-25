import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/data/guides";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Editorial Guides",
  description: "Practical guides to choosing tree of life jewelry, nature-inspired gifts, jewelry metals and care.",
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-site px-5 py-16 lg:px-8 lg:py-20">
      <Reveal>
        <p className="text-[10px] uppercase tracking-luxe text-forest">Editorial guides</p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-ink sm:text-6xl">Choose well, keep it beautiful.</h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/60">
          Short, practical reads on choosing, gifting, materials and care, each linked to the pieces and tools that help.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {guides.map((g, i) => (
          <Reveal key={g.slug} delay={i * 0.06}>
            <Link
              href={`/guides/${g.slug}`}
              className="group flex h-full flex-col border border-ink/10 bg-white p-10 transition duration-500 hover:border-gold/40 motion-safe:hover:-translate-y-1"
            >
              <span className="text-[10px] uppercase tracking-[0.3em] text-forest">{g.label} · {g.readTime}</span>
              <h2 className="mt-5 font-serif text-3xl leading-snug text-ink">{g.title}</h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/60">{g.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-ink/70 group-hover:text-forest">
                Read the guide <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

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
        <p className="inline-flex rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-medium text-forest">Editorial guides</p>
        <h1 className="mt-4 font-serif text-5xl font-medium leading-tight text-moss sm:text-6xl">Choose well, keep it beautiful.</h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/60">
          Short, practical reads on choosing, gifting, materials and care, each linked to the pieces and tools that help.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {guides.map((g, i) => (
          <Reveal key={g.slug} delay={i * 0.06}>
            <Link
              href={`/guides/${g.slug}`}
              className="leaf group flex h-full flex-col bg-white/90 p-10 ring-1 ring-bark/10 transition duration-500 hover:ring-forest/30 motion-safe:hover:-translate-y-1"
            >
              <span className="text-xs font-medium text-forest">{g.label} · {g.readTime}</span>
              <h2 className="mt-5 font-serif text-3xl font-medium leading-snug text-moss">{g.title}</h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/60">{g.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-ink/70 group-hover:text-forest">
                Read the guide <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

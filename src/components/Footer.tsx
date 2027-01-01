import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { CurrentYear } from "./CurrentYear";
import { Disclosure } from "./Disclosure";
import { ShopAllButton } from "./ShopAllButton";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-10 px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="leaf mx-auto max-w-site overflow-hidden bg-sage">
        <div className="relative px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
          <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -right-16 -top-10 h-80 w-80 text-forest/10">
            <path d="M200 380V180M200 260l-60-50M200 230l70-60M200 200l-40-60M140 210c-40 0-70-30-70-70 40 0 70 30 70 70zM270 170c40 0 70-30 70-70-40 0-70 30-70 70zM160 140c-30-20-40-55-25-85 30 20 40 55 25 85z" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
          <div className="relative grid gap-12 lg:grid-cols-[1.3fr_2fr]">
            <div>
              <BrandLogo variant="light" className="h-16" />
              <p className="mt-6 max-w-sm font-serif text-2xl leading-snug text-moss">Rooted in nature. Chosen to be kept.</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/60">
                A curated editorial guide, not a shop: every pick links to Amazon, where you buy directly.
              </p>
              <ShopAllButton label="Check all tree jewellery" className="mt-7" />
            </div>
            <div className="grid gap-10 sm:grid-cols-3">
              <div>
                <h2 className="font-serif text-lg italic text-bark">Explore</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-moss/80">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/category/${c.slug}`} className="transition-colors hover:text-forest">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-serif text-lg italic text-bark">Field guides</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-moss/80">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/guides/${g.slug}`} className="transition-colors hover:text-forest">
                        {g.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-serif text-lg italic text-bark">Tree Jewels</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-moss/80">
                  <li><Link href="/disclosure" className="hover:text-forest">Affiliate disclosure</Link></li>
                  <li><Link href="/privacy" className="hover:text-forest">Privacy</Link></li>
                  <li><Link href="/terms" className="hover:text-forest">Terms</Link></li>
                  <li><Link href="/contact" className="hover:text-forest">Contact</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="relative mt-12 border-t border-dashed border-bark/25 pt-6">
            <Disclosure />
          </div>
        </div>
        <div className="bg-bark text-cream/70">
          <div className="flex flex-col gap-2 px-6 py-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
            <p>
              © <CurrentYear /> {site.domain}. Part of the{" "}
              <a href={site.group.url} target="_blank" rel="noopener noreferrer" className="text-cream underline decoration-gold/60 underline-offset-4 hover:text-gold-light">
                {site.group.domain}
              </a>{" "}
              portfolio ·{" "}
              <a href={site.group.contactUrl} target="_blank" rel="noopener noreferrer" className="text-cream underline decoration-gold/60 underline-offset-4 hover:text-gold-light">
                Contact Ofaba
              </a>{" "}
              ·{" "}
              <a href="mailto:deals@ofaba.com" className="text-cream underline decoration-gold/60 underline-offset-4 hover:text-gold-light">
                deals@ofaba.com
              </a>
            </p>
            <p>Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

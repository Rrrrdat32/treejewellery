"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { ShopAllButton } from "./ShopAllButton";
import { CloseIcon, MenuIcon } from "./Icons";
import { mainNav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-moss px-5 py-2 text-center text-xs text-cream/85">
        This domain &amp; project is for sale.{" "}
        <a
          href={site.group.contactUrl}
          target="_blank"
          rel="noopener"
          className="font-semibold text-gold-light underline underline-offset-2 hover:text-cream"
        >
          Contact us
        </a>
      </div>
      <div className="px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto max-w-site rounded-full border bg-cream/85 backdrop-blur-xl transition-all duration-500 ${
          scrolled ? "border-bark/15 shadow-[0_18px_40px_-28px_rgba(47,79,25,0.6)]" : "border-transparent"
        }`}
      >
        <div className="flex items-center justify-between gap-4 py-1.5 pl-5 pr-2">
          <Link href="/" aria-label="Tree Jewels home" className="shrink-0">
            <BrandLogo variant="light" className="h-11" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "bg-forest/10 text-forest" : "text-moss/75 hover:bg-sage hover:text-moss"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ShopAllButton variant="solid" label="Check all tree jewellery" className="hidden !px-5 !py-2.5 sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-moss lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="leaf mx-auto mt-2 max-w-site bg-moss p-6 text-cream lg:hidden"
          >
            <ul>
              {mainNav.map((item) => (
                <li key={item.href} className="border-b border-cream/10 last:border-0">
                  <Link href={item.href} className="block py-3 font-serif text-2xl">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ShopAllButton variant="gold" label="Check all tree jewellery" className="mt-5 w-full" />
          </motion.nav>
        )}
      </AnimatePresence>
      </div>
    </header>
  );
}

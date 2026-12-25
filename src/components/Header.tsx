"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { ShopAllButton } from "./ShopAllButton";
import { CloseIcon, MenuIcon } from "./Icons";
import { mainNav } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-bark/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-site grid-cols-[1fr_auto_1fr] items-center px-5 py-3 lg:px-8">
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.22em] transition-colors hover:text-forest ${
                pathname === item.href ? "text-forest" : "text-ink/70"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="justify-self-start text-ink lg:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>

        <Link href="/" aria-label="Tree Jewels home" className="justify-self-center">
          <BrandLogo variant="light" className="h-12 sm:h-14" />
        </Link>

        <div className="flex items-center justify-end">
          <ShopAllButton variant="outline" label="Check all tree jewellery" className="hidden sm:inline-flex" />
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-bark/10 lg:hidden"
          >
            <ul className="px-5 py-4">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-3 font-serif text-2xl text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="px-5 pb-6">
              <ShopAllButton label="Check all tree jewellery" className="w-full" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

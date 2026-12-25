"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";

type Variant = "light" | "dark" | "mark";

/**
 * Tree Jewels brand logo.
 * - light: full-colour logo on a transparent background, for ivory and white surfaces
 * - dark:  ivory logo with the amber gem, for moss green and dark surfaces
 * - mark:  the tree canopy on its own, for small spaces
 * Files live in /public/images (tree-jewellery-logo*.png). If an image cannot load,
 * a typographic fallback in the brand colours is shown instead.
 */
export function BrandLogo({ variant = "light", className = "" }: { variant?: Variant; className?: string }) {
  const [failed, setFailed] = useState(false);
  const isDark = variant === "dark";
  const sized = /(^|\s)h-/.test(className);

  if (!failed) {
    if (variant === "mark") {
      return (
        <Image
          src={site.logos.mark}
          alt="Tree Jewels"
          width={560}
          height={255}
          onError={() => setFailed(true)}
          className={`${sized ? "" : "h-10"} w-auto ${className}`}
        />
      );
    }
    return (
      <Image
        src={isDark ? site.logos.dark : site.logos.light}
        alt="Tree Jewels"
        width={1468}
        height={556}
        priority
        onError={() => setFailed(true)}
        className={`${sized ? "" : "h-14"} w-auto ${className}`}
      />
    );
  }

  if (variant === "mark") {
    return (
      <span
        aria-label="Tree Jewels"
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/50 font-serif text-xl text-forest ${className}`}
      >
        T
      </span>
    );
  }

  return (
    <span aria-label="Tree Jewels" className={`inline-flex items-baseline font-serif text-[1.9rem] font-semibold leading-none ${className}`}>
      <span className={isDark ? "text-cream" : "text-forest"}>Tree</span>
      <span className={isDark ? "text-gold-light" : "text-bark"}>Jewels</span>
      <span aria-hidden className="ml-1 inline-block h-2 w-2 rotate-45 bg-gold" />
    </span>
  );
}

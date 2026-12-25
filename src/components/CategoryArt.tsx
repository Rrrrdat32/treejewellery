import type { CategorySlug } from "@/data/categories";

const base = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function LeafIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg {...base} strokeWidth={3} className={className}>
      <path d="M12 52C12 26 28 12 54 10c-2 26-16 42-42 42z" />
      <path d="M12 52c10-12 20-22 32-30" />
    </svg>
  );
}

export function CategoryArt({ slug, className = "h-16 w-16" }: { slug: CategorySlug; className?: string }) {
  const common = { ...base, className };
  switch (slug) {
    case "nature-tree-pendants":
      return (
        <svg {...common}>
          <path d="M14 8c3 12 10 19 18 19s15-7 18-19" opacity=".5" />
          <path d="M32 27v4" />
          <circle cx="32" cy="44" r="13" />
          <path d="M32 54V43M32 47l-5-4M32 45l5-5" />
          <path d="M26 41c-2-1-3-3-2-5 2 0 3 2 2 5zM38 38c2-1 3-3 2-5-2 0-3 2-2 5zM32 40c-1-2-1-4 0-6 1 2 1 4 0 6z" />
        </svg>
      );
    case "gifts-under-100":
      return (
        <svg {...common}>
          <rect x="14" y="29" width="36" height="23" rx="1.5" />
          <rect x="11" y="22" width="42" height="7" rx="1.5" />
          <path d="M32 22v30" />
          <path d="M32 22c-3-7-11-9-11-3 0 3 7 4 11 3z" />
          <path d="M32 22c2-8 10-12 14-8-3 5-9 7-14 8z" />
        </svg>
      );
    case "organizers-travel":
      return (
        <svg {...common}>
          <path d="M14 24l6-8h24l6 8" />
          <rect x="12" y="24" width="40" height="24" rx="2" />
          <path d="M12 34h40M25 34v14M39 34v14" />
        </svg>
      );
    case "care-storage":
      return (
        <svg {...common}>
          <path d="M14 50C14 30 26 18 46 16c-2 20-12 32-32 34z" />
          <path d="M14 50c8-9 15-16 24-22" />
          <path d="M48 32l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" />
        </svg>
      );
    case "editorial-guides":
    default:
      return (
        <svg {...common}>
          <path d="M32 22c-6-4-14-5-20-4v30c6-1 14 0 20 4 6-4 14-5 20-4V18c-6-1-14 0-20 4z" />
          <path d="M32 22v30" />
          <path d="M32 18c0-5 3-8 8-9 0 5-3 8-8 9z" />
        </svg>
      );
  }
}

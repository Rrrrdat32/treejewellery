import Link from "next/link";
import { AMAZON_DISCLOSURE } from "@/lib/site";

export function Disclosure({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={`flex items-start gap-2.5 text-xs leading-relaxed ${tone === "dark" ? "text-cream/60" : "text-ink/55"} ${className}`}>
      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
      <span>
        {AMAZON_DISCLOSURE} Links to Amazon are affiliate links; prices and availability are set by Amazon and can change.{" "}
        <Link href="/disclosure" className="underline decoration-gold/60 underline-offset-4 hover:text-forest">
          Read our disclosure
        </Link>
        .
      </span>
    </p>
  );
}

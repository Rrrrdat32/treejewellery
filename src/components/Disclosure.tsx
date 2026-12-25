import Link from "next/link";
import { AMAZON_DISCLOSURE } from "@/lib/site";

export function Disclosure({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={`text-xs leading-relaxed ${tone === "dark" ? "text-cream/55" : "text-ink/50"} ${className}`}>
      {AMAZON_DISCLOSURE} Links to Amazon are affiliate links; prices and availability are set by Amazon and can change.{" "}
      <Link href="/disclosure" className="underline decoration-gold/50 underline-offset-4 hover:text-gold">
        Read our disclosure
      </Link>
      .
    </p>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { AMAZON_DISCLOSURE } from "@/lib/site";

export const metadata: Metadata = { title: "Affiliate Disclosure" };

export default function DisclosurePage() {
  return (
    <LegalPage title="Affiliate Disclosure" updated="December 2026">
      <p className="font-serif text-2xl text-ink">{AMAZON_DISCLOSURE}</p>
      <p>
        TreeJewellery.com is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program
        designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
      </p>
      <h2>How our links work</h2>
      <p>
        When you click a "View on Amazon" link and make a qualifying purchase, we may earn a small commission. It costs
        you nothing extra, and the price you pay is set by Amazon.
      </p>
      <h2>We are not a shop</h2>
      <ul>
        <li>We do not sell, ship or handle any product. Orders, payment, delivery and returns are handled by Amazon and its sellers.</li>
        <li>Price tiers on this site are approximate. Always check the current price and details on Amazon before you buy.</li>
        <li>Product details can change after we add a piece; the Amazon listing is the final word.</li>
      </ul>
      <h2>Editorial independence</h2>
      <p>
        Pieces are chosen by our editors. Commissions do not decide what we include or how we describe it.
      </p>
      <p>
        Questions? See our <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <p>By using TreeJewellery.com you agree to these terms.</p>
      <h2>Editorial content</h2>
      <p>
        Our content is for general information and inspiration. It is not professional advice. We work to keep it accurate,
        but product details, prices and availability can change at any time.
      </p>
      <h2>Purchases</h2>
      <p>
        We do not sell products. Any purchase you make through a link on this site is made with Amazon or a third-party
        seller, under their terms, and they are responsible for the product, delivery and returns.
      </p>
      <h2>Affiliate links</h2>
      <p>
        Some links are affiliate links. See our <Link href="/disclosure">affiliate disclosure</Link>.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The Tree Jewels name, logo, design and editorial text belong to TreeJewellery.com. Product names and trademarks belong to their
        owners.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        The site is provided "as is". To the extent the law allows, we are not liable for losses arising from the use of
        the site or of products bought through external links.
      </p>
      <h2>Contact</h2>
      <p>
        See our <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact & Acquisitions" };

export default function ContactPage() {
  return (
    <LegalPage title="Contact & Acquisitions" updated="December 2026">
      <p>
        TreeJewellery.com is part of the <a href={site.group.url} target="_blank" rel="noopener noreferrer">{site.group.domain}</a>{" "}
        portfolio of brands and domains.
      </p>
      <h2>Editorial & partnerships</h2>
      <p>
        For editorial questions, corrections or brand partnerships, please get in touch through{" "}
        <a href={site.group.url} target="_blank" rel="noopener noreferrer">{site.group.domain}</a>.
      </p>
      <h2>Acquisition enquiries</h2>
      <p>
        Interested in acquiring TreeJewellery.com or a related brand? Acquisition enquiries are handled by the {site.group.name}{" "}
        team at <a href={site.group.url} target="_blank" rel="noopener noreferrer">{site.group.domain}</a>.
      </p>
      <h2>Orders</h2>
      <p>
        We do not sell or ship products. For an order placed on Amazon, please contact Amazon or the seller directly.
      </p>
    </LegalPage>
  );
}

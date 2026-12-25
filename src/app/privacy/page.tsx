import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        TreeJewellery.com is an editorial guide. We do not offer accounts or checkout, and we do not ask for payment details.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Basic technical data (such as IP address, browser type and pages visited) recorded by our hosting provider to run and secure the site.</li>
        <li>Our newsletter form is not live yet and does not store the email you enter.</li>
      </ul>
      <h2>Amazon and affiliate links</h2>
      <p>
        When you click a link to Amazon, you leave this site. Amazon may use cookies to record that you arrived through
        our link so that a qualifying purchase can be credited. Amazon's own privacy notice applies on Amazon.com.
      </p>
      <h2>Cookies</h2>
      <p>We do not set advertising cookies on this site. If we add analytics later, this policy will be updated first.</p>
      <h2>Your choices</h2>
      <p>
        You can block or delete cookies in your browser settings. For any privacy question, reach us through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The date at the top shows the latest version.</p>
    </LegalPage>
  );
}

import { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection } from "@/components/shared/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use the Claripa website.",
};

const linkClass =
  "text-[#F06A25] font-semibold underline underline-offset-4 hover:text-orange-600 transition-colors";

const sections: LegalSection[] = [
  {
    heading: "Acceptance of Terms",
    body: (
      <p>
        This website is operated by HRT Consulting Private Limited (&quot;Claripa&quot;, &quot;we&quot;, &quot;us&quot;). By using it, you agree to these Terms of Use. If you do not agree, please do not use the website.
      </p>
    ),
  },
  {
    heading: "Use of the Website",
    body: (
      <p>
        You may use this website for lawful purposes only. You must not attempt to gain unauthorised access to it, disrupt its operation, introduce malicious code, or collect data from it by automated means without our written permission.
      </p>
    ),
  },
  {
    heading: "Intellectual Property",
    body: (
      <p>
        The content, design, logos and other materials on this website belong to Claripa or its licensors. You may not copy, reproduce or distribute them without prior written permission.
      </p>
    ),
  },
  {
    heading: "Information and Disclaimer",
    body: (
      <p>
        Content on this website is provided for general information and may change without notice. It is not professional advice, and we give no warranty that it is complete, accurate or error free. Use of any Claripa product or service is governed by its own written agreement.
      </p>
    ),
  },
  {
    heading: "Third-Party Links",
    body: <p>Links to other websites are provided for convenience. We are not responsible for their content or practices.</p>,
  },
  {
    heading: "Limitation of Liability",
    body: (
      <p>
        To the extent permitted by law, Claripa is not liable for any indirect, incidental or consequential loss arising from your use of this website.
      </p>
    ),
  },
  {
    heading: "Governing Law",
    body: <p>These terms are governed by the laws of India, and the courts of Mumbai have jurisdiction over any dispute.</p>,
  },
  {
    heading: "Changes and Contact",
    body: (
      <p>
        We may update these terms from time to time. Questions can be sent through our{" "}
        <Link href="/contact-us" className={linkClass}>Contact Page</Link>.
      </p>
    ),
  },
];

export default function TermsOfUsePage() {
  return <LegalPage title="Terms of Use" lastUpdated="December 2026" sections={sections} />;
}

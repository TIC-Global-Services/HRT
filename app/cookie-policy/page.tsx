import { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection } from "@/components/shared/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How the Claripa website uses cookies, browser storage and analytics.",
};

const linkClass =
  "text-[#F06A25] font-semibold underline underline-offset-4 hover:text-orange-600 transition-colors";

const sections: LegalSection[] = [
  {
    heading: "What Cookies Are",
    body: (
      <p>
        Cookies are small text files a website stores on your device. Similar technologies, such as browser local storage, let a website remember information between visits.
      </p>
    ),
  },
  {
    heading: "What We Store",
    body: (
      <p>
        We save your Accept or Decline choice in your browser&apos;s local storage (<code>claripa_cookie_consent</code>), so that we do not ask again on every visit.
      </p>
    ),
  },
  {
    heading: "Analytics",
    body: (
      <>
        <p>If you select Accept, we load the following services, which set cookies. If you select Decline, they are not loaded.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-[#002E40]">Google Analytics 4</strong> (<code>_ga</code>, <code>_ga_*</code>) measures visits, page views and how visitors reach and use the site. See{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Google&apos;s Privacy Policy
            </a>
            .
          </li>
          <li>
            <strong className="text-[#002E40]">Microsoft Clarity</strong> (<code>_clck</code>, <code>_clsk</code> and related Microsoft cookies) records interactions such as clicks, scrolling and mouse movement as heatmaps and session replays, so we can improve usability. See the{" "}
            <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Microsoft Privacy Statement
            </a>
            .
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: "Your Choices",
    body: (
      <p>
        You can change your choice at any time using Cookie Settings in the website footer. Selecting Decline removes the analytics cookies set for this website and stops analytics. You can also clear or block cookies and site data in your browser settings.
      </p>
    ),
  },
  {
    heading: "Contact Us",
    body: (
      <p>
        Questions about this policy can be sent through our{" "}
        <Link href="/contact-us" className={linkClass}>Contact Page</Link>. See also our{" "}
        <Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link>.
      </p>
    ),
  },
];

export default function CookiePolicyPage() {
  return <LegalPage title="Cookie Policy" lastUpdated="December 2026" sections={sections} />;
}

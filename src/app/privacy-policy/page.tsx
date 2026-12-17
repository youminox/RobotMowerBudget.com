import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_DOMAIN}`,
  description: `Privacy Policy describing data handling, cookies, Google AdSense, Amazon affiliate links, and AI chat logging on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />

      <div className="rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-8 sm:p-10 space-y-5 text-sm leading-relaxed text-[#26353D]">
        <h1 className="font-serif-display text-4xl text-[#131E24]">Privacy Policy</h1>
        <p className="font-mono-tech text-xs text-[#5D6F78]">Last Updated: December 16, 2026</p>

        <p>
          {SITE_DOMAIN} (&quot;we&quot;, &quot;our&quot;, or &quot;the Site&quot;) is owned and operated by{" "}
          <strong>{OWNER_NAME}</strong>, domiciled in <strong>{OWNER_LOCATION}</strong>, contact email{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-[#1E5B3A] underline">
            {OWNER_EMAIL}
          </a>
          . This Privacy Policy explains how information is handled when you visit {SITE_DOMAIN}.
        </p>

        <h2 className="font-serif-display text-2xl text-[#131E24] pt-2">1. Information We Collect</h2>
        <p>
          We do not require user accounts or collect payment card data. When you interact with our interactive 5-Year ROI Calculator, calculations run strictly in your browser. If you voluntarily use the on-site AI Lawn Advisor chat widget, your chat messages, an anonymous browser-generated visitor token, and the page URL are stored securely in our database so we can respond to questions and monitor service quality. Please avoid submitting sensitive personal data inside the chat box.
        </p>

        <h2 className="font-serif-display text-2xl text-[#131E24] pt-2">2. Cookies, Google AdSense &amp; Third-Party Advertising</h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense to serve display advertisements. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Users may opt out of personalized advertising by visiting Google Ads Settings or{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1E5B3A] underline"
          >
            www.aboutads.info
          </a>
          .
        </p>

        <h2 className="font-serif-display text-2xl text-[#131E24] pt-2">3. Amazon Associates Links</h2>
        <p>
          Clicking an Amazon product link directs you to Amazon.com or Amazon.es using an affiliate tracking tag. Amazon operates under its own privacy notice and cookie policy once you leave {SITE_DOMAIN}.
        </p>

        <h2 className="font-serif-display text-2xl text-[#131E24] pt-2">4. Data Deletion &amp; Contact Rights</h2>
        <p>
          You may request access to or deletion of any chat log or email correspondence associated with you at any time by contacting <strong>{OWNER_NAME}</strong> at{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-[#1E5B3A] underline">
            {OWNER_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}

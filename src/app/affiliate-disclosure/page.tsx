import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Amazon Affiliate Disclosure — ${SITE_DOMAIN}`,
  description: `Official Amazon Services LLC Associates Program disclosure and affiliate transparency statement for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Affiliate Disclosure" }]} />

      <div className="rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-8 sm:p-10 space-y-5 text-sm leading-relaxed text-[#26353D]">
        <h1 className="font-serif-display text-4xl text-[#131E24]">Amazon Affiliate Disclosure</h1>
        <p className="font-mono-tech text-xs text-[#5D6F78]">Effective Date: December 16, 2026</p>

        <p className="rounded-2xl border-l-4 border-[#1E5B3A] bg-[#E3EFE8]/45 p-4 font-medium text-[#131E24]">
          {SITE_DOMAIN} is a participant in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.es.
        </p>

        <p>
          <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong> When you click on an Amazon product card, comparison button, or calculator recommendation on this website and complete a purchase on Amazon, we may receive a small referral commission at zero additional cost to you. Product prices and availability on Amazon are subject to change at any time.
        </p>

        <p>
          All outbound commercial links to Amazon are strictly marked with <code>rel=&quot;nofollow sponsored&quot;</code> in compliance with Google Search Essentials and Federal Trade Commission (FTC) endorsement guidelines. Affiliate commissions never influence our Total Cost of Ownership math, model comparisons, or honest trade-offs.
        </p>

        <p>
          This website is owned and operated by <strong>{OWNER_NAME}</strong>, domiciled in{" "}
          <strong>{OWNER_LOCATION}</strong>. Questions regarding our affiliate partnerships may be directed to{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-[#1E5B3A] underline">
            {OWNER_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}

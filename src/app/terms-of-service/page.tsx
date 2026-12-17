import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service — ${SITE_DOMAIN}`,
  description: `Terms of Service governing access to articles, ROI calculators, and hardware comparisons on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />

      <div className="rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-8 sm:p-10 space-y-5 text-sm leading-relaxed text-[#26353D]">
        <h1 className="font-serif-display text-4xl text-[#131E24]">Terms of Service</h1>
        <p className="font-mono-tech text-xs text-[#5D6F78]">Effective Date: December 16, 2026</p>

        <p>
          By accessing or using {SITE_DOMAIN}, operated by <strong>{OWNER_NAME}</strong> ({OWNER_LOCATION}), you agree to be bound by these Terms of Service.
        </p>

        <h2 className="font-serif-display text-2xl text-[#131E24] pt-2">1. Informational &amp; Cost-Estimate Purpose</h2>
        <p>
          All ROI calculations, kWh utility projections, turf maintenance guides, electrical GFCI setup overviews, and hardware comparisons published on {SITE_DOMAIN} are provided strictly for general informational and budgeting purposes. Always follow your local municipal electrical code, homeowner association (HOA) rules, and official manufacturer safety manuals before installing outdoor outlets, roof RTK antennas, or robotic mowing equipment.
        </p>

        <h2 className="font-serif-display text-2xl text-[#131E24] pt-2">2. Product Pricing &amp; Third-Party Retailers</h2>
        <p>
          {SITE_DOMAIN} does not sell physical products directly. All product purchases, warranties, shipping terms, and returns are fulfilled directly by Amazon or the respective manufacturer. Prices displayed in comparison tables reflect estimated US street tiers at the time of editorial review and may vary.
        </p>

        <h2 className="font-serif-display text-2xl text-[#131E24] pt-2">3. Intellectual Property</h2>
        <p>
          All original written guides, tables, SVG graphics, calculator logic, and photography on {SITE_DOMAIN} are copyright {OWNER_NAME}. Brand names and product trademarks belong to their respective owners and are used strictly for comparative editorial identification.
        </p>

        <p>
          Questions regarding these terms may be sent to{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-[#1E5B3A] underline">
            {OWNER_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}

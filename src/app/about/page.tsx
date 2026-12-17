import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${SITE_DOMAIN} & Editorial Evaluation Methodology`,
  description: `Learn how ${SITE_DOMAIN} calculates 5-year robotic lawn mower ROI, evaluates real Amazon hardware models, and maintains strict editorial independence for US homeowners.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About & Methodology" }]} />

      <div className="rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-8 sm:p-10 space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E5B3A]">
          Editorial Standards &amp; Methodology
        </p>
        <h1 className="font-serif-display text-4xl text-[#131E24] sm:text-5xl">
          About {SITE_DOMAIN}
        </h1>
        <p className="text-base leading-relaxed text-[#26353D]">
          {SITE_DOMAIN} is an independent residential lawn automation publication built specifically for United States homeowners weighing the true 5-year economics of switching from weekly lawn mowing services or gas-powered mowers to modern robotic lawn mowers.
        </p>

        <h2 className="font-serif-display text-3xl text-[#131E24] pt-2">
          How We Research &amp; Evaluate Products
        </h2>
        <ul className="space-y-3 text-sm leading-relaxed text-[#26353D]">
          <li>
            <strong>1. Real 5-Year Total Cost of Ownership (TCO):</strong> Every recommendation factors upfront Amazon street pricing, US residential electricity rates ($0.11–$0.34/kWh), annual titanium or stainless razor blade consumption, optional UV shelter costs, and Year-4 lithium-ion battery pack amortization.
          </li>
          <li>
            <strong>2. US Turfgrass &amp; Terrain Verification:</strong> Unlike European guides focused on 1.5-inch perennial ryegrass, we specifically evaluate cutting deck height ceilings (up to 3.6&quot;–4.0&quot; for Tall Fescue, Kentucky Bluegrass, and St. Augustine), AWD hill-climbing grades (45%–80%), and tree-canopy signal resilience across RTK-GPS, 3D LiDAR, AI camera vision, and perimeter-wire models.
          </li>
          <li>
            <strong>3. Verified Amazon Catalog Only:</strong> We evaluate real, widely available brands and exact model numbers (Mammotion, Segway Navimow, Husqvarna, Worx, Dreame, MOVA, ECOVACS, Sunseeker, ANTHBOT, Gardena, Greenworks, EMBerg, 3M, Kolsol) and update specifications whenever hardware revisions ship.
          </li>
          <li>
            <strong>4. Zero Paid Placements:</strong> Manufacturers cannot pay for rankings, scores, or editorial verdicts. Revenue comes solely from transparent Amazon Associates affiliate links and non-intrusive display advertising.
          </li>
        </ul>

        <div className="rounded-2xl border border-[#131E24]/10 bg-[#F5F2EB] p-5 text-sm text-[#26353D]">
          <p className="font-bold text-[#131E24]">Publisher &amp; Ownership</p>
          <p className="mt-1">
            {SITE_DOMAIN} is owned and operated by <strong>{OWNER_NAME}</strong>, domiciled in{" "}
            <strong>{OWNER_LOCATION}</strong>. Editorial inquiries, spec corrections, and privacy requests can be sent directly to{" "}
            <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-[#1E5B3A] underline">
              {OWNER_EMAIL}
            </a>
            .
          </p>
        </div>

        <p className="text-sm text-[#4A5961]">
          Ready to run your yard numbers?{" "}
          <Link href="/calculator/" className="font-bold text-[#1E5B3A] underline">
            Open the 5-Year ROI Calculator →
          </Link>
        </p>
      </div>
    </div>
  );
}

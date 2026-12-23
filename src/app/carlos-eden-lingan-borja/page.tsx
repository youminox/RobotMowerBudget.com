import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const PAGE_CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  description: `Official ownership, editorial accountability, and publisher profile for Carlos Eden Lingan Borja (Charlie Lingan), founder and legal operator of ${SITE_DOMAIN}.`,
  alternates: {
    canonical: PAGE_CANONICAL,
  },
  openGraph: {
    type: "profile",
    url: PAGE_CANONICAL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Meet the legal owner and editorial director behind ${SITE_DOMAIN}, our 5-year robotic lawn mower TCO calculator, and independent US turf automation guides.`,
  },
};

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_CANONICAL}#profilepage`,
    url: PAGE_CANONICAL,
    name: `Carlos Eden Lingan Borja — Owner of ${SITE_DOMAIN}`,
    inLanguage: "en-US",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${PAGE_CANONICAL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Founder, Legal Owner & Editorial Director",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
      knowsAbout: [
        "Robotic Lawn Mower Total Cost of Ownership",
        "Residential Lawn Automation Economics",
        "Digital Publishing & Brand Development",
        "Consumer Hardware Evaluation",
      ],
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Owner & Publisher" },
        ]}
      />

      {/* Variant 2: Dark Architectural Blueprint Masthead */}
      <section className="blueprint-grid-dark relative overflow-hidden rounded-3xl border border-[#131E24]/15 bg-[#131E24] p-8 text-[#F5F2EB] sm:p-11">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-full border border-[#C47A2C]/40 bg-[#C47A2C]/15 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#E9A95F]">
            Verified Site Ownership · {SITE_DOMAIN}
          </span>
          <span className="inline-flex items-center rounded-full border border-[#F5F2EB]/15 bg-[#F5F2EB]/8 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#F5F2EB]/80">
            E-E-A-T · AdSense · Amazon Associates
          </span>
        </div>

        <h1 className="mt-5 font-serif-display text-4xl leading-tight text-[#FDFBF7] sm:text-5xl">
          CARLOS EDEN LINGAN BORJA
          <span className="mt-1 block text-2xl italic text-[#E9A95F] sm:text-3xl">
            Better Known as Charlie Lingan
          </span>
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#F5F2EB]/82">
          {SITE_DOMAIN} is independently owned and operated by{" "}
          <strong className="text-white">
            {OWNER_NAME}, better known as Charlie Lingan
          </strong>
          — serving as founder, legal proprietor, and editorial director of the publication from{" "}
          {OWNER_LOCATION}. Every robotic mower benchmark, 5-year yard cost worksheet, and buyer
          comparison published on this domain carries direct publisher accountability.
        </p>

        <div className="mt-7 grid gap-3 border-t border-[#F5F2EB]/12 pt-6 sm:grid-cols-3">
          <div className="rounded-xl border border-[#F5F2EB]/10 bg-[#F5F2EB]/5 px-4 py-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#E9A95F]">
              Legal Proprietor
            </p>
            <p className="mt-1 text-sm font-semibold text-white">{OWNER_NAME}</p>
          </div>
          <div className="rounded-xl border border-[#F5F2EB]/10 bg-[#F5F2EB]/5 px-4 py-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#E9A95F]">
              Editorial Mandate
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              US Lawn Automation &amp; 5-Year TCO Math
            </p>
          </div>
          <div className="rounded-xl border border-[#F5F2EB]/10 bg-[#F5F2EB]/5 px-4 py-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#E9A95F]">
              Direct Contact
            </p>
            <p className="mt-1 font-mono-tech text-xs font-semibold text-white">info@charlielingan.com</p>
          </div>
        </div>
      </section>

      {/* Variant 2: Asymmetric Two-Column Editorial & Credentials Split */}
      <div className="mt-8 grid gap-7 lg:grid-cols-12">
        {/* Left Main Editorial Column */}
        <div className="space-y-7 lg:col-span-7">
          <section className="rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-7 sm:p-9">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
              01 · Legal &amp; Editorial Governance
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[#131E24]">
              Ownership Accountability Behind RobotMowerBudget.com
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#26353D]">
              Transparency in digital publishing starts with naming the real person accountable for
              every spreadsheet, specification check, and recommendation. {SITE_DOMAIN} is wholly
              owned by <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>,
              who oversees legal compliance, editorial standards, and technical accuracy across all
              cost guides and interactive calculators on the site.
            </p>
            <p className="mt-3.5 text-sm leading-relaxed text-[#26353D]">
              This public ownership declaration is maintained in full alignment with{" "}
              <strong>Google AdSense</strong> publisher policies, the{" "}
              <strong>Amazon Associates Operating Agreement</strong>, and Google{" "}
              <strong>E-E-A-T</strong> (Experience, Expertise, Authoritativeness, and
              Trustworthiness) guidelines—so homeowners evaluating high-ticket yard robotics always
              know who stands behind our cost projections and disclosures.
            </p>
          </section>

          <section className="rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-7 sm:p-9">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
              02 · Mission &amp; Lawn Cost Methodology
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[#131E24]">
              Why RobotMowerBudget.com Calculates 5-Year Robotic Mower Economics
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#26353D]">
              Most robotic lawn mower listings highlight an upfront sticker price while ignoring
              what US homeowners actually spend over five mowing seasons. {SITE_DOMAIN} was built to
              replace vague marketing claims with transparent 5-year Total Cost of Ownership models
              that compare robotic mowers head-to-head against weekly US lawn care crews charging
              $50 to $110 per visit and traditional gas push mowers.
            </p>
            <p className="mt-3.5 text-sm leading-relaxed text-[#26353D]">
              Inside our interactive{" "}
              <Link href="/calculator/" className="font-semibold text-[#1E5B3A] underline">
                5-Year ROI Calculator
              </Link>{" "}
              and hardware breakdowns, we factor local residential electricity kWh rates, annual
              blade-kit consumption, Year-4 lithium battery amortization, slope traction limits, and
              wire-free RTK or 3D LiDAR performance. Our goal is to help readers reach confident,
              data-backed buying decisions with honest trade-offs that save both weekend hours and
              long-term household budget.
            </p>
          </section>
        </div>

        {/* Right Sidebar: Business Trajectory + Single Official Founder Link */}
        <aside className="space-y-7 lg:col-span-5">
          <section className="blueprint-grid rounded-3xl border border-[#1E5B3A]/25 bg-[#FDFBF7] p-7">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
              03 · Entrepreneurial Track Record
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[#131E24]">
              Multi-Brand Stewardship: You Minox, Venzzio &amp; Proflimsa
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#26353D]">
              Beyond publishing residential lawn automation guides on {SITE_DOMAIN}, Charlie Lingan
              is an active digital entrepreneur and builder of established commercial brands spanning
              specialized consumer publishing, e-commerce operations, and service-driven ventures.
            </p>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-[#131E24]/10 bg-[#F5F2EB] px-4 py-3.5">
                <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.1em] text-[#131E24]">
                  You Minox
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#394B54]">
                  Established digital consumer brand built around disciplined product research,
                  clear buyer education, and long-term audience trust.
                </p>
              </div>
              <div className="rounded-2xl border border-[#131E24]/10 bg-[#F5F2EB] px-4 py-3.5">
                <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.1em] text-[#131E24]">
                  Venzzio
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#394B54]">
                  Commercial venture reflecting structured brand architecture, operational rigor,
                  and customer-centered product positioning.
                </p>
              </div>
              <div className="rounded-2xl border border-[#131E24]/10 bg-[#F5F2EB] px-4 py-3.5">
                <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.1em] text-[#131E24]">
                  Proflimsa
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#394B54]">
                  Real-world service and operational brand demonstrating hands-on business execution
                  outside purely digital publishing.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-[#C47A2C]/30 bg-[#EAE4D7]/55 p-7">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A8641D]">
              04 · Official Founder Hub
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[#131E24]">
              Founder Dossier for RobotMowerBudget.com Readers
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#26353D]">
              Readers who want to verify Charlie Lingan&apos;s broader publishing portfolio,
              entrepreneurial background, and ongoing digital projects outside lawn mower cost
              analysis can visit{" "}
              <a
                href="https://charlielingan.com"
                className="font-semibold text-[#1E5B3A] underline decoration-[#1E5B3A]/50 underline-offset-4 hover:text-[#131E24]"
              >
                charlielingan.com
              </a>{" "}
              for direct background details and official biographical context.
            </p>
          </section>
        </aside>
      </div>

      {/* Bottom Full-Width Direct Official Contact Band */}
      <section className="mt-8 rounded-3xl border border-[#131E24]/12 bg-[#E3EFE8]/55 p-7 sm:p-9">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
              05 · Direct Publisher Communication
            </p>
            <h2 className="mt-1.5 font-serif-display text-3xl text-[#131E24]">
              Direct Desk for RobotMowerBudget.com Corrections &amp; Inquiries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#26353D]">
              Spotted a specification update on a wire-free robotic mower, want to suggest a utility
              rate assumption for our 5-year TCO calculator, or reaching out regarding editorial
              questions, compliance notices, or commercial inquiries? Send a direct email to{" "}
              <a
                href="mailto:info@charlielingan.com"
                className="font-mono-tech font-bold text-[#1E5B3A] underline underline-offset-4 hover:text-[#131E24]"
              >
                info@charlielingan.com
              </a>{" "}
              and it will reach the publisher&apos;s inbox directly.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="mailto:info@charlielingan.com"
              className="inline-flex items-center justify-center rounded-xl bg-[#1E5B3A] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition-colors hover:bg-[#131E24]"
            >
              Email info@charlielingan.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

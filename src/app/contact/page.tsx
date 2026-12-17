import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import OpenChatButton from "@/components/OpenChatButton";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact ${SITE_DOMAIN}`,
  description: `Contact the editorial team and owner of ${SITE_DOMAIN} for hardware spec updates, ROI calculator feedback, or legal inquiries.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <div className="rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-8 sm:p-10 space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E5B3A]">
          Direct Support &amp; Editorial Desk
        </p>
        <h1 className="font-serif-display text-4xl text-[#131E24]">Contact {SITE_DOMAIN}</h1>
        <p className="text-base leading-relaxed text-[#394B54]">
          Have a question about our 5-year robotic lawn mower cost models, need a hardware spec verified, or want to reach the publisher regarding legal or privacy notices? Use our direct email or live AI Lawn Advisor below.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#131E24]/12 bg-[#F5F2EB] p-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#5D6F78]">
              Publisher &amp; Editorial Email
            </p>
            <p className="mt-2 text-lg font-bold text-[#131E24]">{OWNER_NAME}</p>
            <p className="text-xs text-[#5D6F78]">{OWNER_LOCATION}</p>
            <a
              href={`mailto:${OWNER_EMAIL}`}
              className="mt-3 inline-block font-mono-tech text-sm font-bold text-[#1E5B3A] underline"
            >
              {OWNER_EMAIL}
            </a>
          </div>

          <div className="rounded-2xl border border-[#1E5B3A]/25 bg-[#E3EFE8]/45 p-5 flex flex-col justify-between">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#1E5B3A]">
                Instant Yard Sizing &amp; Model Help
              </p>
              <p className="mt-2 text-sm text-[#131E24]">
                Ask our live AI Lawn Advisor for immediate help comparing acreage, steep slopes, tree canopy, or Amazon accessories.
              </p>
            </div>
            <div className="mt-4">
              <OpenChatButton label="Open Live Lawn ROI Advisor" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

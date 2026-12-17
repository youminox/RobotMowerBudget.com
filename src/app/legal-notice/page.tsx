import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Legal Notice — ${SITE_DOMAIN}`,
  description: `Official website ownership and legal imprint for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Legal Notice" }]} />

      <div className="rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-8 sm:p-10 space-y-5 text-sm leading-relaxed text-[#26353D]">
        <h1 className="font-serif-display text-4xl text-[#131E24]">Legal Notice</h1>

        <dl className="grid gap-3 rounded-2xl border border-[#131E24]/10 bg-[#F5F2EB] p-5 sm:grid-cols-2">
          <div>
            <dt className="font-mono-tech text-[11px] uppercase text-[#5D6F78]">Website Domain</dt>
            <dd className="font-bold text-[#131E24]">{SITE_DOMAIN}</dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[11px] uppercase text-[#5D6F78]">Owner &amp; Operator</dt>
            <dd className="font-bold text-[#131E24]">{OWNER_NAME}</dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[11px] uppercase text-[#5D6F78]">Domicile</dt>
            <dd className="font-bold text-[#131E24]">{OWNER_LOCATION}</dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[11px] uppercase text-[#5D6F78]">Official Contact Email</dt>
            <dd className="font-bold text-[#1E5B3A]">
              <a href={`mailto:${OWNER_EMAIL}`} className="underline">
                {OWNER_EMAIL}
              </a>
            </dd>
          </div>
        </dl>

        <p>
          {SITE_DOMAIN} is an independent digital publishing property owned by {OWNER_NAME} and is not affiliated with, endorsed by, or officially connected to Husqvarna, Segway Navimow, Mammotion, Worx, Dreame, MOVA, ECOVACS, Sunseeker, ANTHBOT, Gardena, or Greenworks. All trademarks remain the property of their respective holders.
        </p>
      </div>
    </div>
  );
}

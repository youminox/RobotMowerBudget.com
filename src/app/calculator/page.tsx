import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import RobotMowerRoiCalculator from "@/components/RobotMowerRoiCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "US Robot Lawn Mower 5-Year ROI & Break-Even Calculator",
  description:
    "Calculate your 1-year, 3-year, and 5-year cost of a robot lawn mower vs. hiring a US lawn service or using a gas push/riding mower—including kWh electricity, titanium blades, and battery replacement.",
  alternates: {
    canonical: `${SITE_URL}/calculator/`,
  },
};

const US_REGIONAL_BENCHMARKS = [
  { region: "Sunbelt (FL, TX, AZ, SoCal)", season: "40–46 weeks", kwh: "$0.14–$0.28/kWh", crewAvg: "$2,200–$3,400/yr", payback: "7–11 months" },
  { region: "Southeast (GA, NC, SC, TN)", season: "34–38 weeks", kwh: "$0.13–$0.15/kWh", crewAvg: "$1,850–$2,700/yr", payback: "9–13 months" },
  { region: "Mid-Atlantic & Transition (VA, PA, OH)", season: "28–32 weeks", kwh: "$0.15–$0.18/kWh", crewAvg: "$1,550–$2,300/yr", payback: "11–16 months" },
  { region: "Northeast & New England (NY, MA, CT)", season: "26–28 weeks", kwh: "$0.23–$0.31/kWh", crewAvg: "$1,700–$2,600/yr", payback: "11–15 months" },
  { region: "Upper Midwest (IL, MI, MN, WI)", season: "24–27 weeks", kwh: "$0.15–$0.18/kWh", crewAvg: "$1,350–$1,950/yr", payback: "14–19 months" },
  { region: "Pacific Northwest (WA, OR)", season: "30–36 weeks", kwh: "$0.11–$0.14/kWh", crewAvg: "$1,800–$2,550/yr", payback: "10–14 months" },
];

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "5-Year ROI Calculator" },
        ]}
      />

      <header className="max-w-3xl">
        <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E5B3A]">
          Interactive Financial Model
        </p>
        <h1 className="mt-2 font-serif-display text-4xl text-[#131E24] sm:text-5xl">
          Robot Lawn Mower 5-Year ROI &amp; Operating Cost Calculator
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#394B54]">
          Adjust your mowable square footage, steepest hill grade, tree cover, US climate mowing weeks, and local lawn care crew quotes to model true 5-year Total Cost of Ownership and break-even timing.
        </p>
      </header>

      <RobotMowerRoiCalculator />

      <section className="mt-12 rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-6 sm:p-8">
        <h2 className="font-serif-display text-3xl text-[#131E24]">
          US Regional Mowing Season, Electricity &amp; Payback Benchmarks
        </h2>
        <p className="mt-2 text-sm text-[#4A5961]">
          Typical break-even estimates based on a 0.35-acre suburban lawn comparing a $1,299–$1,799 wire-free robot mower against standard weekly residential mowing crews.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#131E24]/15 font-mono-tech text-[11px] uppercase tracking-wider text-[#5D6F78]">
                <th className="py-3 pr-4">US Climate Region</th>
                <th className="py-3 pr-4">Mowing Season</th>
                <th className="py-3 pr-4">Avg. Electric Rate</th>
                <th className="py-3 pr-4">Annual Crew Spend</th>
                <th className="py-3">Typical Payback</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#131E24]/8 text-[#131E24]">
              {US_REGIONAL_BENCHMARKS.map((row) => (
                <tr key={row.region}>
                  <td className="py-3.5 pr-4 font-semibold">{row.region}</td>
                  <td className="py-3.5 pr-4 font-mono-tech text-xs">{row.season}</td>
                  <td className="py-3.5 pr-4 font-mono-tech text-xs">{row.kwh}</td>
                  <td className="py-3.5 pr-4 font-mono-tech text-xs text-[#A8641D] font-semibold">
                    {row.crewAvg}
                  </td>
                  <td className="py-3.5 font-mono-tech text-xs font-bold text-[#1E5B3A]">
                    {row.payback}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AmazonAffiliateBox
        products={[
          AMAZON_CATALOG.SEGWAY_I105N,
          AMAZON_CATALOG.MAMMOTION_LUBA2_3000,
          AMAZON_CATALOG.EMBERG_TITANIUM_BLADES,
        ]}
        heading="Top ROI Hardware & Low-Cost Maintenance Kits"
        subheading="High-payback wire-free units and titanium blade packs that keep annual maintenance under $45."
      />
    </div>
  );
}

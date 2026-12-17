"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AMAZON_CATALOG,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

type SlopeLevel = "flat" | "moderate" | "steep";
type CanopyLevel = "open" | "partial" | "dense";
type DiyMowerType = "gas-push" | "battery-push" | "riding-tractor";

function matchBestHardware(
  acres: number,
  slope: SlopeLevel,
  canopy: CanopyLevel
): { product: AmazonProductRecommendation; estPrice: number; reason: string } {
  if (canopy === "dense" && slope !== "steep") {
    if (acres <= 0.3) {
      return {
        product: AMAZON_CATALOG.MOVA_1000,
        estPrice: 1099,
        reason: "Zero-antenna 3D LiDAR eliminates satellite dropouts beneath dense mature trees.",
      };
    }
    if (acres <= 0.65) {
      return {
        product: AMAZON_CATALOG.DREAME_A1_PRO,
        estPrice: 1799,
        reason: "360° 3D OmniSense LiDAR navigates reliably under heavy tree cover with zero RTK pole.",
      };
    }
    return {
      product: AMAZON_CATALOG.HUSQVARNA_450X_NERA,
      estPrice: 3499,
      reason: "Physical boundary wire or hybrid EPOS guarantees uninterrupted mowing under heavy canopy on 1+ acre lots.",
    };
  }

  if (slope === "steep") {
    if (acres <= 0.35) {
      return {
        product: AMAZON_CATALOG.MAMMOTION_LUBA_MINI,
        estPrice: 1699,
        reason: "Compact true 4-wheel AWD climbs 80% (38°) slopes where 2WD rear-drive units slide.",
      };
    }
    if (acres <= 0.85) {
      return {
        product: AMAZON_CATALOG.MAMMOTION_LUBA2_3000,
        estPrice: 2599,
        reason: "True AWD + 15.7-inch dual cutting discs handle steep embankments and 0.75-acre grades effortlessly.",
      };
    }
    return {
      product: AMAZON_CATALOG.MAMMOTION_LUBA2_5000H,
      estPrice: 2999,
      reason: "High-cut 4.0\" AWD chassis engineered for hilly 1-to-1.5 acre US Tall Fescue or Zoysia properties.",
    };
  }

  if (acres <= 0.16) {
    return {
      product: AMAZON_CATALOG.SEGWAY_I105N,
      estPrice: 949,
      reason: "Fastest 5-year payback under $1,000 for 1/8-acre suburban yards with RTK + AI Vision.",
    };
  }
  if (acres <= 0.32) {
    return {
      product: AMAZON_CATALOG.SEGWAY_I110N,
      estPrice: 1299,
      reason: "Amazon's #1 wire-free suburban pick for 1/4-acre lawns with effortless 15-minute app mapping.",
    };
  }
  if (acres <= 0.75) {
    return {
      product: AMAZON_CATALOG.ECOVACS_GOAT_A2500,
      estPrice: 2199,
      reason: "32V dual-blade cutting speed keeps 1/2-to-3/4 acre properties freshly striped with short recharge cycles.",
    };
  }
  return {
    product: AMAZON_CATALOG.SEGWAY_X350,
    estPrice: 3199,
    reason: "High-efficiency 6-blade disc and fast charging cover 1-to-2 acre US estates at a fraction of crew cost.",
  };
}

export default function RobotMowerRoiCalculator({ compact = false }: { compact?: boolean }) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");
  const [acres, setAcres] = useState<number>(0.35);
  const [slope, setSlope] = useState<SlopeLevel>("moderate");
  const [canopy, setCanopy] = useState<CanopyLevel>("partial");
  const [seasonWeeks, setSeasonWeeks] = useState<number>(32);
  const [crewVisitCost, setCrewVisitCost] = useState<number>(65);
  const [crewFrequency, setCrewFrequency] = useState<"weekly" | "biweekly">("weekly");
  const [kwhRate, setKwhRate] = useState<number>(0.16);
  const [diyType, setDiyType] = useState<DiyMowerType>("gas-push");
  const [hourlyValue, setHourlyValue] = useState<number>(25);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const calc = useMemo(() => {
    const sqFt = Math.round(acres * 43560);
    const match = matchBestHardware(acres, slope, canopy);

    // 1. Robot Mower 5-Year TCO
    const robotUpfront = match.estPrice;
    const garageAndMount = 165; // optional UV garage + RTK mount
    const annualKwh = Math.round(acres * 95 * (seasonWeeks / 32) + 18); // realistic 40–220 kWh/yr
    const annualElectric = annualKwh * kwhRate;
    const annualBlades = Math.max(24, Math.round(acres * 48)); // 1-2 packs titanium blades/yr
    const year4Battery = acres > 0.75 ? 290 : 185;
    const annualRobotOps = annualElectric + annualBlades;

    const robot1Yr = robotUpfront + garageAndMount + annualRobotOps;
    const robot3Yr = robotUpfront + garageAndMount + annualRobotOps * 3;
    const robot5Yr = robotUpfront + garageAndMount + annualRobotOps * 5 + year4Battery;

    // 2. Professional US Lawn Care Service 5-Year TCO
    const visitsPerYear = crewFrequency === "weekly" ? seasonWeeks : Math.ceil(seasonWeeks / 2);
    const annualCrew = visitsPerYear * crewVisitCost;
    const crew1Yr = annualCrew;
    const crew3Yr = annualCrew * 3;
    const crew5Yr = annualCrew * 5;

    // 3. DIY Push or Riding Mower 5-Year TCO (Hardware + Fuel/Maintenance + Time)
    const diyUpfront =
      diyType === "gas-push" ? 580 : diyType === "battery-push" ? 680 : 2850;
    const hoursPerCut =
      diyType === "riding-tractor"
        ? Math.max(0.55, acres * 0.95)
        : Math.max(0.65, acres * 2.4);
    const annualHoursMowing = Number((hoursPerCut * seasonWeeks).toFixed(1));
    const annualDiyFuelMaint =
      diyType === "gas-push"
        ? Math.round(acres * 115 + 75) // gas, oil, spark plug, air filter, blade sharpening
        : diyType === "battery-push"
        ? Math.round(acres * 22 + 95) // electric charging + 56V pack wear amortization
        : Math.round(acres * 190 + 210); // tractor fuel, belts, oil, winter service
    const annualDiyTimeCost = annualHoursMowing * hourlyValue;

    const diy1YrCash = diyUpfront + annualDiyFuelMaint;
    const diy5YrCash = diyUpfront + annualDiyFuelMaint * 5;
    const diy5YrWithTime = diy5YrCash + annualDiyTimeCost * 5;

    // Break-even vs Lawn Crew (in mowing-season months & calendar months)
    const monthlyCrewAvg = annualCrew / 12;
    const monthlyRobotOps = annualRobotOps / 12;
    const netMonthlySavings = monthlyCrewAvg - monthlyRobotOps;
    const breakEvenMonths =
      netMonthlySavings > 0
        ? Math.ceil((robotUpfront + garageAndMount) / netMonthlySavings)
        : 999;

    const savings5YrVsCrew = crew5Yr - robot5Yr;
    const hoursReclaimed5Yr = Math.round(annualHoursMowing * 5 * 0.85); // accounting for 15% edge touch-ups

    return {
      sqFt,
      match,
      annualKwh,
      annualElectric,
      annualBlades,
      year4Battery,
      robot1Yr,
      robot3Yr,
      robot5Yr,
      visitsPerYear,
      annualCrew,
      crew1Yr,
      crew3Yr,
      crew5Yr,
      diy1YrCash,
      diy5YrCash,
      diy5YrWithTime,
      annualHoursMowing,
      hoursReclaimed5Yr,
      breakEvenMonths,
      savings5YrVsCrew,
    };
  }, [acres, slope, canopy, seasonWeeks, crewVisitCost, crewFrequency, kwhRate, diyType, hourlyValue]);

  const maxBar = Math.max(calc.crew5Yr, calc.robot5Yr, calc.diy5YrWithTime, 1000);
  const amazonHref = buildAmazonUrl(calc.match.product, region);

  return (
    <section
      id="roi-calculator"
      className={`rounded-3xl border border-[#131E24]/15 bg-[#FDFBF7] shadow-lg overflow-hidden ${
        compact ? "" : "my-8"
      }`}
    >
      <div className="border-b border-[#131E24]/10 bg-[#131E24] px-6 py-5 text-[#F5F2EB] sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#7AD3A2]">
              Interactive US Residential TCO Engine
            </p>
            <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl">
              Robot Mower vs. Lawn Service &amp; Push Mower Calculator
            </h2>
          </div>
          <span className="rounded-full border border-[#F5F2EB]/20 bg-white/10 px-3 py-1 font-mono-tech text-xs text-[#F5F2EB]">
            {calc.sqFt.toLocaleString()} sq ft ({acres.toFixed(2)} ac)
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Left column: Architectural inputs */}
        <div className="space-y-6 border-b border-[#131E24]/10 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#131E24]">
              <label htmlFor="acres-slider">Mowable Lawn Area (Excl. House &amp; Beds)</label>
              <span className="font-mono-tech text-[#1E5B3A]">
                {acres.toFixed(2)} acres · {calc.sqFt.toLocaleString()} sq ft
              </span>
            </div>
            <input
              id="acres-slider"
              type="range"
              min={0.125}
              max={2.0}
              step={0.025}
              value={acres}
              onChange={(e) => setAcres(parseFloat(e.target.value))}
              className="mt-2.5 w-full accent-[#1E5B3A] cursor-pointer"
            />
            <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-[#5D6F78]">
              <span>0.12 ac</span>
              <span>0.25 ac</span>
              <span>0.50 ac</span>
              <span>1.0 ac</span>
              <span>2.0 ac</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="block text-xs font-semibold text-[#131E24] mb-1.5">
                Steepest Yard Slope
              </span>
              <div className="grid gap-1.5">
                {(
                  [
                    ["flat", "Flat (<15%)"],
                    ["moderate", "Rolling (15–35%)"],
                    ["steep", "Steep Hill (35–80%)"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSlope(val)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                      slope === val
                        ? "border-[#1E5B3A] bg-[#E3EFE8] text-[#131E24] font-bold"
                        : "border-[#131E24]/12 bg-[#F5F2EB]/60 text-[#394B54] hover:border-[#131E24]/30"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#131E24] mb-1.5">
                Tree Cover / Sky View
              </span>
              <div className="grid gap-1.5">
                {(
                  [
                    ["open", "Open Sky (RTK Ideal)"],
                    ["partial", "Partial Trees"],
                    ["dense", "Dense Tree Canopy"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setCanopy(val)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                      canopy === val
                        ? "border-[#1E5B3A] bg-[#E3EFE8] text-[#131E24] font-bold"
                        : "border-[#131E24]/12 bg-[#F5F2EB]/60 text-[#394B54] hover:border-[#131E24]/30"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="crew-rate" className="block text-xs font-semibold text-[#131E24]">
                Lawn Crew Cost / Visit
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-[#131E24]/15 bg-[#F5F2EB]/60 px-3 py-2">
                <span className="font-mono-tech text-xs text-[#5D6F78]">$</span>
                <input
                  id="crew-rate"
                  type="number"
                  min={25}
                  max={250}
                  value={crewVisitCost}
                  onChange={(e) => setCrewVisitCost(Math.max(20, Number(e.target.value) || 0))}
                  className="w-full bg-transparent pl-1 font-mono-tech text-sm font-bold text-[#131E24] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="crew-freq" className="block text-xs font-semibold text-[#131E24]">
                Crew Visit Cadence
              </label>
              <select
                id="crew-freq"
                value={crewFrequency}
                onChange={(e) => setCrewFrequency(e.target.value as "weekly" | "biweekly")}
                className="mt-1.5 w-full rounded-xl border border-[#131E24]/15 bg-[#F5F2EB]/60 px-3 py-2 text-xs font-semibold text-[#131E24]"
              >
                <option value="weekly">Weekly ({seasonWeeks} cuts/yr)</option>
                <option value="biweekly">Bi-Weekly ({Math.ceil(seasonWeeks / 2)} cuts/yr)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="season-weeks" className="block text-xs font-semibold text-[#131E24]">
                US Climate Mowing Season
              </label>
              <select
                id="season-weeks"
                value={seasonWeeks}
                onChange={(e) => setSeasonWeeks(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#131E24]/15 bg-[#F5F2EB]/60 px-3 py-2 text-xs font-semibold text-[#131E24]"
              >
                <option value={26}>North / Midwest (26 wks)</option>
                <option value={32}>Transition / Mid-Atlantic (32 wks)</option>
                <option value={42}>Sunbelt FL / TX / CA (42 wks)</option>
              </select>
            </div>

            <div>
              <label htmlFor="kwh-rate" className="block text-xs font-semibold text-[#131E24]">
                Electricity Rate ($/kWh)
              </label>
              <input
                id="kwh-rate"
                type="number"
                step={0.01}
                min={0.08}
                max={0.55}
                value={kwhRate}
                onChange={(e) => setKwhRate(Math.max(0.05, Number(e.target.value) || 0.16))}
                className="mt-1.5 w-full rounded-xl border border-[#131E24]/15 bg-[#F5F2EB]/60 px-3 py-2 font-mono-tech text-sm font-bold text-[#131E24]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="diy-type" className="block text-xs font-semibold text-[#131E24]">
                DIY Mower Comparison
              </label>
              <select
                id="diy-type"
                value={diyType}
                onChange={(e) => setDiyType(e.target.value as DiyMowerType)}
                className="mt-1.5 w-full rounded-xl border border-[#131E24]/15 bg-[#F5F2EB]/60 px-3 py-2 text-xs font-semibold text-[#131E24]"
              >
                <option value="gas-push">Gas Push Mower ($580)</option>
                <option value="battery-push">56V Cordless Push ($680)</option>
                <option value="riding-tractor">Riding Lawn Tractor ($2,850)</option>
              </select>
            </div>

            <div>
              <label htmlFor="time-val" className="block text-xs font-semibold text-[#131E24]">
                Your Time Value ($/hr)
              </label>
              <input
                id="time-val"
                type="number"
                min={0}
                max={150}
                value={hourlyValue}
                onChange={(e) => setHourlyValue(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-xl border border-[#131E24]/15 bg-[#F5F2EB]/60 px-3 py-2 font-mono-tech text-sm font-bold text-[#131E24]"
              />
            </div>
          </div>
        </div>

        {/* Right column: Financial verdict, visual bars & matched Amazon unit */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 bg-[#F5F2EB]/45">
          <div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[#1E5B3A]/25 bg-[#E3EFE8]/60 p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#1E5B3A]">
                  5-Yr Savings vs Crew
                </p>
                <p className="mt-1 font-serif-display text-2xl sm:text-3xl text-[#131E24]">
                  {calc.savings5YrVsCrew >= 0
                    ? `$${Math.round(calc.savings5YrVsCrew).toLocaleString()}`
                    : `-$${Math.abs(Math.round(calc.savings5YrVsCrew)).toLocaleString()}`}
                </p>
              </div>
              <div className="rounded-2xl border border-[#131E24]/12 bg-white p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#5D6F78]">
                  Break-Even Point
                </p>
                <p className="mt-1 font-serif-display text-2xl sm:text-3xl text-[#131E24]">
                  {calc.breakEvenMonths <= 60 ? `${calc.breakEvenMonths} mos` : "60+ mos"}
                </p>
              </div>
              <div className="rounded-2xl border border-[#131E24]/12 bg-white p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#5D6F78]">
                  5-Yr Time Saved
                </p>
                <p className="mt-1 font-serif-display text-2xl sm:text-3xl text-[#131E24]">
                  {calc.hoursReclaimed5Yr} hrs
                </p>
              </div>
            </div>

            {/* 5-Year Comparative Cost Bars */}
            <div className="mt-6 space-y-4 rounded-2xl border border-[#131E24]/10 bg-white p-5">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#5D6F78]">
                5-Year Total Cost of Ownership Comparison
              </p>

              <div>
                <div className="flex justify-between text-xs font-bold text-[#131E24]">
                  <span>Robotic Mower (Hardware + {calc.annualKwh} kWh/yr + Blades + Yr-4 Battery)</span>
                  <span className="font-mono-tech text-[#1E5B3A]">
                    ${Math.round(calc.robot5Yr).toLocaleString()}
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#EFECE3]">
                  <div
                    className="h-full rounded-full bg-[#1E5B3A] transition-all duration-300"
                    style={{ width: `${Math.max(8, (calc.robot5Yr / maxBar) * 100)}%` }}
                  />
                </div>
                <p className="mt-1 font-mono-tech text-[10px] text-[#5D6F78]">
                  Electricity: ${calc.annualElectric.toFixed(0)}/yr · Titanium blades: ${calc.annualBlades}/yr · Garage/Mount: $165 · Yr-4 Battery: ${calc.year4Battery}
                </p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-[#131E24]">
                  <span>US Lawn Care Crew ({calc.visitsPerYear} visits/yr × ${crewVisitCost})</span>
                  <span className="font-mono-tech text-[#A8641D]">
                    ${Math.round(calc.crew5Yr).toLocaleString()}
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#EFECE3]">
                  <div
                    className="h-full rounded-full bg-[#C47A2C] transition-all duration-300"
                    style={{ width: `${Math.max(8, (calc.crew5Yr / maxBar) * 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-[#131E24]">
                  <span>DIY Mower (Hardware + Fuel/Parts + {calc.annualHoursMowing} hrs/yr @ ${hourlyValue}/hr)</span>
                  <span className="font-mono-tech text-[#394B54]">
                    ${Math.round(calc.diy5YrWithTime).toLocaleString()}
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#EFECE3]">
                  <div
                    className="h-full rounded-full bg-[#394B54] transition-all duration-300"
                    style={{ width: `${Math.max(8, (calc.diy5YrWithTime / maxBar) * 100)}%` }}
                  />
                </div>
                <p className="mt-1 font-mono-tech text-[10px] text-[#5D6F78]">
                  Out-of-pocket cash without your labor time: ${Math.round(calc.diy5YrCash).toLocaleString()} over 5 years
                </p>
              </div>
            </div>
          </div>

          {/* Dynamic Matched Amazon Hardware Card */}
          <div className="mt-6 rounded-2xl border border-[#1E5B3A]/30 bg-[#131E24] p-5 text-[#F5F2EB]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-block rounded-full bg-[#1E5B3A] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white">
                  Matched To Your Yard Specs
                </span>
                <h3 className="mt-2 font-serif-display text-xl text-white sm:text-2xl">
                  {calc.match.product.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F5F2EB]/75">
                  {calc.match.reason}
                </p>
              </div>
              <a
                href={amazonHref}
                target="_blank"
                rel="nofollow sponsored"
                data-magnetic
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#C47A2C] px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-[#A8641D] transition-colors"
              >
                <span>Check on Amazon ({region})</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const SITE_NAME = "RobotMowerBudget";
export const SITE_DOMAIN = "RobotMowerBudget.com";
export const SITE_URL = "https://robotmowerbudget.com";
export const SITE_TAGLINE =
  "US Robot Lawn Mower ROI Calculator, 5-Year Cost Comparisons & Wire-Free Buyer Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-17";

export const OWNER_NAME = "CARLOS EDEN LINGAN BORJA";
export const OWNER_LOCATION = "Lima, Peru";
export const OWNER_EMAIL = "info@charlielingan.com";

export interface ClusterDef {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  imageTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    slug: "cost-and-roi-planning",
    name: "Cost, TCO & Lawn Service ROI",
    shortName: "Cost & ROI",
    eyebrow: "Silo 01 · Financial Math",
    description:
      "5-year Total Cost of Ownership models comparing robotic lawn mowers against US lawn care crews ($50–$110/visit), gas push mowers, electricity kWh rates, battery amortization, and best-value budget rankings.",
    transactionalTarget: 8,
    informationalTarget: 14,
    imageTarget: 2,
  },
  {
    slug: "wire-free-rtk-and-lidar-mowers",
    name: "Wire-Free RTK, 3D LiDAR & AI Vision Mowers",
    shortName: "Wire-Free Tech",
    eyebrow: "Silo 02 · Navigation Systems",
    description:
      "Head-to-head guides covering satellite RTK-GPS, zero-antenna 3D LiDAR, and neural-net AI vision mowers—including NTRIP/NetRTK correction, tree-canopy multipath limits, and boundary-free rankings.",
    transactionalTarget: 10,
    informationalTarget: 14,
    imageTarget: 3,
  },
  {
    slug: "lawn-size-and-slope-guides",
    name: "Yard Acreage, Steep Slopes & US Turf Types",
    shortName: "Yard & Slopes",
    eyebrow: "Silo 03 · Terrain & Agronomy",
    description:
      "Exact capacity matching from 1/8-acre townhome yards to 2-acre estates, 45%–80% AWD hill climbers, 3.5–4.0 inch high-cut decks for Tall Fescue and Kentucky Bluegrass, and dense southern St. Augustine or Bermuda turf.",
    transactionalTarget: 16,
    informationalTarget: 14,
    imageTarget: 4,
  },
  {
    slug: "brand-and-model-reviews",
    name: "In-Depth Brand & Model Reviews",
    shortName: "Model Reviews",
    eyebrow: "Silo 04 · Hardware Benchmarks",
    description:
      "Detailed single-model evaluations and lineup breakdowns for Mammotion LUBA & YUKA, Segway Navimow i-Series & X3, Husqvarna Automower NERA & XH, Worx Landroid Vision, Dreame A1/A2, MOVA, ECOVACS GOAT, Sunseeker, and ANTHBOT.",
    transactionalTarget: 26,
    informationalTarget: 6,
    imageTarget: 4,
  },
  {
    slug: "head-to-head-comparisons",
    name: "Model A vs. Model B Showdowns",
    shortName: "Comparisons",
    eyebrow: "Silo 05 · Direct Matchups",
    description:
      "Spec-by-spec face-offs between Amazon's top rival robotic mowers, comparing real cutting widths, slope traction, tree-cover navigation, charging cycle speed, and 5-year ownership cost.",
    transactionalTarget: 20,
    informationalTarget: 4,
    imageTarget: 3,
  },
  {
    slug: "blades-garages-and-accessories",
    name: "Blades, Shelters, Charging & RTK Accessories",
    shortName: "Parts & Gear",
    eyebrow: "Silo 06 · Upkeep & Upgrades",
    description:
      "Titanium endurance blades, heavy-duty cutting discs, UV polycarbonate charging garages, RTK roof and solar mounts, 14AWG perimeter wire, waterproof 3M gel connectors, wire break locators, and traction wheel spikes.",
    transactionalTarget: 20,
    informationalTarget: 8,
    imageTarget: 4,
  },
  {
    slug: "installation-and-yard-setup",
    name: "Installation, Boundary Setup & Yard Prep",
    shortName: "Installation",
    eyebrow: "Silo 07 · Site Engineering",
    description:
      "Practical DIY blueprints for RTK antenna placement, outdoor GFCI power routing, driveway virtual pathways, fence pass-through gates, flush mowing strips, mesh Wi-Fi reach, and buried perimeter wire islands.",
    transactionalTarget: 0,
    informationalTarget: 20,
    imageTarget: 0,
  },
  {
    slug: "maintenance-and-troubleshooting",
    name: "Maintenance, Winterization & Troubleshooting",
    shortName: "Maintenance",
    eyebrow: "Silo 08 · Longevity & Care",
    description:
      "Blade rotation schedules, IPX-safe deck cleaning, northern US winter Li-Ion storage protocols, RTK float troubleshooting, underground wire break diagnostics, HOA etiquette, pet safety, and anti-theft protection.",
    transactionalTarget: 0,
    informationalTarget: 20,
    imageTarget: 0,
  },
];

export function getClusterBySlug(slug: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.slug === slug);
}

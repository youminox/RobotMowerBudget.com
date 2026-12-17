export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  brand: string;
  model: string;
  badge: string;
  title: string;
  subtitle: string;
  categoryType: "mower-rtk" | "mower-lidar" | "mower-vision" | "mower-wire" | "accessory";
  yardRange: string;
  slopeRating: string;
  priceTier: string;
  features: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas (default SSR): amazon.com with tag=charlielingan-20
 * - Spain & Europe: amazon.es with tag=charlielingan-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(query: string, region: AmazonStoreRegion): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(query)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the visitor is browsing from Spain/Europe or USA/Americas.
 * SSR defaults strictly to "US" for the target US homeowner audience.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  SEGWAY_I105N: {
    id: "segway-i105n",
    brand: "Segway Navimow",
    model: "Navimow i105N",
    badge: "Best Under $1,000 Wire-Free",
    title: "Segway Navimow i105N Wire-Free Robot Lawn Mower",
    subtitle: "EFLS 2.0 RTK + AI Vision mapping for 1/8-acre suburban US lawns under $1,000.",
    categoryType: "mower-rtk",
    yardRange: "Up to 1/8 Acre (5,400 sq ft)",
    slopeRating: "30% (16.7°)",
    priceTier: "$900–$1,000",
    features: [
      "Zero boundary wire via RTK + 140° VisionFence AI camera",
      "58 dB whisper-quiet operation safe for HOA neighborhoods",
      "Systematic parallel striping with automated multi-zone channels",
    ],
    queryUS: "Segway Navimow i105N robot lawn mower",
    queryES: "Segway Navimow i105E robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  SEGWAY_I110N: {
    id: "segway-i110n",
    brand: "Segway Navimow",
    model: "Navimow i110N",
    badge: "#1 Suburban Wire-Free Pick",
    title: "Segway Navimow i110N Wire-Free Robot Lawn Mower",
    subtitle: "Amazon's top-rated 1/4-acre wire-free mower with fastest 15-minute app mapping.",
    categoryType: "mower-rtk",
    yardRange: "Up to 1/4 Acre (10,800 sq ft)",
    slopeRating: "30% (16.7°)",
    priceTier: "$1,199–$1,399",
    features: [
      "EFLS 2.0 centimeter-level RTK + AI object avoidance (150+ items)",
      "Weather-adaptive rain pause and IP66 washable chassis",
      "Lowest 5-year TCO for quarter-acre US front + backyard splits",
    ],
    queryUS: "Segway Navimow i110N robot lawn mower",
    queryES: "Segway Navimow i108E robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  SEGWAY_X350: {
    id: "segway-x350",
    brand: "Segway Navimow",
    model: "Navimow X350",
    badge: "Large-Acreage Speed Leader",
    title: "Segway Navimow X350 High-Efficiency Wire-Free Mower",
    subtitle: "Ultra-fast charging and 300° vision coverage for 1-to-1.5 acre estates.",
    categoryType: "mower-rtk",
    yardRange: "Up to 1.5 Acres",
    slopeRating: "50% (27°)",
    priceTier: "$2,999–$3,499",
    features: [
      "6-blade anti-clogging cutting disc with high-speed recharge cycle",
      "EFLS 3.0 RTK + triple-camera obstacle & edge sensing",
      "Built-in 4G cellular anti-theft GPS tracking",
    ],
    queryUS: "Segway Navimow X350 X330 robot lawn mower",
    queryES: "Segway Navimow X350 robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  MAMMOTION_LUBA2_3000: {
    id: "mammotion-luba2-3000",
    brand: "Mammotion",
    model: "LUBA 2 AWD 3000",
    badge: "Best Overall AWD & Slopes",
    title: "Mammotion LUBA 2 AWD 3000 (3D Vision + RTK)",
    subtitle: "True all-wheel drive conquering 80% (38°) slopes with dual cutting discs.",
    categoryType: "mower-rtk",
    yardRange: "Up to 0.75 Acre (32,000 sq ft)",
    slopeRating: "80% (38.6°)",
    priceTier: "$2,499–$2,699",
    features: [
      "4-wheel in-hub motor AWD climbs hills where 2WD mowers spin out",
      "15.7-inch dual cutting deck slashes daily runtime in half",
      "3D Vision keeps navigating cleanly under partial tree canopy",
    ],
    queryUS: "Mammotion LUBA 2 AWD 3000 robot lawn mower",
    queryES: "Mammotion LUBA 2 AWD 3000 robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  MAMMOTION_LUBA2_5000H: {
    id: "mammotion-luba2-5000h",
    brand: "Mammotion",
    model: "LUBA 2 AWD 5000H",
    badge: "Best High-Cut for 1+ Acre",
    title: "Mammotion LUBA 2 AWD 5000H (High-Cut 4.0\" Deck)",
    subtitle: "Built for 1.25-acre US lawns with Tall Fescue, Bluegrass, or St. Augustine up to 4.0 inches.",
    categoryType: "mower-rtk",
    yardRange: "Up to 1.25 Acres",
    slopeRating: "80% (38.6°)",
    priceTier: "$2,899–$3,099",
    features: [
      "2.2\" to 4.0\" app-adjustable electric cutting height for US turf",
      "Manages up to 30 distinct multi-zone lawns and no-go areas",
      "All-wheel suspension handles tree roots, ruts, and steep banks",
    ],
    queryUS: "Mammotion LUBA 2 AWD 5000H robot lawn mower",
    queryES: "Mammotion LUBA 2 AWD 5000 robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  MAMMOTION_LUBA_MINI: {
    id: "mammotion-luba-mini",
    brand: "Mammotion",
    model: "LUBA mini AWD 1500",
    badge: "Best Compact AWD Hill Climber",
    title: "Mammotion LUBA mini AWD 1500 Wire-Free Mower",
    subtitle: "Compact AWD chassis with 80% slope climbing for hilly 1/4-to-3/8 acre yards.",
    categoryType: "mower-rtk",
    yardRange: "Up to 0.37 Acre (16,000 sq ft)",
    slopeRating: "80% (38.6°)",
    priceTier: "$1,599–$1,899",
    features: [
      "UltraSense AI Vision + NetRTK requires zero physical perimeter wire",
      "Fits through narrow backyard gates while retaining true AWD",
      "Auto-mapping cuts setup time down to under 20 minutes",
    ],
    queryUS: "Mammotion LUBA mini AWD robot lawn mower",
    queryES: "Mammotion LUBA mini AWD robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  MAMMOTION_YUKA_2000: {
    id: "mammotion-yuka-2000",
    brand: "Mammotion",
    model: "YUKA 2000",
    badge: "Best Sweeping & Leaf Collection",
    title: "Mammotion YUKA 2000 3D Vision Mower + Sweeper Option",
    subtitle: "Dual-disc wire-free mower with optional self-emptying leaf and twig sweeper kit.",
    categoryType: "mower-rtk",
    yardRange: "Up to 0.5 Acre (21,500 sq ft)",
    slopeRating: "45% (24°)",
    priceTier: "$1,699–$2,199",
    features: [
      "Optional rear sweeper bags leaves, clippings, and small twigs automatically",
      "Dual-blade floating deck adapts to bumpy suburban terrain",
      "Self-empties debris at pre-designated drop spots in your yard",
    ],
    queryUS: "Mammotion YUKA 2000 robot lawn mower",
    queryES: "Mammotion YUKA 2000 robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  DREAME_A1_PRO: {
    id: "dreame-a1-pro",
    brand: "Dreame",
    model: "Dreame Roboticmower A1 Pro",
    badge: "Best Zero-Antenna 3D LiDAR",
    title: "Dreame Roboticmower A1 Pro (3D OmniSense LiDAR)",
    subtitle: "No perimeter wire and no external RTK base station—ideal under heavy US tree cover.",
    categoryType: "mower-lidar",
    yardRange: "Up to 0.5 Acre (21,500 sq ft)",
    slopeRating: "45% (24°)",
    priceTier: "$1,599–$1,999",
    features: [
      "360° × 59° 3D LiDAR works in pitch darkness and dense shade without GPS",
      "Off-road knobby tires improve grip on damp morning dew slopes",
      "Rapid 15-minute wireless mapping with zero roof/pole antenna installation",
    ],
    queryUS: "Dreame A1 Pro robotic lawn mower LiDAR",
    queryES: "Dreame A1 Pro robot cortacesped LiDAR",
    ctaLabel: "Check Price on Amazon",
  },
  MOVA_1000: {
    id: "mova-1000",
    brand: "MOVA",
    model: "MOVA 1000 LiDAR",
    badge: "Best Budget 3D LiDAR",
    title: "MOVA 1000 Wire-Free 3D LiDAR Robot Lawn Mower",
    subtitle: "Antenna-free UltraView 3D LiDAR precision under $1,200 for shaded suburban lots.",
    categoryType: "mower-lidar",
    yardRange: "Up to 1/4 Acre (10,800 sq ft)",
    slopeRating: "45% (24°)",
    priceTier: "$999–$1,199",
    features: [
      "Zero satellite dependency eliminates RTK float errors near tall oaks",
      "Systematic U-shaped striping with customizable edge-trimming mode",
      "Off-road tread wheels handle uneven turf and paver transitions",
    ],
    queryUS: "MOVA 1000 LiDAR robot lawn mower",
    queryES: "MOVA 1000 robot cortacesped LiDAR",
    ctaLabel: "Check Price on Amazon",
  },
  ECOVACS_GOAT_A2500: {
    id: "ecovacs-goat-a2500",
    brand: "ECOVACS",
    model: "GOAT A2500 RTK / A3000 LiDAR",
    badge: "Best Dual-Disc Fast Cut",
    title: "ECOVACS GOAT A2500 RTK / A3000 LiDAR Robot Mower",
    subtitle: "32V high-torque dual-blade system delivering crisp fast mowing on 1/2-to-3/4 acre yards.",
    categoryType: "mower-lidar",
    yardRange: "Up to 0.75 Acre",
    slopeRating: "50% (27°)",
    priceTier: "$1,999–$2,499",
    features: [
      "32V architecture cuts thick spring growth without bogging down",
      "AIVI 3D obstacle avoidance recognizes 200+ yard items and pets",
      "Rapid 45-minute recharge keeps multi-zone lawns freshly cut",
    ],
    queryUS: "ECOVACS GOAT A2500 A3000 robot lawn mower",
    queryES: "ECOVACS GOAT robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  WORX_VISION_WR208: {
    id: "worx-vision-wr208",
    brand: "Worx",
    model: "Landroid Vision WR208",
    badge: "Best Plug-and-Play AI Camera",
    title: "Worx Landroid Vision WR208 (1/2 Acre Neural Vision)",
    subtitle: "Zero wire and zero RTK antenna—uses wide-angle HDR camera AI straight out of the box.",
    categoryType: "mower-vision",
    yardRange: "Up to 1/2 Acre (21,780 sq ft)",
    slopeRating: "30% (17°)",
    priceTier: "$1,499–$1,799",
    features: [
      "Drop-and-mow neural network distinguishes grass from mulch and concrete",
      "Shares Worx 20V PowerShare removable batteries with trimmers & blowers",
      "Includes RFID magnetic strips for crossing walkways between zones",
    ],
    queryUS: "Worx Landroid Vision WR208 robot lawn mower",
    queryES: "Worx Landroid Vision robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  WORX_WR147: {
    id: "worx-wr147",
    brand: "Worx",
    model: "Landroid M 20V WR147",
    badge: "Best Budget Boundary-Wire",
    title: "Worx Landroid M 20V WR147 (1/4 Acre)",
    subtitle: "Modular budget classic with Cut-to-Edge offset blade and removable 20V PowerShare battery.",
    categoryType: "mower-wire",
    yardRange: "Up to 1/4 Acre (10,890 sq ft)",
    slopeRating: "35% (20°)",
    priceTier: "$749–$899",
    features: [
      "Offset blade deck cuts closer to borders to cut weekly string-trimming time",
      "Immune to tree-cover GPS loss thanks to physical perimeter wire",
      "Expandable with ACS ultrasonic, Off-Limits, and Find My Landroid modules",
    ],
    queryUS: "Worx Landroid M 20V WR147 robot lawn mower",
    queryES: "Worx Landroid M robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  HUSQVARNA_115H: {
    id: "husqvarna-115h",
    brand: "Husqvarna",
    model: "Automower 115H (4G)",
    badge: "Best Entry High-Cut Wire Mower",
    title: "Husqvarna Automower 115H High-Cut (0.4 Acre)",
    subtitle: "Swedish durability with 3.6-inch max cutting height tailored for American tall grass under $900.",
    categoryType: "mower-wire",
    yardRange: "Up to 0.4 Acre (17,400 sq ft)",
    slopeRating: "30% (17°)",
    priceTier: "$699–$899",
    features: [
      "2.0\" to 3.6\" high-cut deck suits Tall Fescue & Kentucky Bluegrass",
      "Weatherproof all-rain schedule runs smoothly in Pacific NW drizzle",
      "10+ year parts ecosystem and nationwide US dealer service support",
    ],
    queryUS: "Husqvarna Automower 115H robot lawn mower",
    queryES: "Husqvarna Automower 305 115H robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  HUSQVARNA_450X_NERA: {
    id: "husqvarna-450x-nera",
    brand: "Husqvarna",
    model: "Automower 450XH / 450X NERA",
    badge: "Benchmark Long-Term Durability",
    title: "Husqvarna Automower 450X NERA / 450XH (1.25 Acre)",
    subtitle: "Commercial-grade longevity with optional wire-free EPOS satellite module and radar avoidance.",
    categoryType: "mower-wire",
    yardRange: "Up to 1.25 Acres",
    slopeRating: "50% (27°)",
    priceTier: "$3,299–$3,999",
    features: [
      "Modular NERA platform works with physical boundary wire or wire-free EPOS",
      "Object avoidance radar slows smoothly before hitting yard furniture",
      "Proven 8–10 year chassis lifespan with user-serviceable wheel motors",
    ],
    queryUS: "Husqvarna Automower 450X NERA 450XH robot lawn mower",
    queryES: "Husqvarna Automower 450X NERA robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  SUNSEEKER_ORION_X7: {
    id: "sunseeker-orion-x7",
    brand: "Sunseeker",
    model: "Orion X7 AWD",
    badge: "Best AWD Slope Alternative",
    title: "Sunseeker Orion X7 AWD Wire-Free Robot Lawn Mower",
    subtitle: "70% slope AWD crawler with floating dual cutting discs and AONavi RTK + Vision.",
    categoryType: "mower-rtk",
    yardRange: "Up to 0.75 Acre",
    slopeRating: "70% (35°)",
    priceTier: "$2,199–$2,399",
    features: [
      "All-wheel drive handles bumpy grades and thick warm-season turf",
      "14-inch dual floating blade discs prevent scalping on lawn crowns",
      "3.9-inch max cutting height accommodates tall US residential grasses",
    ],
    queryUS: "Sunseeker Orion X7 AWD robot lawn mower",
    queryES: "Sunseeker Orion X7 robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  ANTHBOT_GENIE_1000: {
    id: "anthbot-genie-1000",
    brand: "ANTHBOT",
    model: "Genie 1000 / 3000",
    badge: "Best Value Quad-Camera RTK",
    title: "ANTHBOT Genie 1000 Wire-Free RTK + Quad-Camera Mower",
    subtitle: "Full-band RTK paired with 4-camera 3D vision recognition at a disruptive Amazon price.",
    categoryType: "mower-rtk",
    yardRange: "Up to 0.5 Acre (21,500 sq ft)",
    slopeRating: "45% (24°)",
    priceTier: "$899–$1,299",
    features: [
      "Quad-camera 300° vision identifies over 1,000 common backyard obstacles",
      "ACC auto-mapping builds clean perimeter boundaries in 10 minutes",
      "Full-band RTK holds fix more reliably near house siding and hedges",
    ],
    queryUS: "ANTHBOT Genie 1000 3000 robot lawn mower",
    queryES: "ANTHBOT Genie robot cortacesped",
    ctaLabel: "Check Price on Amazon",
  },
  EMBERG_TITANIUM_BLADES: {
    id: "emberg-titanium-blades",
    brand: "EMBerg",
    model: "Titanium Endurance Blades (36-Pack)",
    badge: "Lowest Annual Blade Cost",
    title: "EMBerg 36-Pack Titanium Coated Endurance Blades + Screws",
    subtitle: "0.75mm shatterproof titanium-carbide razor blades fitting Husqvarna, Gardena & Worx.",
    categoryType: "accessory",
    yardRange: "12–18 Months Supply",
    slopeRating: "Universal 35mm Pivoting",
    priceTier: "$24–$32",
    features: [
      "Titanium-carbide coating lasts 2x longer than bare stainless blades",
      "Includes 36 fresh stainless screws (always swap screws with every change)",
      "Costs under $2.20 per blade rotation vs. $18/month gas blade sharpening",
    ],
    queryUS: "titanium coated replacement blades Husqvarna Automower Worx Landroid 36 pack",
    queryES: "cuchillas titanio robot cortacesped Husqvarna Worx 36 unidades",
    ctaLabel: "View Blades on Amazon",
  },
  MAMMOTION_BLADES: {
    id: "mammotion-blades",
    brand: "Mammotion",
    model: "OEM Slotted Endurance Blades (24-Pack)",
    badge: "Best for LUBA & YUKA",
    title: "Mammotion LUBA & YUKA Slotted Endurance Blade Kit (24-Pack)",
    subtitle: "Double-sided dual-hole blades with anti-loosening nylon-patch screws.",
    categoryType: "accessory",
    yardRange: "Full-Season Supply",
    slopeRating: "LUBA 1/2/mini & YUKA",
    priceTier: "$28–$39",
    features: [
      "Slotted design lets blades pivot freely past pine cones and twigs",
      "Reversible 4-corner cutting edges double usable mowing hours",
      "Precision weight-matched to eliminate high-RPM dual-disc vibration",
    ],
    queryUS: "Mammotion LUBA 2 YUKA replacement blades kit",
    queryES: "cuchillas repuesto Mammotion LUBA YUKA",
    ctaLabel: "View Blades on Amazon",
  },
  GARAGE_SHELTER: {
    id: "universal-garage-shelter",
    brand: "Mammotion / Segway / Universal",
    model: "UV Polycarbonate Flip-Top Mower Garage",
    badge: "Extends Battery Life 1.5+ Years",
    title: "Weatherproof UV Polycarbonate Robot Lawn Mower Garage",
    subtitle: "Shields Li-Ion cells from 100°F+ direct summer sun, hail, and driving rain.",
    categoryType: "accessory",
    yardRange: "Fits LUBA, Navimow, Worx & Husqvarna",
    slopeRating: "Galvanized Ground Stakes",
    priceTier: "$119–$189",
    features: [
      "Blocks UV housing yellowing and prevents thermal charging throttling",
      "Flip-top or open-access canopy preserves Wi-Fi and keypad access",
      "Heavy-duty aluminum brackets resist 45+ mph thunderstorm gusts",
    ],
    queryUS: "robotic lawn mower garage shelter roof cover waterproof UV",
    queryES: "garaje techo robot cortacesped impermeable UV",
    ctaLabel: "View Garages on Amazon",
  },
  RTK_MOUNT_KIT: {
    id: "rtk-mount-kit",
    brand: "Mammotion / Segway Navimow",
    model: "RTK Roof/Wall L-Bracket & 10m Extension Kit",
    badge: "Fixes RTK Signal Dropouts",
    title: "RTK Reference Station Roof/Wall Mount & Extension Cable Kit",
    subtitle: "Elevates your satellite base antenna above rooflines for 360° sky lock.",
    categoryType: "accessory",
    yardRange: "Fits Navimow i/H/X & LUBA RTK",
    slopeRating: "360° Clear Horizon",
    priceTier: "$49–$129",
    features: [
      "Eliminates house-wall satellite multipath in narrow suburban side yards",
      "Weatherproof extension cable routes neatly along eaves or gutters",
      "Corrosion-resistant powder-coated steel bracket withstands winter ice",
    ],
    queryUS: "robot lawn mower RTK antenna wall mount extension cable Mammotion Navimow",
    queryES: "soporte pared antena RTK cable extension robot cortacesped",
    ctaLabel: "View Mounts on Amazon",
  },
  WIRE_REPAIR_KIT: {
    id: "wire-repair-kit",
    brand: "Extreme Dog Fence / 3M / Kolsol",
    model: "14AWG Heavy-Duty Wire + 3M 314 Gel Connectors + Locator",
    badge: "Essential Boundary-Wire Kit",
    title: "Heavy-Duty 14AWG Boundary Wire, 3M 314 Gel Splices & Break Locator",
    subtitle: "Permanent rodent- and aerator-resistant wire upgrades plus fast 15-minute break tracing.",
    categoryType: "accessory",
    yardRange: "500ft–1,000ft Runs",
    slopeRating: "Direct-Burial Polyethylene",
    priceTier: "$35–$89",
    features: [
      "14AWG heavy jacket resists string trimmers and frost heave far better than OEM 18AWG",
      "3M Scotchlok 314 silicone-gel splices seal out moisture without stripping wire",
      "Kolsol F02 tone generator pinpoints buried breaks under turf within inches",
    ],
    queryUS: "14AWG robotic mower boundary wire 3M Scotchlok 314 cable break locator",
    queryES: "cable perimetral robot cortacesped conectores 3M 314 localizador rotura",
    ctaLabel: "View Wire Kits on Amazon",
  },
};

export function getContextualAmazonProducts(
  cluster: string,
  slug: string,
  brandsModels: string[] = [],
  limit = 3
): AmazonProductRecommendation[] {
  const haystack = `${cluster} ${slug} ${brandsModels.join(" ")}`.toLowerCase();
  const scored: { item: AmazonProductRecommendation; score: number }[] = [];

  for (const item of Object.values(AMAZON_CATALOG)) {
    let score = 0;
    if (haystack.includes(item.brand.toLowerCase())) score += 8;
    if (haystack.includes(item.model.toLowerCase().split(" ")[0])) score += 6;
    if (haystack.includes("luba") && item.id.includes("luba")) score += 12;
    if (haystack.includes("yuka") && item.id.includes("yuka")) score += 12;
    if (haystack.includes("i105") && item.id === "segway-i105n") score += 14;
    if (haystack.includes("i110") && item.id === "segway-i110n") score += 14;
    if (haystack.includes("x3") && item.id === "segway-x350") score += 12;
    if (haystack.includes("dreame") && item.id === "dreame-a1-pro") score += 14;
    if (haystack.includes("mova") && item.id === "mova-1000") score += 14;
    if (haystack.includes("ecovacs") && item.id === "ecovacs-goat-a2500") score += 14;
    if (haystack.includes("vision") && item.id === "worx-vision-wr208") score += 12;
    if (haystack.includes("wr147") && item.id === "worx-wr147") score += 14;
    if (haystack.includes("115h") && item.id === "husqvarna-115h") score += 14;
    if ((haystack.includes("450x") || haystack.includes("nera")) && item.id === "husqvarna-450x-nera") score += 13;
    if (haystack.includes("sunseeker") && item.id === "sunseeker-orion-x7") score += 14;
    if (haystack.includes("anthbot") && item.id === "anthbot-genie-1000") score += 14;
    if (haystack.includes("blade") && item.id.includes("blades")) score += 15;
    if ((haystack.includes("garage") || haystack.includes("shelter") || haystack.includes("cover")) && item.id === "universal-garage-shelter") score += 15;
    if ((haystack.includes("rtk") || haystack.includes("antenna") || haystack.includes("mount") || haystack.includes("signal")) && item.id === "rtk-mount-kit") score += 12;
    if ((haystack.includes("wire") || haystack.includes("perimeter") || haystack.includes("break") || haystack.includes("splice")) && item.id === "wire-repair-kit") score += 14;
    if (haystack.includes("slope") && (item.id.includes("luba") || item.id === "sunseeker-orion-x7")) score += 9;
    if (haystack.includes("lidar") && item.categoryType === "mower-lidar") score += 10;
    if ((haystack.includes("1000") || haystack.includes("budget") || haystack.includes("800")) && (item.id === "segway-i105n" || item.id === "husqvarna-115h" || item.id === "worx-wr147")) score += 8;
    if (cluster === "blades-garages-and-accessories" && item.categoryType === "accessory") score += 6;
    if (cluster === "cost-and-roi-planning" && (item.id === "segway-i110n" || item.id === "mammotion-luba2-3000" || item.id === "husqvarna-115h")) score += 5;
    if (cluster === "maintenance-and-troubleshooting" && item.categoryType === "accessory") score += 5;

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}

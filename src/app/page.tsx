import type { Metadata } from "next";
import Link from "next/link";
import SplitHeading from "@/components/SplitHeading";
import RobotMowerRoiCalculator from "@/components/RobotMowerRoiCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import OpenChatButton from "@/components/OpenChatButton";
import {
  getFeaturedHomeImageArticles,
  getPublishedArticles,
  getPublishedArticlesByCluster,
} from "@/lib/articles";
import { AMAZON_CATALOG } from "@/lib/amazon";
import { CLUSTERS, SITE_DOMAIN, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — US Robot Lawn Mower ROI Calculator & Wire-Free Buyer Guides`,
  description:
    "Compare the 5-year cost of owning a robotic lawn mower vs. hiring US lawn care crews or gas mowers. Independent Amazon buyer guides for Mammotion, Segway Navimow, Husqvarna, Worx, Dreame & accessories.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Calculate your exact robot mower break-even month and compare real wire-free RTK, 3D LiDAR, AI vision, and boundary-wire models on Amazon.",
  },
};

const HOME_FAQS = [
  {
    q: "How long does it take for a robot lawn mower to pay for itself in the US?",
    a: "For a typical 1/4-acre to 1/2-acre US homeowner paying $55–$75 per weekly lawn crew visit across a 30-to-36 week mowing season ($1,650–$2,700/year), a $1,299–$2,499 wire-free robot mower such as the Segway Navimow i110N or Mammotion LUBA 2 AWD typically reaches full break-even in 9 to 16 calendar months.",
  },
  {
    q: "How much electricity does a robotic lawn mower actually add to my utility bill?",
    a: "Very little. Most residential robotic mowers consume 45 to 140 kWh over an entire mowing season depending on acreage. At the US average electricity rate of $0.16/kWh, annual charging costs between $7 and $23 per year—less than two gallons of ethanol-free mower gasoline plus oil changes.",
  },
  {
    q: "Should I buy an RTK-GPS, 3D LiDAR, AI camera, or boundary-wire mower?",
    a: "Choose RTK-GPS + Vision (Segway Navimow i-Series, Mammotion LUBA 2 AWD) for open-to-moderate tree cover and steep slopes. Choose 3D LiDAR (Dreame A1 Pro, MOVA 1000) if heavy mature oak/pine canopy blocks satellite signals. Choose a physical boundary-wire unit (Husqvarna Automower 115H, Worx Landroid WR147) for maximum budget reliability under dense trees.",
  },
  {
    q: "Do robotic lawn mowers cut tall American grasses like Tall Fescue or St. Augustine?",
    a: "Standard European-spec decks cap out around 2.4 inches, which scalps cool-season Tall Fescue and thick southern St. Augustine. Look specifically for High-Cut ('H' or 'XH') models such as the Mammotion LUBA 2 AWD H-Series (up to 4.0\"), Husqvarna Automower 115H / 430XH (up to 3.6\"), or Sunseeker Orion X7 (up to 3.9\").",
  },
];

export default function HomePage() {
  const featuredPhotos = getFeaturedHomeImageArticles();
  const allPublished = getPublishedArticles();
  const homePicks = [
    AMAZON_CATALOG.SEGWAY_I110N,
    AMAZON_CATALOG.MAMMOTION_LUBA2_3000,
    AMAZON_CATALOG.DREAME_A1_PRO,
  ];

  return (
    <div className="overflow-x-clip">
      {/* HERO: Saltline architectural residential blueprint aesthetic */}
      <section className="relative border-b border-[#131E24]/10 bg-[#F5F2EB] blueprint-grid">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#131E24]/15 bg-[#FDFBF7] px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#1E5B3A] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#1E5B3A]" />
                <span>US Residential Lawn Economics · {allPublished.length} Active Guides</span>
              </div>

              <SplitHeading
                as="h1"
                className="mt-6 font-serif-display text-4xl leading-[1.06] text-[#131E24] sm:text-5xl lg:text-6xl"
              >
                Automate Your Lawn Without Overpaying on Hardware or Yard Crews.
              </SplitHeading>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#394B54] sm:text-lg">
                Compare the real 5-year cost of owning a wire-free RTK, 3D LiDAR, or boundary-wire robot mower against hiring US landscaping services ($50–$110/visit) or running gas push mowers—down to kWh electricity, titanium blades, and Year-4 battery replacement.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#roi-calculator"
                  data-magnetic
                  className="inline-flex items-center gap-2 rounded-full bg-[#131E24] px-6 py-3.5 text-sm font-bold text-[#F5F2EB] shadow-md hover:bg-[#1E5B3A] transition-colors"
                >
                  <span>Run 5-Year ROI Calculator</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#featured-guides"
                  data-magnetic
                  className="inline-flex items-center gap-2 rounded-full border border-[#131E24]/20 bg-[#FDFBF7] px-6 py-3.5 text-sm font-bold text-[#131E24] hover:border-[#C47A2C] hover:text-[#A8641D] transition-colors"
                >
                  <span>Explore Top Amazon Reviews</span>
                </a>
                <OpenChatButton
                  label="Ask AI Lawn Advisor"
                  prompt="Help me calculate 5-year ROI for a 1/2 acre US yard with partial trees."
                />
              </div>

              {/* Architectural metric strip */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#131E24]/12 pt-6">
                <div>
                  <p className="font-serif-display text-2xl text-[#131E24] sm:text-3xl">$12–$24</p>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#5D6F78]">
                    Avg. Annual Electricity
                  </p>
                </div>
                <div>
                  <p className="font-serif-display text-2xl text-[#1E5B3A] sm:text-3xl">9–16 mo</p>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#5D6F78]">
                    Crew Break-Even Window
                  </p>
                </div>
                <div>
                  <p className="font-serif-display text-2xl text-[#131E24] sm:text-3xl">45–80%</p>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#5D6F78]">
                    AWD Slope Coverage
                  </p>
                </div>
              </div>
            </div>

            {/* Saltline-inspired Architectural Residential Lawn Blueprint SVG */}
            <div className="lg:col-span-5" data-reveal>
              <div className="relative rounded-3xl border border-[#131E24]/15 bg-[#FDFBF7] p-5 shadow-xl">
                <div className="mb-3 flex items-center justify-between border-b border-[#131E24]/10 pb-2.5 font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[#5D6F78]">
                  <span>LOT PLAN · 0.45 ACRE SUBURBAN</span>
                  <span className="text-[#1E5B3A] font-semibold">RTK FIX · 0.8 IN PRECISION</span>
                </div>

                <svg
                  viewBox="0 0 460 320"
                  className="w-full h-auto rounded-2xl border border-[#131E24]/10 bg-[#F2EFE7]"
                  role="img"
                  aria-label="Architectural site blueprint showing a modern residential home, zoned robotic lawn mower striping paths, RTK roof antenna, and charging station garage"
                >
                  {/* Subtle topo contour lines */}
                  <path
                    d="M10 245 Q130 220 250 250 T450 235"
                    fill="none"
                    stroke="#CBD4D8"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M10 278 Q150 258 290 282 T450 270"
                    fill="none"
                    stroke="#CBD4D8"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />

                  {/* Zone A: Back Lawn with systematic parallel striping */}
                  <rect
                    x="28"
                    y="32"
                    width="244"
                    height="156"
                    rx="14"
                    fill="#E3EFE8"
                    stroke="#1E5B3A"
                    strokeWidth="1.5"
                  />
                  {[52, 74, 96, 118, 140, 162, 184, 206, 228, 250].map((x, idx) => (
                    <line
                      key={x}
                      x1={x}
                      y1="44"
                      x2={x}
                      y2="176"
                      stroke="#1E5B3A"
                      strokeOpacity={idx % 2 === 0 ? "0.28" : "0.14"}
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  ))}
                  {/* Path turns */}
                  <path
                    d="M52 170 L52 50 Q63 42 74 50 L74 170 Q85 178 96 170 L96 50"
                    fill="none"
                    stroke="#1E5B3A"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />

                  {/* Modern architectural house footprint */}
                  <polygon
                    points="296,42 428,42 428,158 342,158 342,130 296,130"
                    fill="#131E24"
                    stroke="#131E24"
                    strokeWidth="2"
                  />
                  <line x1="308" y1="56" x2="416" y2="56" stroke="#F5F2EB" strokeOpacity="0.22" strokeWidth="1" />
                  <line x1="308" y1="74" x2="416" y2="74" stroke="#F5F2EB" strokeOpacity="0.22" strokeWidth="1" />
                  <text x="314" y="106" fill="#F5F2EB" fontSize="10" fontFamily="monospace" letterSpacing="1.5">
                    RESIDENCE
                  </text>

                  {/* RTK Roof Beacon */}
                  <circle cx="312" cy="56" r="14" fill="#7AD3A2" fillOpacity="0.22" className="rtk-pulse" />
                  <circle cx="312" cy="56" r="4.5" fill="#7AD3A2" stroke="#131E24" strokeWidth="1.5" />
                  <text x="322" y="52" fill="#7AD3A2" fontSize="8.5" fontFamily="monospace">
                    RTK BASE
                  </text>

                  {/* Charging Dock & Garage */}
                  <rect x="272" y="138" width="22" height="30" rx="4" fill="#C47A2C" stroke="#131E24" strokeWidth="1.5" />
                  <text x="200" y="206" fill="#131E24" fontSize="9" fontFamily="monospace">
                    GARAGE DOCK (GFCI)
                  </text>

                  {/* Zone B: Front Slope Zone */}
                  <rect
                    x="28"
                    y="222"
                    width="398"
                    height="70"
                    rx="12"
                    fill="#E3EFE8"
                    fillOpacity="0.72"
                    stroke="#1E5B3A"
                    strokeWidth="1.2"
                    strokeDasharray="5 3"
                  />
                  <text x="44" y="248" fill="#1E5B3A" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                    ZONE 02 · FRONT SLOPE (32% GRADE · AWD)
                  </text>
                  <text x="44" y="266" fill="#394B54" fontSize="9" fontFamily="monospace">
                    CUT HEIGHT: 3.5&quot; TALL FESCUE · 2.1 kWh / WK
                  </text>

                  {/* Robotic Mower Unit Icon */}
                  <g transform="translate(132, 92)">
                    <rect x="0" y="0" width="32" height="22" rx="7" fill="#131E24" stroke="#F5F2EB" strokeWidth="1.5" />
                    <circle cx="8" cy="22" r="3" fill="#C47A2C" />
                    <circle cx="24" cy="22" r="3" fill="#C47A2C" />
                    <circle cx="16" cy="9" r="3" fill="#7AD3A2" />
                  </g>
                </svg>

                <div className="mt-3.5 grid grid-cols-3 gap-2 font-mono-tech text-[10px] text-[#394B54]">
                  <div className="rounded-lg bg-[#F5F2EB] px-2.5 py-2">
                    <span className="block text-[#5D6F78]">5-Yr Crew</span>
                    <span className="font-bold text-[#A8641D]">$10,400</span>
                  </div>
                  <div className="rounded-lg bg-[#F5F2EB] px-2.5 py-2">
                    <span className="block text-[#5D6F78]">5-Yr Robot</span>
                    <span className="font-bold text-[#1E5B3A]">$2,680</span>
                  </div>
                  <div className="rounded-lg bg-[#E3EFE8] px-2.5 py-2">
                    <span className="block text-[#1E5B3A]">Net Saved</span>
                    <span className="font-bold text-[#131E24]">$7,720</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 5-YEAR ROI CALCULATOR */}
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <RobotMowerRoiCalculator />
      </div>

      {/* MANDATORY HOME VISUAL SHOWCASE: Strictly the Day-1 Transactional Guides WITH Real WebP Photos */}
      {featuredPhotos.length > 0 && (
        <section
          id="featured-guides"
          className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#131E24]/12 pb-5">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
                Featured Hardware Comparisons &amp; Hands-On Reviews
              </p>
              <SplitHeading
                as="h2"
                className="mt-1 font-serif-display text-3xl text-[#131E24] sm:text-4xl"
              >
                Top-Rated Robot Mowers &amp; Accessories on Amazon
              </SplitHeading>
            </div>
            <p className="font-mono-tech text-xs text-[#5D6F78]">
              {featuredPhotos.length} Illustrated Buyer&apos;s Guides · Verified Real Models
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPhotos.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.cluster}/${item.slug}/`}
                data-reveal
                className="spot group flex flex-col overflow-hidden rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] shadow-xs transition-all hover:-translate-y-1 hover:border-[#1E5B3A]/40 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE4D7]">
                  <img
                    src={item.imagePath!}
                    alt={item.imageAlt || item.title}
                    width={960}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#131E24]/88 px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wide text-[#F5F2EB] backdrop-blur-xs">
                    {item.specHighlight}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-serif-display text-xl leading-snug text-[#131E24] group-hover:text-[#1E5B3A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4A5961]">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#131E24]/8 pt-3 font-mono-tech text-[11px] text-[#5D6F78]">
                    <span>{item.readTimeMinutes} min read</span>
                    <span className="font-bold text-[#C47A2C] group-hover:translate-x-0.5 transition-transform">
                      Compare Models →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8 SILO / CLUSTER HUBS DIRECTORY */}
      <section className="border-y border-[#131E24]/10 bg-[#EFECE3]/65 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
              Complete US Lawn Automation Library
            </p>
            <SplitHeading
              as="h2"
              className="mt-1 font-serif-display text-3xl text-[#131E24] sm:text-4xl"
            >
              Browse All 8 Research &amp; Buying Silos
            </SplitHeading>
            <p className="mt-3 text-sm leading-relaxed text-[#394B54]">
              Every hub pairs transparent cost engineering with brand-by-brand hardware benchmarks across Mammotion, Segway Navimow, Husqvarna, Worx, Dreame, MOVA, ECOVACS, Sunseeker, and ANTHBOT.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((cluster) => {
              const publishedCount = getPublishedArticlesByCluster(cluster.slug).length;
              return (
                <Link
                  key={cluster.slug}
                  href={`/${cluster.slug}/`}
                  data-reveal
                  className="spot group flex flex-col justify-between rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] p-5 transition-all hover:-translate-y-0.5 hover:border-[#1E5B3A]/40 hover:shadow-md"
                >
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#1E5B3A]">
                      {cluster.eyebrow}
                    </p>
                    <h3 className="mt-2 font-serif-display text-2xl leading-tight text-[#131E24] group-hover:text-[#1E5B3A] transition-colors">
                      {cluster.name}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#4A5961]">
                      {cluster.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#131E24]/10 pt-3 font-mono-tech text-[11px]">
                    <span className="text-[#5D6F78]">{publishedCount} active guides</span>
                    <span className="font-bold text-[#1E5B3A]">Open Hub →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTEXTUAL AMAZON QUICK PICKS */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AmazonAffiliateBox
          products={homePicks}
          heading="2026 Editor's Benchmark Mowers on Amazon"
          subheading="Our three reference units representing suburban RTK value, steep-slope AWD power, and zero-antenna 3D LiDAR."
        />
      </div>

      {/* E-E-A-T METHODOLOGY & HOME FAQS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#131E24]/12 bg-[#131E24] p-7 text-[#F5F2EB] blueprint-grid-dark lg:col-span-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#7AD3A2]">
              How We Benchmark Cost &amp; Hardware
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-white">
              Zero Manufacturer Pay-to-Play. Pure US Residential Math.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/78">
              Every comparison on {SITE_DOMAIN} models real American property constraints: 3.5&quot;–4.0&quot; cool-season Tall Fescue and St. Augustine deck heights, US electricity tariffs ($0.12–$0.34/kWh), titanium blade consumption over 30–42 week seasons, and Year-4 lithium-ion battery amortization.
            </p>
            <Link
              href="/about/"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#F5F2EB]/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
            >
              <span>Read Full Editorial Methodology</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
              Frequently Asked Questions
            </p>
            <h2 className="font-serif-display text-3xl text-[#131E24]">
              Quick Answers Before Automating Your Yard
            </h2>
            <div className="mt-4 space-y-3">
              {HOME_FAQS.map((faq, idx) => (
                <details
                  key={idx}
                  className="group rounded-2xl border border-[#131E24]/12 bg-[#FDFBF7] px-5 py-4"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-bold text-[#131E24] list-none">
                    <span>{faq.q}</span>
                    <span className="font-mono-tech text-lg text-[#1E5B3A] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#394B54]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

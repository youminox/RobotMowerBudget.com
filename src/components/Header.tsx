import Link from "next/link";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export default function Header() {
  const navClusters = CLUSTERS.slice(0, 5);

  return (
    <header className="sticky top-0 z-40 border-b border-[#131E24]/10 bg-[#F5F2EB]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#131E24]/15 bg-[#131E24] text-[#F5F2EB] shadow-sm transition-transform group-hover:scale-105">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="10" width="18" height="8" rx="4" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="8" cy="18" r="2" fill="#C47A2C" />
              <circle cx="16" cy="18" r="2" fill="#C47A2C" />
              <path d="M12 10V6M9.5 6.5a3.5 3.5 0 0 1 5 0" stroke="#7AD3A2" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <div className="leading-none">
            <span className="block text-base font-bold tracking-tight text-[#131E24]">
              {SITE_DOMAIN}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#5D6F78]">
              US Lawn Automation ROI
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          <Link
            href="/calculator/"
            className="text-sm font-semibold text-[#1E5B3A] hover:text-[#131E24] transition-colors"
          >
            ROI Calculator
          </Link>
          {navClusters.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              className="text-sm font-medium text-[#394B54] hover:text-[#131E24] transition-colors"
            >
              {c.shortName}
            </Link>
          ))}
          <Link
            href="/blades-garages-and-accessories/"
            className="text-sm font-medium text-[#394B54] hover:text-[#131E24] transition-colors"
          >
            Parts &amp; Gear
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/calculator/"
            data-magnetic
            className="inline-flex items-center gap-1.5 rounded-full bg-[#131E24] px-4 py-2 text-xs font-semibold text-[#F5F2EB] shadow-sm hover:bg-[#1E5B3A] transition-colors"
          >
            <span>Calculate 5-Yr ROI</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Compact scrollable category strip on tablet/mobile */}
      <div className="border-t border-[#131E24]/8 bg-[#EFECE3]/80 lg:hidden">
        <div className="mx-auto flex max-w-7xl gap-4 overflow-x-auto px-4 py-2 text-xs font-medium text-[#394B54] whitespace-nowrap">
          <Link href="/calculator/" className="font-bold text-[#1E5B3A]">
            ROI Calculator
          </Link>
          {CLUSTERS.map((c) => (
            <Link key={c.slug} href={`/${c.slug}/`} className="hover:text-[#131E24]">
              {c.shortName}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

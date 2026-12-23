import Link from "next/link";
import { CLUSTERS, OWNER_EMAIL, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#131E24]/12 bg-[#131E24] text-[#F5F2EB]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <p className="font-serif-display text-2xl text-[#F5F2EB]">{SITE_DOMAIN}</p>
            <p className="text-sm leading-relaxed text-[#F5F2EB]/72">
              Independent US residential lawn automation guide, 5-year TCO calculator, and hands-on hardware comparisons for wire-free RTK, 3D LiDAR, AI vision, and perimeter-wire robotic mowers.
            </p>
            <p className="font-mono-tech text-[11px] leading-relaxed text-[#F5F2EB]/55">
              As an Amazon Associate we earn from qualifying purchases. All hardware benchmarks are independently calculated for US residential turf conditions.
            </p>
          </div>

          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C47A2C] mb-4">
              Core Guides &amp; Rankings
            </p>
            <ul className="space-y-2.5 text-sm text-[#F5F2EB]/80">
              <li>
                <Link href="/calculator/" className="hover:text-white transition-colors">
                  5-Year Robot Mower ROI Calculator
                </Link>
              </li>
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="hover:text-white transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C47A2C] mb-4">
              Setup, Parts &amp; Care
            </p>
            <ul className="space-y-2.5 text-sm text-[#F5F2EB]/80">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="hover:text-white transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C47A2C] mb-4">
              Editorial &amp; Legal
            </p>
            <ul className="space-y-2.5 text-sm text-[#F5F2EB]/80">
              <li>
                <Link href="/about/" className="hover:text-white transition-colors">
                  About Us &amp; Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white transition-colors">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white transition-colors">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F5F2EB]/12 pt-6 text-xs text-[#F5F2EB]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#F5F2EB] underline decoration-[#C47A2C]/70 underline-offset-4 hover:text-white transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p>
            Contact:{" "}
            <a href={`mailto:${OWNER_EMAIL}`} className="text-[#F5F2EB]/85 underline hover:text-white">
              {OWNER_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

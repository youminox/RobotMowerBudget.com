"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

function logAffiliateClick(productName: string, url: string) {
  try {
    const visitorId = localStorage.getItem("rmb_visitor_id") || "rmb-web";
    fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        action: "track_click",
        visitor_id: visitorId,
        product_name: productName,
        amazon_url: url,
        page_url: window.location.href,
      }),
    }).catch(() => {});
  } catch {
    // ignore
  }
}

export default function AmazonAffiliateBox({
  products,
  heading = "Recommended Hardware on Amazon",
  subheading = "Verified models matched to this topic. Store region auto-detects US (amazon.com) or Spain/EU (amazon.es).",
}: {
  products: AmazonProductRecommendation[];
  heading?: string;
  subheading?: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  if (!products || products.length === 0) return null;

  return (
    <section className="my-10 rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
            Verified Amazon Picks
          </p>
          <h2 className="mt-1 font-serif-display text-2xl text-[#131E24] sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-1 text-sm text-[#5D6F78]">{subheading}</p>
        </div>

        <div className="inline-flex items-center rounded-full border border-[#131E24]/15 bg-[#F5F2EB] p-1 font-mono-tech text-[11px]">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
              region === "US" ? "bg-[#131E24] text-white" : "text-[#5D6F78]"
            }`}
          >
            US Amazon.com
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
              region === "ES" ? "bg-[#131E24] text-white" : "text-[#5D6F78]"
            }`}
          >
            ES Amazon.es
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {products.map((p) => {
          const href = buildAmazonUrl(p, region);
          return (
            <div
              key={p.id}
              className="spot flex flex-col justify-between rounded-2xl border border-[#131E24]/10 bg-[#F5F2EB]/65 p-5 transition-all hover:border-[#1E5B3A]/35 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-full bg-[#E3EFE8] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wide text-[#1E5B3A]">
                  {p.badge}
                </span>
                <h3 className="mt-3 font-sans text-base font-bold leading-snug text-[#131E24]">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A5961]">{p.subtitle}</p>

                <div className="mt-3 flex flex-wrap gap-1.5 font-mono-tech text-[10px] text-[#394B54]">
                  <span className="rounded-md bg-white px-2 py-0.5 border border-[#131E24]/10">
                    {p.yardRange}
                  </span>
                  <span className="rounded-md bg-white px-2 py-0.5 border border-[#131E24]/10">
                    {p.slopeRating}
                  </span>
                  <span className="rounded-md bg-white px-2 py-0.5 border border-[#131E24]/10 font-semibold text-[#1E5B3A]">
                    {p.priceTier}
                  </span>
                </div>

                <ul className="mt-3.5 space-y-1.5 text-xs text-[#26353D]">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="mt-0.5 text-[#1E5B3A]">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={href}
                target="_blank"
                rel="nofollow sponsored"
                onClick={() => logAffiliateClick(p.title, href)}
                data-magnetic
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C47A2C] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#A8641D] transition-colors"
              >
                <span>{p.ctaLabel} ({region})</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}

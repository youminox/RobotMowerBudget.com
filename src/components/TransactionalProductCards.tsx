"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

export interface TransactionalProductItem {
  name: string;
  brand: string;
  badge: string;
  yardCapacity: string;
  navigationTech: string;
  maxSlope: string;
  cuttingHeight: string;
  priceTier: string;
  bestFor: string;
  summary: string;
  rivalComparison: string;
  pros: string[];
  cons: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
}

function logClick(name: string, url: string) {
  try {
    const visitorId = localStorage.getItem("rmb_visitor_id") || "rmb-web";
    fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        action: "track_click",
        visitor_id: visitorId,
        product_name: name,
        amazon_url: url,
        page_url: window.location.href,
      }),
    }).catch(() => {});
  } catch {
    // ignore
  }
}

export default function TransactionalProductCards({
  products,
}: {
  products: TransactionalProductItem[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  if (!products || products.length === 0) return null;

  return (
    <section id="model-reviews" className="my-12 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#131E24]/12 pb-4">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1E5B3A]">
            Hands-On Model Breakdown
          </p>
          <h2 className="mt-1 font-serif-display text-3xl text-[#131E24]">
            Detailed Evaluation of Each Recommended Model
          </h2>
        </div>

        <div className="inline-flex items-center rounded-full border border-[#131E24]/15 bg-[#FDFBF7] p-1 font-mono-tech text-[11px]">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
              region === "US" ? "bg-[#131E24] text-white" : "text-[#5D6F78]"
            }`}
          >
            Amazon.com (US)
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
              region === "ES" ? "bg-[#131E24] text-white" : "text-[#5D6F78]"
            }`}
          >
            Amazon.es (ES)
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {products.map((prod, idx) => {
          const href = buildAmazonUrl(prod, region);
          return (
            <article
              key={`${prod.name}-${idx}`}
              id={`model-${idx + 1}`}
              data-reveal
              className="spot rounded-3xl border border-[#131E24]/12 bg-[#FDFBF7] p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-col gap-4 border-b border-[#131E24]/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-6 items-center rounded-full bg-[#131E24] px-2.5 font-mono-tech text-[11px] font-bold text-[#F5F2EB]">
                      #{idx + 1}
                    </span>
                    <span className="inline-flex h-6 items-center rounded-full bg-[#E3EFE8] px-3 font-mono-tech text-[11px] font-semibold text-[#1E5B3A]">
                      {prod.badge}
                    </span>
                    <span className="font-mono-tech text-xs text-[#5D6F78]">
                      {prod.brand}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-serif-display text-2xl text-[#131E24] sm:text-3xl">
                    {prod.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1E5B3A]">
                    Best For: {prod.bestFor}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end shrink-0">
                  <span className="font-mono-tech text-sm font-bold text-[#131E24]">
                    {prod.priceTier}
                  </span>
                  <a
                    href={href}
                    target="_blank"
                    rel="nofollow sponsored"
                    onClick={() => logClick(prod.name, href)}
                    data-magnetic
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C47A2C] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#A8641D] transition-colors"
                  >
                    <span>Check Current Price on Amazon ({region})</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              {/* Technical spec strip */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-[#131E24]/10 bg-[#F5F2EB]/70 px-3.5 py-2.5">
                  <span className="block font-mono-tech text-[10px] uppercase text-[#5D6F78]">
                    Capacity / Fit
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-[#131E24]">
                    {prod.yardCapacity}
                  </span>
                </div>
                <div className="rounded-xl border border-[#131E24]/10 bg-[#F5F2EB]/70 px-3.5 py-2.5">
                  <span className="block font-mono-tech text-[10px] uppercase text-[#5D6F78]">
                    Navigation / Type
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-[#131E24]">
                    {prod.navigationTech}
                  </span>
                </div>
                <div className="rounded-xl border border-[#131E24]/10 bg-[#F5F2EB]/70 px-3.5 py-2.5">
                  <span className="block font-mono-tech text-[10px] uppercase text-[#5D6F78]">
                    Slope / Spec
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-[#131E24]">
                    {prod.maxSlope}
                  </span>
                </div>
                <div className="rounded-xl border border-[#131E24]/10 bg-[#F5F2EB]/70 px-3.5 py-2.5">
                  <span className="block font-mono-tech text-[10px] uppercase text-[#5D6F78]">
                    Cut Height / Build
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-[#131E24]">
                    {prod.cuttingHeight}
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#26353D]">
                <p>{prod.summary}</p>
                <div className="rounded-2xl border-l-4 border-[#1E5B3A] bg-[#E3EFE8]/45 px-4 py-3 text-sm text-[#131E24]">
                  <strong className="font-semibold text-[#1E5B3A]">
                    How It Compares Against Direct Rivals:{" "}
                  </strong>
                  {prod.rivalComparison}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#1E5B3A]/20 bg-[#E3EFE8]/30 p-4">
                  <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#1E5B3A]">
                    Verified Strengths
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#131E24]">
                    {prod.pros.map((pro, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="font-bold text-[#1E5B3A]">+</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-[#C47A2C]/25 bg-[#C47A2C]/8 p-4">
                  <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#A8641D]">
                    Honest Trade-Offs
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#131E24]">
                    {prod.cons.map((con, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2">
                        <span className="font-bold text-[#A8641D]">−</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

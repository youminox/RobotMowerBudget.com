"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/**
 * 60fps GPU-accelerated page effects adapted from prunex1.com:
 * - IntersectionObserver reveal for [data-reveal] and .split elements
 * - Radial cursor spotlight for .spot cards
 * - Subtle magnetic hover lift on [data-magnetic] CTAs
 * - Compact mobile quick-action bar after 700px scroll
 */
export default function ClientEffects() {
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px" }
    );

    const scan = () => {
      document
        .querySelectorAll("[data-reveal]:not(.is-in), .split:not(.is-in)")
        .forEach((el) => io.observe(el));
    };
    scan();

    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let magnet: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const spot = target?.closest?.(".spot") as HTMLElement | null;
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      if (!fine) return;
      const m = target?.closest?.("[data-magnetic]") as HTMLElement | null;
      if (magnet && magnet !== m) {
        magnet.style.transform = "";
        magnet = null;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        m.style.transform = `translate3d(${(x * 0.16).toFixed(1)}px, ${(y * 0.22).toFixed(1)}px, 0)`;
        magnet = m;
      }
    };

    const onLeave = () => {
      if (magnet) {
        magnet.style.transform = "";
        magnet = null;
      }
    };

    const onScroll = () => setShowMobileBar(window.scrollY > 700);
    onScroll();

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-30 transition-all duration-400 md:hidden ${
        showMobileBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
      aria-hidden={!showMobileBar}
    >
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#F5F2EB]/15 bg-[#131E24]/95 px-4 py-2.5 text-[#F5F2EB] shadow-2xl backdrop-blur-md">
        <div className="leading-tight">
          <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F5F2EB]/65">
            US Lawn Automation ROI
          </p>
          <p className="text-sm font-semibold">5-Year Cost vs. Crew</p>
        </div>
        <Link
          href="/calculator/"
          className="rounded-xl bg-[#C47A2C] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#A8641D]"
        >
          Run Calculator
        </Link>
      </div>
    </div>
  );
}

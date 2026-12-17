import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#1E5B3A]">
        404 · Off The Boundary Wire
      </p>
      <h1 className="mt-3 font-serif-display text-5xl text-[#131E24]">
        Page Not Found
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#4A5961]">
        The guide or calculator route you requested does not exist. Return to the Home hub or run your lawn specs inside our 5-Year ROI Calculator.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#131E24] px-6 py-3 text-xs font-bold text-[#F5F2EB] hover:bg-[#1E5B3A]"
        >
          Back to Home
        </Link>
        <Link
          href="/calculator/"
          className="rounded-full border border-[#131E24]/20 bg-[#FDFBF7] px-6 py-3 text-xs font-bold text-[#131E24] hover:border-[#1E5B3A]"
        >
          Open ROI Calculator
        </Link>
      </div>
    </div>
  );
}

"use client";

import { OPEN_CHAT_EVENT } from "@/lib/chat-constants";

export default function OpenChatButton({
  prompt,
  label = "Ask Lawn ROI Advisor",
  className = "",
}: {
  prompt?: string;
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
      }}
      className={
        className ||
        "inline-flex items-center gap-2 rounded-full border border-[#131E24]/20 bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#131E24] hover:border-[#1E5B3A] hover:text-[#1E5B3A] transition-colors cursor-pointer"
      }
    >
      <span aria-hidden="true">💬</span>
      <span>{label}</span>
    </button>
  );
}

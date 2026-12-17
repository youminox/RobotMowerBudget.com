"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am the RobotMowerBudget.com AI Advisor. Share your US yard size, slope grade, tree canopy, or weekly lawn service rate—and I will calculate your 5-year payback period and recommend the right wire-free or boundary-wire model on Amazon.",
      suggestedOptions: [
        "Break-even math for a 1/2-acre lawn paying $65/week",
        "Mammotion LUBA 2 AWD vs Segway Navimow i110N",
        "Best 3D LiDAR mower for heavy tree cover",
      ],
    },
  ]);

  const visitorIdRef = useRef<string>("rmb-visitor");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("rmb_visitor_id");
      if (stored) {
        visitorIdRef.current = stored;
      } else {
        const id = "rmb-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("rmb_visitor_id", id);
        visitorIdRef.current = id;
      }
    } catch {
      // ignore storage restrictions
    }

    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorIdRef.current,
          session_id: sessionId,
          page_url:
            typeof window !== "undefined" ? window.location.href : "https://robotmowerbudget.com/",
          message: msg,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "Run your acreage and local lawn crew rate in our 5-Year ROI Calculator above for an instant hardware match and break-even timeline.",
          suggestedOptions: Array.isArray(data?.suggested_options)
            ? data.suggested_options
            : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again or use our interactive 5-Year ROI Calculator at robotmowerbudget.com/calculator/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed right-4 bottom-20 z-50 md:bottom-5">
      {open ? (
        <div className="flex h-[500px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#131E24]/15 bg-[#FDFBF7] shadow-2xl">
          <div className="flex items-center justify-between bg-[#131E24] px-4 py-3 text-[#F5F2EB]">
            <div>
              <p className="text-sm font-bold leading-tight">Lawn ROI &amp; Mower Advisor</p>
              <p className="font-mono-tech text-[10px] text-[#7AD3A2]">
                Live AI · RobotMowerBudget.com
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-xs text-[#F5F2EB]/75 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#1E5B3A] text-white"
                      : "border border-[#131E24]/10 bg-[#F5F2EB] text-[#131E24]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.suggestedOptions && idx === messages.length - 1 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#1E5B3A]/25 bg-white px-2.5 py-1 text-[11px] font-medium text-[#1E5B3A] hover:bg-[#E3EFE8] transition-colors cursor-pointer text-left"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-block rounded-xl border border-[#131E24]/10 bg-[#F5F2EB] px-3 py-2 font-mono-tech text-xs text-[#5D6F78]">
                Calculating specs &amp; ROI...
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex gap-2 border-t border-[#131E24]/10 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about acreage, slopes, models..."
              className="flex-1 rounded-xl border border-[#131E24]/15 bg-[#F5F2EB]/60 px-3 py-2 text-xs text-[#131E24] focus:border-[#1E5B3A] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#131E24] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1E5B3A] disabled:opacity-45 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          data-magnetic
          className="flex items-center gap-2.5 rounded-full border border-[#F5F2EB]/20 bg-[#131E24] px-4 py-3 text-xs font-bold text-[#F5F2EB] shadow-xl hover:bg-[#1E5B3A] transition-colors cursor-pointer"
        >
          <span className="h-2 w-2 rounded-full bg-[#7AD3A2]" />
          <span>Lawn ROI Advisor</span>
        </button>
      )}
    </div>
  );
}

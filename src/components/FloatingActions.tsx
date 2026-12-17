"use client";

import React from "react";
import { MessageCircle, PhoneCall, FileCheck2 } from "lucide-react";
import { cmsData } from "@/lib/cms";
import { useApplyModal } from "@/context/ApplyModalContext";
import { trackEvent } from "@/lib/analytics";

export default function FloatingActions() {
  const { openApplyModal } = useApplyModal();

  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp (bottom-right) */}
      <a
        href={cmsData.settings.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { source: "floating-whatsapp" })}
        aria-label="Chat on WhatsApp with CSR Global Alliance"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3.5 text-sm font-bold text-white shadow-xl transition hover:bg-[#15803D] whatsapp-pulse"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp Us</span>
      </a>

      {/* Floating Call button (bottom-left on desktop/tablet, hidden on mobile where bottom bar lives) */}
      <a
        href={cmsData.settings.phoneHref}
        onClick={() => trackEvent("call_click", { source: "floating-call" })}
        aria-label="Call +91 70191 69994"
        className="hidden md:inline-flex fixed bottom-6 left-6 z-40 items-center gap-2 rounded-full bg-[#0B2545] px-4 py-3.5 text-sm font-bold text-white shadow-xl border border-white/15 transition hover:bg-[#1E5AA8]"
      >
        <PhoneCall className="h-4 w-4 text-[#F4A300]" />
        <span>{cmsData.settings.phoneDisplay}</span>
      </a>

      {/* Sticky Mobile Bottom Bar: [Call] [WhatsApp] [Apply] */}
      <div className="fixed bottom-0 inset-x-0 z-50 grid grid-cols-3 border-t border-[#E5E7EB] bg-white shadow-[0_-6px_20px_rgba(11,37,69,0.12)] md:hidden">
        <a
          href={cmsData.settings.phoneHref}
          onClick={() => trackEvent("call_click", { source: "mobile-sticky-bar" })}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-bold text-[#0B2545] border-r border-[#E5E7EB]"
        >
          <PhoneCall className="h-4 w-4 text-[#1E5AA8]" />
          Call
        </a>
        <a
          href={cmsData.settings.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "mobile-sticky-bar" })}
          className="flex items-center justify-center gap-1.5 bg-[#16A34A] py-3.5 text-xs font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openApplyModal("Construction Equipment Loan")}
          className="flex items-center justify-center gap-1.5 bg-[#F4A300] py-3.5 text-xs font-bold text-[#0B2545]"
        >
          <FileCheck2 className="h-4 w-4" />
          Apply
        </button>
      </div>
    </>
  );
}

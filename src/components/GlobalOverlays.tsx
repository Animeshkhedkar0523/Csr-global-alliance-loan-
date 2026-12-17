"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import LeadForm from "@/components/LeadForm";

export default function GlobalOverlays() {
  const [showCookie, setShowCookie] = useState(false);
  const [showExitPopup, setShowExitPopup] = useState(false);

  useEffect(() => {
    const cookieAccepted = localStorage.getItem("csr_cookie_consent");
    if (!cookieAccepted) {
      setShowCookie(true);
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && window.innerWidth >= 1024) {
        const shown = sessionStorage.getItem("csr_exit_shown");
        if (!shown) {
          sessionStorage.setItem("csr_exit_shown", "1");
          setShowExitPopup(true);
        }
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("csr_cookie_consent", "accepted");
    setShowCookie(false);
  };

  return (
    <>
      {/* Desktop Exit-Intent Consultation Popup */}
      {showExitPopup && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0B2545]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Free Loan Consultation"
          onClick={() => setShowExitPopup(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-white p-1 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowExitPopup(false)}
              aria-label="Close popup"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F9FC] text-[#0B2545] hover:bg-[#E5E7EB] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="rounded-t-xl bg-[#0B2545] px-6 py-4 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4A300]">
                Before You Go
              </p>
              <h3 className="text-lg font-extrabold">
                Get a Free Loan Consultation in Kolar or Bengaluru
              </h3>
              <p className="mt-1 text-xs text-white/80">
                Compare 15+ banks &amp; NBFCs without hurting your CIBIL score.
              </p>
            </div>
            <div className="p-2">
              <LeadForm
                variant="standard"
                sourceLabel="exit-intent-popup"
              />
            </div>
          </div>
        </div>
      )}

      {/* Cookie Consent Banner */}
      {showCookie && (
        <div className="fixed bottom-16 md:bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5 text-xs text-[#4B5563]">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#1E5AA8]" />
              <p>
                We use essential cookies and analytics to improve loan advisory performance. Read our{" "}
                <Link href="/legal/privacy-policy" className="font-semibold text-[#1E5AA8] underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={acceptCookies}
                className="rounded-xl bg-[#0B2545] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1E5AA8] cursor-pointer"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

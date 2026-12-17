"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  ExternalLink,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { cmsData } from "@/lib/cms";
import { useLanguage } from "@/context/LanguageContext";
import { useApplyModal } from "@/context/ApplyModalContext";
import { trackEvent } from "@/lib/analytics";

export default function Footer() {
  const { t } = useLanguage();
  const { openApplyModal } = useApplyModal();

  return (
    <>
      {/* Pre-Footer CTA Band */}
      <section className="relative overflow-hidden bg-[#0B2545] py-16 md:py-20">
        <Image
          src="/images/prefooter-site.webp"
          alt="Construction machinery silhouetted at sunset in Karnataka"
          fill
          className="object-cover object-center opacity-35 photo-grade"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(11,37,69,0.94) 0%, rgba(11,37,69,0.82) 60%, rgba(30,90,168,0.75) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4A300]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F4A300]">
            <ShieldCheck className="h-4 w-4" />
            Trusted Facilitation · Kolar &amp; Bengaluru
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-2xl font-extrabold text-white sm:text-4xl leading-tight">
            {t.ctaBand.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/80">
            {t.ctaBand.sub}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openApplyModal("Construction Equipment Loan")}
              className="rounded-xl bg-[#F4A300] px-7 py-3.5 text-sm font-bold text-[#0B2545] shadow-lg transition hover:bg-[#DC9100] cursor-pointer"
            >
              {t.ctaBand.applyBtn}
            </button>
            <a
              href={cmsData.settings.phoneHref}
              onClick={() => trackEvent("call_click", { source: "prefooter" })}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4 text-[#F4A300]" />
              {t.ctaBand.callBtn}
            </a>
          </div>
        </div>
      </section>

      {/* Main Deep Navy Footer */}
      <footer className="bg-[#071931] text-white/85 pb-20 md:pb-8">
        <div className="mx-auto max-w-[1280px] px-4 pt-14 pb-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Col 1: Brand + Fraud Warning */}
            <div>
              <div className="flex items-center gap-2.5">
                <svg
                  width="38"
                  height="38"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect width="40" height="40" rx="10" fill="#1E5AA8" />
                  <path d="M10 27L17.5 13L22.5 21L26.5 15L31 27H10Z" fill="#F4A300" />
                  <circle cx="26.5" cy="11.5" r="2.5" fill="#FFFFFF" />
                </svg>
                <div>
                  <p className="font-heading text-lg font-extrabold text-white">
                    CSR Global Alliance
                  </p>
                  <p className="text-[11px] text-[#F4A300] font-semibold">
                    Finance That Builds Futures
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                A dedicated loan facilitation &amp; DSA advisory agency serving contractors,
                fleet operators, farmers, MSMEs, and homeowners across Kolar &amp; Bengaluru.
              </p>

              {/* Fraud Warning Box */}
              <div className="mt-5 rounded-xl border border-[#F4A300]/40 bg-[#0B2545] p-3.5">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-[#F4A300] mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#F4A300]">
                      {t.common.fraudTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/85">
                      {cmsData.settings.fraudWarning}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Col 2: Loan Products */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                Loan Products
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/construction-equipment-loans" className="text-[#F4A300] font-semibold hover:underline">
                    Construction Equipment Loan
                  </Link>
                </li>
                <li>
                  <Link href="/construction-equipment-loans#loan-types" className="hover:text-[#F4A300] transition">
                    Used Equipment &amp; Refinance
                  </Link>
                </li>
                <li>
                  <Link href="/loans#commercial-vehicle" className="hover:text-[#F4A300] transition">
                    Commercial Vehicle Loan
                  </Link>
                </li>
                <li>
                  <Link href="/loans#tractor-farm" className="hover:text-[#F4A300] transition">
                    Tractor &amp; Farm Equipment Loan
                  </Link>
                </li>
                <li>
                  <Link href="/loans#business-msme" className="hover:text-[#F4A300] transition">
                    Business / MSME Loan
                  </Link>
                </li>
                <li>
                  <Link href="/loans#loan-against-property" className="hover:text-[#F4A300] transition">
                    Loan Against Property (LAP)
                  </Link>
                </li>
                <li>
                  <Link href="/loans#home-loan" className="hover:text-[#F4A300] transition">
                    Home Loan &amp; Personal Loan
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                Quick Links
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/about" className="hover:text-[#F4A300] transition">
                    About Us &amp; Team
                  </Link>
                </li>
                <li>
                  <Link href="/emi-calculator" className="hover:text-[#F4A300] transition">
                    EMI &amp; Eligibility Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="hover:text-[#F4A300] transition">
                    How It Works &amp; Documents
                  </Link>
                </li>
                <li>
                  <Link href="/refer-and-earn" className="hover:text-[#F4A300] transition">
                    Refer &amp; Earn / Sub-DSA
                  </Link>
                </li>
                <li>
                  <Link href="/faqs" className="hover:text-[#F4A300] transition">
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link href="/knowledge-center" className="hover:text-[#F4A300] transition">
                    Knowledge Center (Blog)
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#F4A300] transition">
                    Contact Kolar &amp; Bengaluru
                  </Link>
                </li>
                <li>
                  <Link href="/cms" className="text-white/60 hover:text-[#F4A300] transition text-xs">
                    Content Studio (CMS)
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Branches */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                Kolar &amp; Bengaluru Branches
              </h4>
              <div className="mt-4 space-y-4 text-xs leading-relaxed">
                {cmsData.settings.branches.map((branch) => (
                  <div key={branch.id} className="rounded-xl bg-[#0B2545] p-3 border border-white/10">
                    <p className="font-bold text-white flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#F4A300]" />
                      {branch.name}
                    </p>
                    <p className="mt-1 text-white/75">{branch.address}</p>
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 font-semibold text-[#F4A300] hover:underline"
                    >
                      Open Google Maps <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ))}
                <div className="space-y-1.5 pt-1 text-sm">
                  <a
                    href={cmsData.settings.phoneHref}
                    className="flex items-center gap-2 font-semibold text-white hover:text-[#F4A300]"
                  >
                    <PhoneCall className="h-4 w-4 text-[#F4A300]" />
                    {cmsData.settings.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${cmsData.settings.email}`}
                    className="flex items-center gap-2 text-white/80 hover:text-[#F4A300]"
                  >
                    <Mail className="h-4 w-4 text-[#F4A300]" />
                    {cmsData.settings.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Mandatory Regulatory & Facilitation Disclaimer */}
          <div className="mt-10 rounded-xl border border-white/15 bg-[#0B2545]/80 p-4 text-xs leading-relaxed text-white/80">
            <strong className="text-white">Disclaimer:</strong> {cmsData.settings.disclaimer}
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row">
            <p>© {new Date().getFullYear()} CSR Global Alliance. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <Link href="/legal/privacy-policy" className="hover:text-[#F4A300] transition">
                Privacy Policy
              </Link>
              <span>·</span>
              <Link href="/legal/terms-of-use" className="hover:text-[#F4A300] transition">
                Terms of Use
              </Link>
              <span>·</span>
              <Link href="/legal/disclaimer" className="hover:text-[#F4A300] transition">
                Disclaimer
              </Link>
              <span>·</span>
              <Link href="/legal/grievance-redressal" className="hover:text-[#F4A300] transition">
                Grievance Redressal
              </Link>
              <span>·</span>
              <Link href="/legal/referral-terms" className="hover:text-[#F4A300] transition">
                Referral T&amp;Cs
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

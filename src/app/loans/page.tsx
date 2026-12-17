"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import { cmsData } from "@/lib/cms";
import { useApplyModal } from "@/context/ApplyModalContext";
import { trackEvent } from "@/lib/analytics";

const ALL_CATEGORIES = ["All", "Vehicle & Equipment", "Business", "Property", "Personal"] as const;

const EXTRA_PRODUCTS = [
  {
    id: "working-capital",
    category: "Business",
    title: "Working Capital & OD / CC Loan",
    shortDesc: "Cash credit, overdraft limits & invoice-backed working capital for contractors and traders.",
    fullDesc:
      "Keep project materials moving without cashflow gaps while waiting for RA bills or buyer payments. We facilitate bank CC/OD limits and dropline overdrafts for MSMEs in Bengaluru and Kolar.",
    image: "/images/loan-working-capital.webp",
    alt: "Warehouse stock and logistics for working capital loans",
    features: [
      "Pay interest only on the utilized amount*",
      "CC / OD limits backed by stock, receivables or property*",
      "Annual renewal & enhancement advisory",
      "Fast turnaround for GST-compliant firms",
    ],
    whoShouldApply: "Civil contractors, hardware distributors, manufacturers, and trading firms.",
    indicativeRate: "10.25% – 15.00% p.a.*",
  },
  {
    id: "used-car",
    category: "Vehicle & Equipment",
    title: "Used Car Loan",
    shortDesc: "Quick pre-owned car financing & refinance for business owners and salaried professionals.",
    fullDesc:
      "Upgrade your family or site-inspection vehicle with transparent valuation, up to 80–85%* funding on pre-owned cars, and swift RC transfer support across Karnataka.",
    image: "/images/loan-used-car.webp",
    alt: "Pre-owned passenger vehicles at modern car showroom",
    features: [
      "Covers cars up to 8–10 years old*",
      "Tenure from 12 to 60 months*",
      "Refinance / cash-out on paid-off cars*",
      "Minimal KYC & income proof",
    ],
    whoShouldApply: "Site engineers, contractors, salaried employees, and families in Kolar & Bengaluru.",
    indicativeRate: "11.50% – 16.50% p.a.*",
  },
];

export default function AllLoansPage() {
  const [filter, setFilter] = useState<(typeof ALL_CATEGORIES)[number]>("All");
  const { openApplyModal } = useApplyModal();

  const combined = [...cmsData.loans.filter((l) => l.id !== "construction-equipment" && l.id !== "used-equipment"), ...EXTRA_PRODUCTS];
  const displayed =
    filter === "All" ? combined : combined.filter((item) => item.category === filter);

  return (
    <>
      <InnerPageHero
        title="All Loan Products"
        subtitle="From heavy commercial tippers and Kolar farm tractors to Bengaluru MSME capital, Loan Against Property, and Home Loans."
        image="/images/loan-commercial-vehicle.webp"
        imageAlt="Commercial trucks, business finance, property and personal loans"
        breadcrumbs={[{ label: "All Loan Products" }]}
      />

      {/* Filter Tabs + Alternating Product Blocks */}
      <section className="bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Flagship Banner */}
          <div className="mb-10 flex flex-col justify-between gap-4 rounded-2xl border border-[#F4A300]/50 bg-[#0B2545] p-6 text-white sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F4A300]">
                Looking for JCB, Excavator, or Crane Finance?
              </span>
              <h2 className="mt-1 text-xl font-extrabold">
                Visit Our Dedicated Construction Equipment Loans Page
              </h2>
            </div>
            <Link
              href="/construction-equipment-loans"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F4A300] px-5 py-3 text-sm font-extrabold text-[#0B2545] hover:bg-[#DC9100]"
            >
              View Equipment Loans <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Filter Tabs */}
          <div className="mb-10 flex flex-wrap gap-2.5">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition cursor-pointer ${
                  filter === cat
                    ? "bg-[#0B2545] text-[#F4A300] shadow"
                    : "border border-[#E5E7EB] bg-[#F7F9FC] text-[#1A1A2E] hover:border-[#F4A300]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Alternating Product Blocks */}
          <div className="space-y-12">
            {displayed.map((product, idx) => {
              const imageLeft = idx % 2 === 0;
              return (
                <div
                  key={product.id}
                  id={product.id}
                  className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC]/60 p-6 sm:p-8 lg:grid-cols-12 card-shadow"
                >
                  <div
                    className={`lg:col-span-5 relative h-64 sm:h-80 overflow-hidden rounded-2xl ${
                      imageLeft ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      className="object-cover photo-grade"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0B2545]/90 px-3 py-1 text-[11px] font-bold text-[#F4A300]">
                      {product.category}
                    </span>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      imageLeft ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                        {product.title}
                      </h2>
                      <span className="rounded-full bg-[#16A34A]/10 px-3 py-1 text-xs font-bold text-[#16A34A]">
                        {product.indicativeRate}
                      </span>
                    </div>
                    <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                      {product.fullDesc}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {product.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2 text-sm text-[#1A1A2E]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 rounded-xl bg-white p-3.5 border border-[#E5E7EB] text-xs text-[#4B5563]">
                      <strong className="text-[#0B2545]">Who should apply: </strong>
                      {product.whoShouldApply}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => openApplyModal(product.title)}
                        className="rounded-xl bg-[#F4A300] px-6 py-3 text-sm font-extrabold text-[#0B2545] shadow transition hover:bg-[#DC9100] cursor-pointer"
                      >
                        Apply for {product.title}
                      </button>
                      <a
                        href={`https://wa.me/917019169994?text=${encodeURIComponent(
                          `Hi CSR Global Alliance, I want details about ${product.title}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent("whatsapp_click", { source: product.id })}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#15803D]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp Us
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Not sure which loan fits CTA */}
          <div className="mt-14 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-8 text-center">
            <h3 className="text-2xl font-extrabold text-[#0B2545]">
              Not Sure Which Loan Fits Your Requirement?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#4B5563]">
              Talk to our Kolar or Bengaluru advisor for a free, zero-obligation eligibility review across Equipment, Business, and LAP options.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => openApplyModal("Business / MSME Loan")}
                className="rounded-xl bg-[#0B2545] px-6 py-3 text-sm font-bold text-white hover:bg-[#1E5AA8] cursor-pointer"
              >
                Book Free Consultation
              </button>
              <Link
                href="/emi-calculator"
                className="rounded-xl border border-[#0B2545]/20 bg-white px-6 py-3 text-sm font-bold text-[#0B2545] hover:border-[#F4A300]"
              >
                Check Indicative Eligibility
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

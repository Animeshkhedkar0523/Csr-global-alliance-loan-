"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { CheckCircle2, PhoneCall, ShieldAlert, TrendingUp } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import EmiCalculator from "@/components/EmiCalculator";
import { formatINR, isValidIndianMobile } from "@/lib/finance";
import { trackEvent } from "@/lib/analytics";

export default function EmiCalculatorPage() {
  // 5-Step Quick Eligibility Checker
  const [eligStep, setEligStep] = useState(1);
  const [eligLoanType, setEligLoanType] = useState("Construction Equipment Loan");
  const [monthlyIncome, setMonthlyIncome] = useState(150000);
  const [existingEmi, setExistingEmi] = useState(20000);
  const [eligCity, setEligCity] = useState("Kolar");
  const [eligMobile, setEligMobile] = useState("");
  const [eligError, setEligError] = useState("");
  const [eligDone, setEligDone] = useState(false);

  const indicativeEligible = useMemo(() => {
    const netSurplus = Math.max(10000, monthlyIncome * 0.55 - existingEmi);
    // Approximate 48-month multiplier at ~12.5%
    return Math.round((netSurplus * 37.5) / 50000) * 50000;
  }, [monthlyIncome, existingEmi]);

  // Down-payment calculator
  const [machineCost, setMachineCost] = useState(3600000);
  const [fundingPct, setFundingPct] = useState(85);
  const loanPortion = Math.round((machineCost * fundingPct) / 100);
  const downPayment = machineCost - loanPortion;

  const handleEligSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEligError("");
    if (!isValidIndianMobile(eligMobile)) {
      setEligError("Please enter a valid 10-digit Indian mobile number starting with 6–9.");
      return;
    }
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Eligibility Checker User",
        mobile: eligMobile,
        loanType: eligLoanType,
        city: eligCity,
        amount: formatINR(indicativeEligible),
        consent: true,
        source: "eligibility-checker",
      }),
    }).catch(() => {});
    trackEvent("lead_submitted", { source: "eligibility-checker", loanType: eligLoanType });
    setEligDone(true);
  };

  const tips = [
    {
      title: "Keep CIBIL Score 700+",
      desc: "Pay credit card bills and existing EMIs 3 days before due date; avoid multiple hard enquiries.",
      image: "/images/emi-calculator.webp",
    },
    {
      title: "Route Business Turnover Through Bank",
      desc: "Consistent credits in your primary current/savings account over 6–12 months boost sanction limits.",
      image: "/images/office-meeting.webp",
    },
    {
      title: "Keep Proforma & Work Orders Ready",
      desc: "Active contractor work orders or rental letters reassure credit managers of steady machine cashflow.",
      image: "/images/site-consultation.webp",
    },
    {
      title: "Prepare Clean Margin Money",
      desc: "Maintaining 10%–20% down payment in your bank account speeds up dealer delivery release.",
      image: "/images/hero-backhoe.webp",
    },
    {
      title: "File GST & ITR on Time",
      desc: "Two years of clean ITR and GST returns unlock lower interest rates and up to 90%* LTV.",
      image: "/images/blog-finance.webp",
    },
    {
      title: "Add an Earning Co-Applicant",
      desc: "First-time buyers can strengthen eligibility by adding a family co-applicant with clean credit.",
      image: "/images/hero-handshake.webp",
    },
  ];

  return (
    <>
      <InnerPageHero
        title="EMI Calculator & Eligibility Check"
        subtitle="Plan your monthly EMI, estimate your machine down payment, and check indicative eligibility before approaching any lender."
        image="/images/emi-calculator.webp"
        imageAlt="Financial calculator, documents and laptop on office desk"
        breadcrumbs={[{ label: "EMI Calculator & Eligibility" }]}
      />

      {/* Full EMI Calculator */}
      <section className="bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Interactive Planner
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
              Full EMI &amp; Amortisation Calculator
            </h2>
          </div>
          <EmiCalculator mode="full" defaultAmount={2800000} defaultRate={12.5} defaultTenure={48} />
        </div>
      </section>

      {/* Quick Eligibility Checker + Down Payment Calculator */}
      <section id="eligibility" className="bg-[#F7F9FC] py-16 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 5-Step Eligibility Checker */}
            <div className="lg:col-span-7 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 card-shadow">
              <div className="flex items-center justify-between gap-2 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                    5-Step Quick Assessment
                  </span>
                  <h2 className="text-xl font-extrabold text-[#0B2545] sm:text-2xl">
                    Indicative Eligibility Checker
                  </h2>
                </div>
                <span className="rounded-full bg-[#0B2545] px-3 py-1 text-xs font-bold text-[#F4A300]">
                  Step {eligDone ? 5 : eligStep} / 5
                </span>
              </div>

              {eligDone ? (
                <div className="rounded-2xl bg-[#F7F9FC] p-6 text-center border border-[#16A34A]/30">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#16A34A]" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                    Indicative Eligible Amount*
                  </p>
                  <p className="mt-1 font-heading text-4xl font-extrabold text-[#0B2545]">
                    {formatINR(indicativeEligible)}
                  </p>
                  <p className="mt-2 text-sm text-[#4B5563]">
                    For <strong>{eligLoanType}</strong> in <strong>{eligCity}</strong>. Our advisor will call you shortly on <strong>+91 {eligMobile}</strong> to confirm exact bank/NBFC offers.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a
                      href="tel:+917019169994"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0B2545] px-5 py-2.5 text-xs font-bold text-white"
                    >
                      <PhoneCall className="h-4 w-4 text-[#F4A300]" />
                      Call +91 70191 69994 Now
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setEligDone(false);
                        setEligStep(1);
                      }}
                      className="text-xs font-bold text-[#1E5AA8] underline cursor-pointer"
                    >
                      Recalculate
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEligSubmit} className="space-y-5">
                  {eligStep === 1 && (
                    <div>
                      <label className="block text-sm font-bold text-[#0B2545] mb-2">
                        1. Which loan are you planning?
                      </label>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {[
                          "Construction Equipment Loan",
                          "Used Equipment Loan",
                          "Commercial Vehicle Loan",
                          "Business / MSME Loan",
                          "Loan Against Property",
                          "Tractor & Farm Loan",
                        ].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setEligLoanType(opt);
                              setEligStep(2);
                            }}
                            className={`rounded-xl border p-3.5 text-left text-sm font-bold transition cursor-pointer ${
                              eligLoanType === opt
                                ? "border-[#F4A300] bg-[#F4A300]/10 text-[#0B2545]"
                                : "border-[#E5E7EB] hover:border-[#1E5AA8]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {eligStep === 2 && (
                    <div>
                      <label className="block text-sm font-bold text-[#0B2545] mb-2">
                        2. Approximate Monthly Income / Business Net Cashflow: {formatINR(monthlyIncome)}
                      </label>
                      <input
                        type="range"
                        min={25000}
                        max={1000000}
                        step={10000}
                        value={monthlyIncome}
                        onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                        className="w-full accent-[#F4A300]"
                      />
                      <div className="mt-4 flex justify-between">
                        <button type="button" onClick={() => setEligStep(1)} className="text-xs font-bold text-[#4B5563] cursor-pointer">
                          ← Back
                        </button>
                        <button type="button" onClick={() => setEligStep(3)} className="rounded-xl bg-[#0B2545] px-5 py-2.5 text-xs font-bold text-white cursor-pointer">
                          Next →
                        </button>
                      </div>
                    </div>
                  )}

                  {eligStep === 3 && (
                    <div>
                      <label className="block text-sm font-bold text-[#0B2545] mb-2">
                        3. Total Existing Monthly EMIs (if any): {formatINR(existingEmi)}
                      </label>
                      <input
                        type="range"
                        min={0}
                        max={300000}
                        step={5000}
                        value={existingEmi}
                        onChange={(e) => setExistingEmi(Number(e.target.value))}
                        className="w-full accent-[#F4A300]"
                      />
                      <div className="mt-4 flex justify-between">
                        <button type="button" onClick={() => setEligStep(2)} className="text-xs font-bold text-[#4B5563] cursor-pointer">
                          ← Back
                        </button>
                        <button type="button" onClick={() => setEligStep(4)} className="rounded-xl bg-[#0B2545] px-5 py-2.5 text-xs font-bold text-white cursor-pointer">
                          Next →
                        </button>
                      </div>
                    </div>
                  )}

                  {eligStep === 4 && (
                    <div>
                      <label className="block text-sm font-bold text-[#0B2545] mb-2">
                        4. Select Your City / District
                      </label>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {["Kolar", "Bengaluru", "KGF / Mulbagal", "Malur / Hoskote", "Other Karnataka"].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              setEligCity(c);
                              setEligStep(5);
                            }}
                            className={`rounded-xl border p-3 text-xs font-bold cursor-pointer ${
                              eligCity === c ? "border-[#F4A300] bg-[#F4A300]/10 text-[#0B2545]" : "border-[#E5E7EB]"
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                      <button type="button" onClick={() => setEligStep(3)} className="mt-4 text-xs font-bold text-[#4B5563] cursor-pointer">
                        ← Back
                      </button>
                    </div>
                  )}

                  {eligStep === 5 && (
                    <div>
                      <label className="block text-sm font-bold text-[#0B2545] mb-2">
                        5. Enter Mobile Number to View Indicative Eligible Amount
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="10-digit Indian mobile number"
                        value={eligMobile}
                        onChange={(e) => setEligMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        className="w-full rounded-xl border border-[#E5E7EB] px-4 py-3 text-sm outline-none focus:border-[#1E5AA8]"
                      />
                      {eligError && <p className="mt-2 text-xs text-red-600">{eligError}</p>}
                      <div className="mt-4 flex items-center justify-between">
                        <button type="button" onClick={() => setEligStep(4)} className="text-xs font-bold text-[#4B5563] cursor-pointer">
                          ← Back
                        </button>
                        <button
                          type="submit"
                          className="rounded-xl bg-[#F4A300] px-6 py-3 text-sm font-extrabold text-[#0B2545] shadow hover:bg-[#DC9100] cursor-pointer"
                        >
                          See Indicative Eligibility
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              )}
            </div>

            {/* Down-Payment Margin Calculator for Equipment */}
            <div className="lg:col-span-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 card-shadow">
              <div className="flex items-center gap-2 text-[#1E5AA8] mb-1">
                <TrendingUp className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Equipment Buyers</span>
              </div>
              <h3 className="text-xl font-extrabold text-[#0B2545]">
                Down-Payment Calculator
              </h3>
              <p className="mt-1 text-xs text-[#4B5563]">
                Estimate upfront margin money vs bank/NBFC funded portion.
              </p>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Machine Invoice Cost</span>
                    <span className="text-[#0B2545]">{formatINR(machineCost)}</span>
                  </div>
                  <input
                    type="range"
                    min={500000}
                    max={15000000}
                    step={100000}
                    value={machineCost}
                    onChange={(e) => setMachineCost(Number(e.target.value))}
                    className="w-full accent-[#F4A300]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Expected Loan Funding % (LTV)*</span>
                    <span className="text-[#1E5AA8]">{fundingPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={90}
                    step={5}
                    value={fundingPct}
                    onChange={(e) => setFundingPct(Number(e.target.value))}
                    className="w-full accent-[#0B2545]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="rounded-xl bg-[#F7F9FC] p-4 border border-[#E5E7EB]">
                    <p className="text-[11px] font-semibold text-[#4B5563]">Loan Amount*</p>
                    <p className="mt-1 text-lg font-extrabold text-[#1E5AA8]">{formatINR(loanPortion)}</p>
                  </div>
                  <div className="rounded-xl bg-[#F4A300]/15 p-4 border border-[#F4A300]/40">
                    <p className="text-[11px] font-semibold text-[#0B2545]">Down Payment (Margin)</p>
                    <p className="mt-1 text-lg font-extrabold text-[#0B2545]">{formatINR(downPayment)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Tips to Improve Approval Chances */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Credit Readiness Guide
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
              6 Tips to Improve Loan Approval Chances
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tips.map((tip) => (
              <div
                key={tip.title}
                className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover"
              >
                <div className="relative h-40 w-full">
                  <Image src={tip.image} alt={tip.title} fill className="object-cover photo-grade" sizes="380px" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-extrabold text-[#0B2545]">{tip.title}</h3>
                  <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-5 text-xs text-[#4B5563]">
            <ShieldAlert className="h-5 w-5 shrink-0 text-[#F4A300]" />
            <p>
              <strong>Indicative Disclaimer:</strong> All EMI calculations, down-payment margins, and indicative eligible amounts displayed on this page are for planning purposes only. Final loan sanction, LTV, interest rate, and tenure are decided solely by the lending bank or NBFC based on your verified documents and credit policy.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

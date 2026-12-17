"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Clock, Download, FileText, Lock, ShieldCheck, Video } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import { useApplyModal } from "@/context/ApplyModalContext";

const DOC_TABS = {
  Salaried: [
    "PAN Card & Aadhaar Card (KYC)",
    "Latest 3 Months Salary Slips & Form 16 / Appointment Letter",
    "Last 6 Months Salary Bank Account Statements (PDF)",
    "Current Address Proof (Rental Agreement / Utility Bill)",
    "Existing Loan Statements (if any)",
  ],
  "Self-Employed": [
    "PAN Card & Aadhaar Card of Proprietor",
    "Udyam / Trade License / GST Registration (if applicable)",
    "Last 2 Years ITR with Computation & Financials",
    "Last 12 Months Savings & Current Bank Statements",
    "Work Orders / Proforma Invoice (for Equipment/Vehicle)",
  ],
  "Partnership Firm": [
    "Firm PAN, Partnership Deed & GST Certificate",
    "KYC (PAN & Aadhaar) of All Partners",
    "Last 2–3 Years Audited Financials & ITRs",
    "Last 12 Months Firm Current Account Statements",
    "Existing Fleet RC Copies & Repayment Track Record",
  ],
  "Pvt Ltd Company": [
    "Company PAN, Certificate of Incorporation, MOA & AOA",
    "Board Resolution & Shareholding Pattern",
    "Director KYC (PAN, Aadhaar, Address Proof)",
    "Last 3 Years Audited Balance Sheet, P&L & GST Returns",
    "12 Months All Corporate Bank Statements + Proforma Invoice",
  ],
  Farmer: [
    "Aadhaar Card & PAN / Voter ID",
    "RTC / Pahani / Land Ownership Records (7/12 or Khata)",
    "Last 6–12 Months Bank Passbook / Statement",
    "2 Passport-Size Photographs & Co-Applicant KYC",
    "Authorized Tractor / Implement Dealer Quotation",
  ],
} as const;

export default function HowItWorksPage() {
  const [docTab, setDocTab] = useState<keyof typeof DOC_TABS>("Self-Employed");
  const { openApplyModal } = useApplyModal();

  const processSteps = [
    {
      num: "01",
      title: "Call, WhatsApp, or Online Form",
      desc: "Reach us at +91 70191 69994 or submit your basic requirement. Takes under 60 seconds.",
      image: "/images/advisor-support.webp",
    },
    {
      num: "02",
      title: "Free Bilingual Consultation",
      desc: "Our Kolar or Bengaluru advisor explains realistic LTV, rates, and bank vs NBFC options in Kannada or English.",
      image: "/images/hero-handshake.webp",
    },
    {
      num: "03",
      title: "Doorstep Document Collection",
      desc: "No running between branches—our field executive visits your site, yard, or office to verify and collect documents.",
      image: "/images/site-consultation.webp",
    },
    {
      num: "04",
      title: "Best Lender Matched (CIBIL-Safe)",
      desc: "We pre-audit your file and submit only to the matched lender(s), avoiding unnecessary hard credit enquiries.",
      image: "/images/office-meeting.webp",
    },
    {
      num: "05",
      title: "Approval, Inspection & Sanction*",
      desc: "We coordinate field inspection/valuation and follow up with the lender credit desk until official sanction.",
      image: "/images/emi-calculator.webp",
    },
    {
      num: "06",
      title: "Disbursal & Machine Delivery",
      desc: "Margin money alignment, agreement signing, dealer payment release, and machine delivery to your site.",
      image: "/images/hero-excavator.webp",
    },
  ];

  const handleDownloadChecklist = () => {
    const items = DOC_TABS[docTab];
    const content = [
      `CSR GLOBAL ALLIANCE — DOCUMENT CHECKLIST (${docTab.toUpperCase()})`,
      "Kolar Head Office & Bengaluru Branch | +91 70191 69994",
      "------------------------------------------------------------",
      ...items.map((d, i) => `${i + 1}. [ ] ${d}`),
      "",
      "Note: Final documentation depends on the sanctioning Bank / NBFC policy.",
      "Zero Upfront Agency Fees — Never pay advance cash before sanction.",
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CSR-Document-Checklist-${docTab.replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <InnerPageHero
        title="How It Works & Document Checklists"
        subtitle="A transparent 6-step journey from your first phone call to machine delivery—with doorstep pickup across Kolar & Bengaluru."
        image="/images/site-consultation.webp"
        imageAlt="Loan advisor visiting construction contractor on site"
        breadcrumbs={[{ label: "How It Works & Documents" }]}
      />

      {/* 6-Step Zig-Zag Process */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              End-to-End Facilitation
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent amber-accent-center">
              Our 6-Step Loan Process
            </h2>
          </div>

          <div className="space-y-8">
            {processSteps.map((st, idx) => {
              const imgLeft = idx % 2 === 0;
              return (
                <div
                  key={st.num}
                  className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC]/60 p-6 lg:grid-cols-12 card-shadow"
                >
                  <div className={`lg:col-span-5 relative h-56 overflow-hidden rounded-xl ${imgLeft ? "lg:order-1" : "lg:order-2"}`}>
                    <Image src={st.image} alt={st.title} fill className="object-cover photo-grade" sizes="440px" />
                    <span className="absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F4A300] text-sm font-extrabold text-[#0B2545] shadow">
                      {st.num}
                    </span>
                  </div>
                  <div className={`lg:col-span-7 ${imgLeft ? "lg:order-2" : "lg:order-1"}`}>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                      Step {st.num}
                    </span>
                    <h3 className="mt-1 text-xl font-extrabold text-[#0B2545] sm:text-2xl">
                      {st.title}
                    </h3>
                    <p className="mt-2 text-base text-[#4B5563] leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Document Checklist Tabs */}
      <section className="bg-[#F7F9FC] py-16 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Prepare Once, Apply Cleanly
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
                Document Checklist by Applicant Type
              </h2>
            </div>
            <button
              type="button"
              onClick={handleDownloadChecklist}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B2545] px-5 py-3 text-xs font-bold text-white hover:bg-[#1E5AA8] cursor-pointer"
            >
              <Download className="h-4 w-4 text-[#F4A300]" />
              Download {docTab} Checklist
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {(Object.keys(DOC_TABS) as Array<keyof typeof DOC_TABS>).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setDocTab(tab)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition cursor-pointer ${
                  docTab === tab
                    ? "bg-[#F4A300] text-[#0B2545] shadow"
                    : "border border-[#E5E7EB] bg-white text-[#1A1A2E] hover:border-[#1E5AA8]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 card-shadow">
            <h3 className="text-lg font-extrabold text-[#0B2545] mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#1E5AA8]" />
              Checklist for {docTab} Applicants
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {DOC_TABS[docTab].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] p-4 text-sm font-medium text-[#1A1A2E]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16A34A]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Turnaround Times & Our Promise + Explainer Video */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Turnaround Times */}
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-extrabold text-[#0B2545] amber-accent">
                Indicative Turnaround Times*
              </h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#E5E7EB]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#0B2545] text-white text-xs uppercase">
                    <tr>
                      <th className="px-4 py-3">Loan Category</th>
                      <th className="px-4 py-3">Sanction Support*</th>
                      <th className="px-4 py-3">Disbursal*</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    <tr>
                      <td className="px-4 py-3 font-bold text-[#0B2545]">New Construction Equipment</td>
                      <td className="px-4 py-3">48–72 Hours*</td>
                      <td className="px-4 py-3">3–5 Working Days*</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-bold text-[#0B2545]">Used Equipment / Refinance</td>
                      <td className="px-4 py-3">3–5 Days*</td>
                      <td className="px-4 py-3">5–7 Working Days*</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-bold text-[#0B2545]">Business / MSME / Personal</td>
                      <td className="px-4 py-3">24–72 Hours*</td>
                      <td className="px-4 py-3">2–5 Working Days*</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-bold text-[#0B2545]">Loan Against Property / Home</td>
                      <td className="px-4 py-3">5–7 Working Days*</td>
                      <td className="px-4 py-3">10–15 Days (Legal/Tech)*</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-[#4B5563]">
                *Timelines depend on complete documents, legal/valuation verification, and lender policy.
              </p>
            </div>

            {/* Our Promise */}
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-extrabold text-[#0B2545] amber-accent">
                Our 4-Point Customer Promise
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  { icon: ShieldCheck, title: "Zero Upfront Fees", desc: "Never pay cash or advance clearance fees before bank sanction." },
                  { icon: FileText, title: "Transparent Charges", desc: "All processing fees are strictly per official bank/NBFC sanction letters." },
                  { icon: Lock, title: "Strict Data Privacy", desc: "Your KYC, ITR, and bank PDFs are shared only with matched lenders with your consent." },
                  { icon: Clock, title: "One Dedicated Advisor", desc: "Single point of contact from enquiry to disbursal." },
                ].map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-4">
                      <Icon className="h-6 w-6 text-[#F4A300]" />
                      <h3 className="mt-2 text-sm font-extrabold text-[#0B2545]">{p.title}</h3>
                      <p className="mt-1 text-xs text-[#4B5563]">{p.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 60-Second Explainer Video Placeholder */}
          <div className="relative overflow-hidden rounded-2xl bg-[#0B2545] p-8 sm:p-12 text-center text-white card-shadow">
            <Video className="mx-auto h-12 w-12 text-[#F4A300]" />
            <h3 className="mt-3 text-2xl font-extrabold">
              60-Second Explainer Video (Placeholder Slot)
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/80">
              Embed your 60-second Kannada &amp; English walkthrough video from YouTube or Vimeo showing how CSR Global Alliance facilitates equipment loans in Kolar &amp; Bengaluru.
            </p>
            <button
              type="button"
              onClick={() => openApplyModal("Construction Equipment Loan")}
              className="mt-6 rounded-xl bg-[#F4A300] px-6 py-3 text-sm font-extrabold text-[#0B2545] hover:bg-[#DC9100] cursor-pointer"
            >
              Start Your Application Now
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

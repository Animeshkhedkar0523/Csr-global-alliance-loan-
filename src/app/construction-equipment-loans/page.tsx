import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  FileText,
  IndianRupee,
  Percent,
  PhoneCall,
  ShieldCheck,
  Truck,
} from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import LeadForm from "@/components/LeadForm";
import EmiCalculator from "@/components/EmiCalculator";
import FaqAccordion from "@/components/FaqAccordion";
import { cmsData } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Construction Equipment Loans in Kolar & Bengaluru (JCB, Excavator, Crane)",
  description:
    "Finance new or used JCBs, excavators, cranes, wheel loaders, tippers & road machinery in Kolar & Bengaluru. Up to 90%* funding, flexible tenure up to 60 months*.",
};

export default function ConstructionEquipmentPage() {
  const loanTypes = [
    {
      title: "New Equipment Loan",
      desc: "Up to 85–90%* invoice funding on brand-new JCBs, excavators, cranes, pavers & concrete mixers from authorized dealers.",
      image: "/images/hero-excavator.webp",
    },
    {
      title: "Used Equipment Loan",
      desc: "Purchase verified second-hand earthmovers up to 7–10 years old* with rapid site inspection and fair valuation.",
      image: "/images/loan-used-equipment.webp",
    },
    {
      title: "Refinance on Owned Equipment",
      desc: "Unlock working capital against unencumbered excavators, loaders, or tippers you already own for new project mobilization.",
      image: "/images/equip-wheel-loader.webp",
    },
    {
      title: "Top-Up Equipment Loan",
      desc: "Existing equipment borrowers with strong repayment track records can access quick top-up credit for fleet expansion*.",
      image: "/images/equip-crane.webp",
    },
  ];

  const keyFeatures = [
    { icon: Percent, title: "Up to 90%* Funding", desc: "High LTV on new machinery invoices for eligible profiles*." },
    { icon: Clock, title: "Tenure Up to 60 Months*", desc: "Match EMIs comfortably to contract cashflows*." },
    { icon: IndianRupee, title: "Seasonal / Step-Up EMIs*", desc: "Monsoon-friendly or project-linked repayment plans*." },
    { icon: ShieldCheck, title: "Machine as Primary Security", desc: "Hypothecation on the financed equipment; no extra property collateral in standard cases*." },
    { icon: BadgeCheck, title: "48-Hr Approval Support*", desc: "Priority credit-desk coordination once full documents are in." },
    { icon: Truck, title: "Multiple Lender Comparison", desc: "Compare terms across top equipment finance NBFCs & banks." },
  ];

  const docs = [
    "KYC: Aadhaar Card & PAN Card of applicant / partners / directors",
    "Address Proof: Electricity bill, Aadhaar, or GST certificate",
    "Bank Statements: Latest 6–12 months active account PDF",
    "Financials: Last 2 years ITR & GST returns (where applicable)",
    "Work Orders / Contracts: Current or upcoming project letters",
    "Proforma Invoice: Official dealer quotation with GST breakup",
    "Existing Loan Track: Repayment statements (if any active loans)",
    "Asset Proof: RC copies & invoices of existing machines owned",
  ];

  const chargesTable = [
    { item: "Indicative Interest Rate*", value: "10.50% – 15.50% p.a. (reducing)*", note: "Set solely by lender based on new/used & CIBIL" },
    { item: "Loan-to-Value (New Machine)*", value: "Up to 85% – 90% of invoice*", note: "10%–15% margin / down payment by buyer" },
    { item: "Loan-to-Value (Used Machine)*", value: "Up to 65% – 80% of valuation*", note: "Depends on year of manufacture & condition" },
    { item: "Repayment Tenure*", value: "12 to 60 Months*", note: "Structured / seasonal EMI options available*" },
    { item: "Lender Processing & Valuation Fee", value: "As per Bank / NBFC schedule", note: "Paid directly to lender—zero upfront agency fee" },
  ];

  const ceFaqs = cmsData.faqs.filter(
    (f) => f.category === "Construction Equipment Loan" || f.category === "Eligibility & Documents"
  ).slice(0, 9);

  return (
    <>
      <InnerPageHero
        title="Construction Equipment Loans"
        subtitle="Fast, flexible financing for new & used JCBs, hydraulic excavators, cranes, wheel loaders, pavers, and tippers in Kolar & Bengaluru."
        image="/images/hero-excavator.webp"
        imageAlt="Construction excavator fleet at an Indian project site"
        breadcrumbs={[
          { label: "Loans", href: "/loans" },
          { label: "Construction Equipment Loans" },
        ]}
        cta={
          <>
            <a
              href="#apply-sidebar"
              className="rounded-xl bg-[#F4A300] px-6 py-3 text-sm font-extrabold text-[#0B2545] shadow hover:bg-[#DC9100]"
            >
              Apply Now
            </a>
            <a
              href={cmsData.settings.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4 text-[#F4A300]" />
              Call +91 70191 69994
            </a>
          </>
        }
      />

      {/* Main Content + Sticky Desktop Sidebar Form */}
      <div className="bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left Content Column (8 cols) */}
            <div className="lg:col-span-8 space-y-16">
              {/* Overview */}
              <section>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                  Flagship Product
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent">
                  Built for Contractors, Fleet Owners &amp; First-Time Buyers
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12 items-center">
                  <div className="sm:col-span-6 space-y-3 text-sm text-[#4B5563] leading-relaxed">
                    <p>
                      Whether you are executing NH/SH road works in Kolar, layout development in Whitefield or Hoskote, quarry operations, or municipal trenching, machine uptime drives your profitability.
                    </p>
                    <p>
                      We help <strong>contractors, first-time buyers (FTBs), rental fleet owners, and mining/quarry operators</strong> compare financing offers across multiple NBFCs and banks—securing higher funding ratios and faster sanction support* with zero upfront fees.
                    </p>
                  </div>
                  <div className="sm:col-span-6 relative h-56 overflow-hidden rounded-2xl card-shadow">
                    <Image
                      src="/images/hero-backhoe.webp"
                      alt="Contractor beside JCB backhoe loader on site"
                      fill
                      className="object-cover photo-grade"
                      sizes="(max-width: 768px) 100vw, 35vw"
                    />
                  </div>
                </div>
              </section>

              {/* 12 Equipment Tiles */}
              <section id="equipment-grid">
                <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent">
                  12 Equipment Categories We Finance
                </h2>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {cmsData.equipment.map((eq) => (
                    <div
                      key={eq.id}
                      className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] card-hover"
                    >
                      <div className="relative h-32 w-full">
                        <Image
                          src={eq.image}
                          alt={eq.name}
                          fill
                          className="object-cover photo-grade"
                          sizes="260px"
                        />
                      </div>
                      <div className="p-3.5">
                        <h3 className="text-sm font-extrabold text-[#0B2545]">{eq.name}</h3>
                        <p className="mt-1 text-xs text-[#4B5563] leading-snug">{eq.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4 Loan Types */}
              <section id="loan-types">
                <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent">
                  4 Equipment Finance Structures
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {loanTypes.map((lt) => (
                    <div
                      key={lt.title}
                      className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover"
                    >
                      <div className="relative h-40 w-full">
                        <Image src={lt.image} alt={lt.title} fill className="object-cover photo-grade" sizes="360px" />
                      </div>
                      <div className="p-5">
                        <h3 className="text-lg font-extrabold text-[#0B2545]">{lt.title}</h3>
                        <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">{lt.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Key Features */}
              <section>
                <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent">
                  Key Loan Features
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {keyFeatures.map((kf) => {
                    const Icon = kf.icon;
                    return (
                      <div
                        key={kf.title}
                        className="flex items-start gap-3.5 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-4"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2545] text-[#F4A300]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-extrabold text-[#0B2545]">{kf.title}</h3>
                          <p className="mt-1 text-xs text-[#4B5563]">{kf.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs text-[#4B5563]">
                  *All LTV, tenure, and repayment structures are subject to partner bank/NBFC credit policy.
                </p>
              </section>

              {/* Eligibility */}
              <section>
                <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent">
                  Eligibility Criteria
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 card-shadow">
                    <h3 className="text-base font-extrabold text-[#0B2545]">
                      Individuals &amp; Proprietors
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                        Age: 21 to 65 years at loan maturity*
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                        Minimum 2+ years contracting / operator experience (FTBs eligible with work orders*)
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                        CIBIL 700+ preferred; practical cashflow options for lower scores*
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 card-shadow">
                    <h3 className="text-base font-extrabold text-[#0B2545]">
                      Partnership Firms &amp; Companies
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                        Business vintage: 2+ years active GST / entity operations*
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                        Existing machine fleet RC copies &amp; clean repayment track unlock higher LTV*
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                        Active infrastructure work orders or quarry leases
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Documents Checklist */}
              <section>
                <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent">
                  Documents Required
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {docs.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-start gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] p-3.5 text-sm text-[#1A1A2E]"
                    >
                      <FileText className="h-4 w-4 shrink-0 text-[#1E5AA8] mt-0.5" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Embedded Full EMI Calculator */}
              <section>
                <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent mb-6">
                  Equipment Loan EMI Calculator
                </h2>
                <EmiCalculator mode="full" defaultAmount={3200000} defaultRate={12.0} defaultTenure={48} />
              </section>

              {/* Interest & Charges Table */}
              <section>
                <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent">
                  Indicative Interest &amp; Charges
                </h2>
                <p className="mt-3 text-xs text-[#4B5563]">
                  Note: Interest rates and charges are set solely by the lending bank/NBFC and are indicative only.
                </p>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E5E7EB]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#0B2545] text-white text-xs uppercase">
                      <tr>
                        <th className="px-4 py-3">Parameter</th>
                        <th className="px-4 py-3">Indicative Range*</th>
                        <th className="px-4 py-3">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB] bg-white">
                      {chargesTable.map((row) => (
                        <tr key={row.item}>
                          <td className="px-4 py-3 font-bold text-[#0B2545]">{row.item}</td>
                          <td className="px-4 py-3 font-semibold text-[#1E5AA8]">{row.value}</td>
                          <td className="px-4 py-3 text-xs text-[#4B5563]">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Product FAQs */}
              <section>
                <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent mb-6">
                  Construction Equipment Loan FAQs
                </h2>
                <FaqAccordion items={ceFaqs} />
              </section>
            </div>

            {/* Sticky Apply Sidebar (4 cols) */}
            <aside id="apply-sidebar" className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <LeadForm
                variant="standard"
                defaultLoanType="Construction Equipment Loan"
                sourceLabel="construction-equipment-sidebar"
                enableOtp
              />
              <div className="rounded-2xl border border-[#F4A300]/40 bg-[#F7F9FC] p-4 text-xs text-[#4B5563]">
                <p className="font-bold text-[#0B2545]">Zero Upfront Fee Guarantee</p>
                <p className="mt-1">
                  {cmsData.settings.fraudWarning}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

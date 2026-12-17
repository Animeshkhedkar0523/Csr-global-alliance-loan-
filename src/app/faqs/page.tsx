"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { MessageCircle, PhoneCall, Search } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import FaqAccordion from "@/components/FaqAccordion";
import { cmsData } from "@/lib/cms";

const CATEGORIES = [
  "All",
  "General",
  "Construction Equipment Loan",
  "Eligibility & Documents",
  "EMI & Repayment",
  "Fees & Charges",
  "Refer & Earn",
] as const;

export default function FaqsPage() {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    return cmsData.faqs.filter((item) => {
      const catMatch = activeCat === "All" || item.category === activeCat;
      const q = search.trim().toLowerCase();
      const textMatch =
        !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCat, search]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cmsData.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <InnerPageHero
        title="Frequently Asked Questions"
        subtitle="Clear answers on equipment financing, used JCB loans, CIBIL guidance, fees, and our Kolar & Bengaluru advisory process."
        image="/images/advisor-support.webp"
        imageAlt="CSR Global Alliance customer support advisor"
        breadcrumbs={[{ label: "FAQs" }]}
      />

      <section className="bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8">
              {/* Search Bar */}
              <div className="relative mb-6">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#4B5563]" />
                <input
                  type="search"
                  placeholder="Search questions (e.g., used JCB, CIBIL, down payment, upfront fee)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] py-3.5 pl-12 pr-4 text-sm text-[#1A1A2E] outline-none focus:border-[#1E5AA8] focus:bg-white"
                />
              </div>

              {/* Category Tabs */}
              <div className="mb-8 flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCat(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                      activeCat === cat
                        ? "bg-[#0B2545] text-[#F4A300]"
                        : "border border-[#E5E7EB] bg-[#F7F9FC] text-[#1A1A2E] hover:border-[#F4A300]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <p className="mb-4 text-xs font-semibold text-[#4B5563]">
                Showing {filtered.length} question{filtered.length === 1 ? "" : "s"}
              </p>
              {filtered.length > 0 ? (
                <FaqAccordion items={filtered} />
              ) : (
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-8 text-center text-sm text-[#4B5563]">
                  No matching FAQ found. Call us directly at +91 70191 69994 for immediate answers.
                </div>
              )}
            </div>

            {/* Still Have Questions Side Panel */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] card-shadow">
                <div className="relative h-48 w-full">
                  <Image
                    src="/images/advisor-support.webp"
                    alt="Loan advisor ready to answer questions"
                    fill
                    className="object-cover photo-grade"
                    sizes="380px"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                    Speak With an Advisor
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-[#0B2545]">
                    Still Have Questions?
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5563]">
                    Talk to our Kolar or Bengaluru loan desk in Kannada or English—zero consultation charge.
                  </p>
                  <div className="mt-5 space-y-2.5">
                    <a
                      href={cmsData.settings.phoneHref}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4A300] py-3 text-sm font-extrabold text-[#0B2545] hover:bg-[#DC9100]"
                    >
                      <PhoneCall className="h-4 w-4" />
                      Call +91 70191 69994
                    </a>
                    <a
                      href={cmsData.settings.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] py-3 text-sm font-bold text-white hover:bg-[#15803D]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

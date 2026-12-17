import React from "react";
import Link from "next/link";
import InnerPageHero from "@/components/InnerPageHero";
import { cmsData } from "@/lib/cms";

interface LegalSection {
  heading: string;
  body: string[];
}

export default function LegalPageLayout({
  title,
  subtitle,
  lastUpdated,
  sections,
}: {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <InnerPageHero
        title={title}
        subtitle={subtitle}
        image="/images/office-bengaluru.webp"
        imageAlt={title}
        breadcrumbs={[{ label: "Legal", href: "/legal/disclaimer" }, { label: title }]}
      />
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-4 text-xs text-[#4B5563]">
            <span>Last Updated: {lastUpdated}</span>
            <span>CSR Global Alliance · Kolar &amp; Bengaluru</span>
          </div>

          {sections.map((sec) => (
            <div key={sec.heading} className="space-y-2.5">
              <h2 className="text-xl font-extrabold text-[#0B2545]">{sec.heading}</h2>
              {sec.body.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed text-[#4B5563]">
                  {p}
                </p>
              ))}
            </div>
          ))}

          <div className="rounded-2xl border border-[#F4A300]/50 bg-[#F7F9FC] p-5 text-xs leading-relaxed text-[#1A1A2E]">
            <strong>Regulatory Disclosure:</strong> {cmsData.settings.disclaimer}
          </div>

          <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[#1E5AA8]">
            <Link href="/legal/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link href="/legal/terms-of-use" className="hover:underline">Terms of Use</Link>
            <Link href="/legal/disclaimer" className="hover:underline">Disclaimer</Link>
            <Link href="/legal/grievance-redressal" className="hover:underline">Grievance Redressal</Link>
            <Link href="/legal/referral-terms" className="hover:underline">Referral T&amp;Cs</Link>
          </div>
        </div>
      </section>
    </>
  );
}

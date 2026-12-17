import type { Metadata } from "next";
import Image from "next/image";
import { Award, Building2, CheckCircle2, Handshake, Users, Wrench } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import LeadForm from "@/components/LeadForm";
import FaqAccordion from "@/components/FaqAccordion";
import { cmsData } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Refer & Earn / Channel Partner Program | CSR Global Alliance",
  description:
    "Refer construction equipment, commercial vehicle, tractor, business, or property loan leads in Kolar & Bengaluru and earn transparent rewards after disbursal.",
};

export default function ReferAndEarnPage() {
  const referSteps = [
    { num: "1", title: "Share a Genuine Lead", desc: "Submit the buyer's name and mobile via our referral form or WhatsApp.", image: "/images/advisor-support.webp" },
    { num: "2", title: "We Facilitate the Loan", desc: "Our team handles documentation, lender matching, and sanction follow-up.", image: "/images/office-meeting.webp" },
    { num: "3", title: "Earn After Disbursal", desc: "Once the bank/NBFC disburses the loan, your referral reward is transferred.", image: "/images/refer-friends.webp" },
  ];

  const whoCanRefer = [
    { icon: Building2, title: "Equipment Dealers", desc: "Speed up buyer approvals & deliveries.", image: "/images/hero-excavator.webp" },
    { icon: Wrench, title: "Mechanics & Operators", desc: "Know someone buying a JCB or excavator?", image: "/images/hero-backhoe.webp" },
    { icon: Users, title: "Contractors", desc: "Refer peer sub-contractors & quarry partners.", image: "/images/site-consultation.webp" },
    { icon: Award, title: "Chartered Accountants", desc: "Support MSME clients with faster credit.", image: "/images/blog-finance.webp" },
    { icon: CheckCircle2, title: "Existing Customers", desc: "Help your network get reliable loan support.", image: "/images/hero-handshake.webp" },
    { icon: Handshake, title: "Friends & Family", desc: "Refer home, LAP, or personal loan seekers.", image: "/images/loan-home.webp" },
  ];

  return (
    <>
      <InnerPageHero
        title="Refer & Earn / Partner With Us"
        subtitle="Connect contractors, fleet owners, and businesses with trusted loan facilitation in Kolar & Bengaluru—and earn rewards post-disbursal."
        image="/images/refer-friends.webp"
        imageAlt="Business partners shaking hands at a construction project"
        breadcrumbs={[{ label: "Refer & Earn" }]}
      />

      {/* 3 Steps */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent amber-accent-center">
              How Referral Works
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {referSteps.map((st) => (
              <div key={st.num} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover">
                <div className="relative h-44 w-full">
                  <Image src={st.image} alt={st.title} fill className="object-cover photo-grade" sizes="380px" />
                  <span className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4A300] font-extrabold text-[#0B2545]">
                    {st.num}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-[#0B2545]">{st.title}</h3>
                  <p className="mt-1.5 text-sm text-[#4B5563]">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Can Refer */}
      <section className="bg-[#F7F9FC] py-16 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent mb-8">
            Who Can Refer
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whoCanRefer.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 card-shadow">
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                    <Image src={item.image} alt={item.title} fill className="object-cover photo-grade" sizes="96px" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-[#0B2545]">
                      <Icon className="h-4 w-4 text-[#F4A300]" />
                      <h3 className="text-sm font-extrabold">{item.title}</h3>
                    </div>
                    <p className="mt-1 text-xs text-[#4B5563]">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reward Table + Referral Form */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold text-[#0B2545] amber-accent">
                  Referral Reward Schedule (Placeholder Slabs)
                </h2>
                <p className="mt-3 text-xs text-[#4B5563]">
                  Management updates exact reward slabs below in <code className="text-[#1E5AA8]">src/data/cms/referrals.json</code>. Payouts happen strictly post-disbursal.
                </p>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E5E7EB]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#0B2545] text-white text-xs uppercase">
                      <tr>
                        <th className="px-4 py-3">Loan Type</th>
                        <th className="px-4 py-3">Reward Slab</th>
                        <th className="px-4 py-3">Payout Trigger</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {cmsData.referrals.rewardTiers.map((tier) => (
                        <tr key={tier.loanType}>
                          <td className="px-4 py-3 font-bold text-[#0B2545]">{tier.loanType}</td>
                          <td className="px-4 py-3 font-semibold text-[#1E5AA8]">{tier.indicativeReward}</td>
                          <td className="px-4 py-3 text-xs text-[#4B5563]">{tier.payoutTrigger}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Become a Sub-DSA & Dealer Tie-Up */}
              <div id="sub-dsa" className="rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-6 space-y-5">
                <h3 className="text-xl font-extrabold text-[#0B2545]">
                  Become a Channel Partner / Sub-DSA &amp; Equipment Dealer Tie-Up
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Are you an authorized or used JCB/excavator dealer in Kolar, Hoskote, or Peenya—or a financial consultant looking for faster multi-lender approvals for your clients? Partner with CSR Global Alliance for dedicated desk priority, transparent tracking, and zero joining cost.
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs font-bold text-[#0B2545]">
                  <div className="rounded-xl bg-white p-3 border border-[#E5E7EB]">✓ Dedicated Dealer Finance Desk</div>
                  <div className="rounded-xl bg-white p-3 border border-[#E5E7EB]">✓ 15+ Bank &amp; NBFC Coverage*</div>
                  <div className="rounded-xl bg-white p-3 border border-[#E5E7EB]">✓ Kolar &amp; Bengaluru Field Pickup</div>
                  <div className="rounded-xl bg-white p-3 border border-[#E5E7EB]">✓ Transparent Post-Disbursal Payouts</div>
                </div>
              </div>

              {/* Referral T&Cs Accordion */}
              <div>
                <h3 className="text-xl font-extrabold text-[#0B2545] mb-4">
                  Referral Terms &amp; Conditions
                </h3>
                <FaqAccordion items={cmsData.referrals.terms} />
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <LeadForm variant="referral" sourceLabel="refer-and-earn-page" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

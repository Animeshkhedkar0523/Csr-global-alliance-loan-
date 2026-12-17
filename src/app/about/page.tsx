import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Compass, Eye, HeartHandshake, Linkedin, PhoneCall, ShieldCheck } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import { cmsData } from "@/lib/cms";

export const metadata: Metadata = {
  title: "About Us | Trusted Loan Facilitation Agency in Kolar & Bengaluru",
  description:
    "Learn about CSR Global Alliance—founded in Kolar and expanded to Bengaluru to help contractors, fleet owners, farmers, and MSMEs secure fair bank and NBFC loans.",
};

export default function AboutPage() {
  const founder = cmsData.team.find((m) => m.isFounder) || cmsData.team[0];
  const advisors = cmsData.team.filter((m) => !m.isFounder);

  const values = [
    {
      title: "Our Mission",
      icon: Compass,
      image: "/images/hero-handshake.webp",
      desc: "To make institutional equipment, business, and property finance simple, transparent, and approachable for every genuine contractor and entrepreneur in Kolar & Bengaluru.",
    },
    {
      title: "Our Vision",
      icon: Eye,
      image: "/images/hero-excavator.webp",
      desc: "To be Karnataka's most trusted regional loan advisory partner—known for ethical guidance, zero upfront fees, and lasting relationships built on site.",
    },
    {
      title: "Core Values",
      icon: HeartHandshake,
      image: "/images/office-meeting.webp",
      desc: "Honesty before sanction, Kannada & English clarity, CIBIL-safe lender matching, and personal accountability from first phone call to machine delivery.",
    },
  ];

  const milestones = [
    {
      year: "Origin in Kolar",
      title: "Helping Local Contractors & Farmers Access Formal Credit",
      desc: "Started in Kolar to bridge the gap between first-time earthmoving buyers, farmers, and formal bank/NBFC desks without middleman opacity.",
      image: "/images/hero-tractor.webp",
    },
    {
      year: "Equipment Desk Expansion",
      title: "Dedicated Construction Machinery & Fleet Vertical",
      desc: "Built specialized underwriting preparation for new and used JCBs, excavators, cranes, and tipper fleets across KGF, Mulbagal, and Malur.",
      image: "/images/hero-backhoe.webp",
    },
    {
      year: "Bengaluru Branch Launch",
      title: "Serving East Bengaluru & Industrial Corridors",
      desc: "Expanded to East Bengaluru to support infrastructure builders, Peenya & Hoskote MSMEs, and Bengaluru homeowners with LAP & business credit.",
      image: "/images/hero-bengaluru.webp",
    },
    {
      year: "Today (2026)",
      title: "15+ Partner Channels & Bilingual Doorstep Advisory",
      desc: "Connecting borrowers across Kolar and Bengaluru with leading banks and NBFCs through transparent, zero-advance-fee facilitation.",
      image: "/images/office-bengaluru.webp",
    },
  ];

  return (
    <>
      <InnerPageHero
        title="About CSR Global Alliance"
        subtitle="Born in Kolar, growing across Bengaluru—personal loan facilitation built on trust, transparency, and real local relationships."
        image="/images/office-meeting.webp"
        imageAlt="CSR Global Alliance financial advisors collaborating at Bengaluru office"
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Our Story */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Our Story
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
                From Kolar Roots to Bengaluru Builders
              </h2>
              <div className="mt-6 space-y-4 text-base text-[#4B5563] leading-relaxed">
                <p>
                  Too many hard-working contractors, fleet operators, and MSMEs face unnecessary delays or rejections simply because their files are not structured the way banks and NBFCs expect—or because they apply blindly across multiple lenders.
                </p>
                <p>
                  <strong>CSR Global Alliance</strong> was founded in Kolar to change that experience. We act as your dedicated loan facilitation and DSA advisory partner: comparing schemes across 15+ partner banks and NBFCs*, organizing documentation at your doorstep, and standing with you through valuation, sanction, and disbursal.
                </p>
                <p>
                  With our Head Office in Kolar and our Branch Office serving Bengaluru, we combine big-city banking reach with warm, bilingual Kannada and English personal care.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/construction-equipment-loans"
                  className="rounded-xl bg-[#F4A300] px-6 py-3 text-sm font-bold text-[#0B2545] shadow hover:bg-[#DC9100]"
                >
                  Explore Equipment Loans
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl border border-[#0B2545]/20 px-6 py-3 text-sm font-bold text-[#0B2545] hover:bg-[#F7F9FC]"
                >
                  Visit Our Offices
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-[400px] overflow-hidden rounded-2xl card-shadow">
                <Image
                  src="/images/office-kolar.webp"
                  alt="CSR Global Alliance Kolar & Bengaluru Advisory Presence"
                  fill
                  className="object-cover photo-grade"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#0B2545]/90 p-4 text-white">
                  <p className="text-xs font-bold text-[#F4A300] uppercase">
                    Facilitation Role Disclosure
                  </p>
                  <p className="mt-1 text-xs leading-relaxed">
                    CSR Global Alliance is an independent loan facilitation agency / DSA—not a bank or NBFC. Loans are sanctioned solely by partner lenders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-[#F7F9FC] py-16 md:py-20 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              What Drives Us
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent amber-accent-center">
              Mission, Vision &amp; Values
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="group relative overflow-hidden rounded-2xl bg-[#0B2545] p-7 text-white card-shadow min-h-[280px] flex flex-col justify-end"
                >
                  <Image
                    src={v.image}
                    alt={v.title}
                    fill
                    className="object-cover opacity-30 photo-grade group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/85 to-[#0B2545]/45" />
                  <div className="relative z-10">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4A300] text-[#0B2545]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-extrabold">{v.title}</h3>
                    <p className="mt-2 text-sm text-white/85 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-6 sm:p-10 lg:grid-cols-12 card-shadow">
            <div className="lg:col-span-4 relative h-80 sm:h-96 overflow-hidden rounded-2xl">
              <Image
                src={founder.image}
                alt={founder.name}
                fill
                className="object-cover object-top photo-grade"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              {founder.isPlaceholder && (
                <span className="absolute top-3 left-3 rounded-full bg-[#0B2545]/90 px-3 py-1 text-[10px] font-bold text-[#F4A300]">
                  Placeholder Portrait — Update in CMS
                </span>
              )}
            </div>
            <div className="lg:col-span-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Founder&apos;s Message
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                Building Long-Term Trust, Not One-Time Files
              </h2>
              <blockquote className="mt-5 text-lg font-medium italic text-[#1A1A2E] leading-relaxed border-l-4 border-[#F4A300] pl-5">
                &ldquo;{founder.quote}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm text-[#4B5563] leading-relaxed">{founder.bio}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-5">
                <div>
                  <p className="font-extrabold text-[#0B2545]">{founder.name}</p>
                  <p className="text-xs font-semibold text-[#1E5AA8]">{founder.role}</p>
                </div>
                <svg width="140" height="36" viewBox="0 0 140 36" fill="none" aria-label="Founder Signature Graphic">
                  <path
                    d="M8 26 C 24 6, 36 30, 52 14 C 60 6, 68 28, 86 18 C 98 11, 114 24, 132 14"
                    stroke="#0B2545"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="bg-[#F7F9FC] py-16 md:py-20 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Dedicated Specialists
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent amber-accent-center">
              Meet Our Advisory Team
            </h2>
            <p className="mt-4 text-xs text-[#4B5563]">
              Placeholder team profiles shown below — update names, roles, and real branch portraits anytime via <Link href="/cms" className="font-bold text-[#1E5AA8] underline">CMS Studio</Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advisors.map((member) => (
              <div
                key={member.id}
                className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top photo-grade"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute top-3 right-3 rounded-full bg-[#0B2545]/90 px-3 py-1 text-[10px] font-bold text-[#F4A300]">
                    {member.branch}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-[#0B2545]">{member.name}</h3>
                  <p className="text-xs font-bold text-[#1E5AA8]">{member.role}</p>
                  <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">{member.bio}</p>
                  <div className="mt-4 flex items-center gap-3 pt-3 border-t border-[#E5E7EB]">
                    <a
                      href={`tel:${member.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4A300]/15 px-3 py-1.5 text-xs font-bold text-[#0B2545] hover:bg-[#F4A300]"
                    >
                      <PhoneCall className="h-3.5 w-3.5" /> Call Advisor
                    </a>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn profile of ${member.name}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#1E5AA8]"
                    >
                      <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Vertical Timeline */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Our Journey
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
              Milestones Timeline
            </h2>
          </div>

          <div className="space-y-6 border-l-2 border-[#F4A300] pl-6">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-5 md:grid-cols-12 items-center card-shadow"
              >
                <div className="md:col-span-3 relative h-36 overflow-hidden rounded-xl">
                  <Image
                    src={m.image}
                    alt={m.title}
                    fill
                    className="object-cover photo-grade"
                    sizes="280px"
                  />
                </div>
                <div className="md:col-span-9">
                  <span className="inline-block rounded-full bg-[#0B2545] px-3 py-1 text-xs font-bold text-[#F4A300]">
                    {m.year}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-[#0B2545]">{m.title}</h3>
                  <p className="mt-1 text-sm text-[#4B5563]">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lending Partners & Registrations */}
      <section className="bg-[#F7F9FC] py-16 border-t border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-xl font-extrabold text-[#0B2545] amber-accent">
                Our Lending Partner Network
              </h3>
              <p className="mt-4 text-sm text-[#4B5563]">
                We maintain active facilitation channels across leading public banks, private banks, and equipment/MSME NBFCs. Partner trademarks are displayed only upon written approval.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {cmsData.settings.partnerCategories.map((p) => (
                  <div
                    key={p.name}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-xs font-bold text-[#0B2545]"
                  >
                    <CheckCircle2 className="mb-1 h-4 w-4 text-[#16A34A]" />
                    {p.name}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-[#0B2545] amber-accent">
                Certifications &amp; Registrations
              </h3>
              <p className="mt-4 text-sm text-[#4B5563]">
                Official business credentials displayed below (placeholders ready for verified GST/Udyam numbers; we never claim RBI NBFC registration).
              </p>
              <div className="mt-5 space-y-3">
                {cmsData.settings.registrations.map((reg) => (
                  <div
                    key={reg.title}
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white p-4"
                  >
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="h-5 w-5 text-[#1E5AA8]" />
                      <div>
                        <p className="text-sm font-bold text-[#0B2545]">{reg.title}</p>
                        <p className="text-xs text-[#4B5563]">{reg.value}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#F7F9FC] px-2.5 py-1 text-[11px] font-semibold text-[#1E5AA8] border border-[#E5E7EB]">
                      {reg.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

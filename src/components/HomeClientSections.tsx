"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FileCheck2,
  Handshake,
  IndianRupee,
  MapPin,
  Scale,
  ShieldCheck,
  Star,
  Truck,
  Users,
} from "lucide-react";
import { cmsData } from "@/lib/cms";
import { Reveal } from "@/components/Reveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import EmiCalculator from "@/components/EmiCalculator";

export default function HomeClientSections() {
  const equipScrollRef = useRef<HTMLDivElement>(null);
  const [storyIndex, setStoryIndex] = useState(0);

  const scrollEquip = (dir: "left" | "right") => {
    if (!equipScrollRef.current) return;
    equipScrollRef.current.scrollBy({
      left: dir === "left" ? -340 : 340,
      behavior: "smooth",
    });
  };

  const whyPoints = [
    {
      icon: IndianRupee,
      title: "Low Down Payment Options*",
      desc: "Structured margin plans up to 90%* LTV on select new equipment & commercial vehicles.",
    },
    {
      icon: Clock,
      title: "Quick Approval Support*",
      desc: "Dedicated credit-desk follow-up targeting 48–72 hour* initial sanction feedback.",
    },
    {
      icon: FileCheck2,
      title: "Minimal Documentation",
      desc: "Pre-checked KYC, bank statements & work orders so files never bounce for small errors.",
    },
    {
      icon: Scale,
      title: "Best Rate Comparison Across Lenders",
      desc: "We compare 15+ partner banks & NBFCs side-by-side without damaging your CIBIL score.",
    },
    {
      icon: Truck,
      title: "Doorstep Service in Kolar & Bengaluru",
      desc: "Our local Kannada & English speaking field advisors visit your site, yard, or office.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent, Zero Upfront Fees",
      desc: "We never ask for advance fees before sanction. All lender charges are 100% official.",
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Enquire",
      desc: "Call +91 70191 69994, WhatsApp, or submit a 30-second callback form.",
      image: "/images/advisor-support.webp",
    },
    {
      num: "02",
      title: "Document Pickup",
      desc: "Our Kolar or Bengaluru advisor collects & verifies KYC, bank PDF & proforma.",
      image: "/images/site-consultation.webp",
    },
    {
      num: "03",
      title: "Lender Approval",
      desc: "We match your profile to the ideal partner bank/NBFC for fastest sanction*.",
      image: "/images/office-meeting.webp",
    },
    {
      num: "04",
      title: "Disbursal & Delivery",
      desc: "Agreement signing, dealer payout & machine delivery to your project site.",
      image: "/images/hero-backhoe.webp",
    },
  ];

  const stories = cmsData.testimonials;
  const activeStory = stories[storyIndex];

  return (
    <>
      {/* 2. TRUST STRIP */}
      <section className="relative z-30 border-b border-[#E5E7EB] bg-white py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {cmsData.settings.stats.map((stat, i) => {
              const Icon = [Users, IndianRupee, Building2, Clock][i % 4];
              return (
                <Reveal key={stat.label} delay={i * 0.08}>
                  <div className="flex items-center gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-4 sm:p-5 card-hover">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B2545] text-[#F4A300]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                        <AnimatedCounter
                          value={stat.value}
                          prefix={stat.prefix || ""}
                          suffix={stat.suffix || ""}
                        />
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#4B5563]">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <p className="mt-3 text-center text-[11px] text-[#4B5563]">
            *Indicative agency benchmarks &amp; sample placeholders; actual approval timelines depend on lender policy and complete documents.
          </p>
        </div>
      </section>

      {/* 3. PARTNER LENDERS CAROUSEL */}
      <section className="bg-[#F7F9FC] py-12 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Multi-Lender Network
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#0B2545] sm:text-2xl">
              We Work With Leading Banks &amp; NBFCs
            </h2>
            <p className="mt-1 text-xs text-[#4B5563]">
              Authorized facilitation across major bank &amp; NBFC channels (official partner logos displayed upon written tie-up approval).
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {cmsData.settings.partnerCategories.map((partner, idx) => (
              <div
                key={idx}
                className="group flex flex-col items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white px-4 py-5 text-center grayscale transition duration-300 hover:grayscale-0 hover:border-[#F4A300] hover:shadow-md"
              >
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B2545]/10 text-[#0B2545] transition group-hover:bg-[#F4A300] group-hover:text-[#0B2545]">
                  <Building2 className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold text-[#1A1A2E] leading-snug">
                  {partner.name}
                </p>
                <p className="mt-1 text-[10px] font-medium text-[#1E5AA8]">
                  {partner.tag}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR LOAN PRODUCTS (4x2 Grid) */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Tailored Financial Solutions
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
                Our Loan Products
              </h2>
            </div>
            <Link
              href="/loans"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1E5AA8] hover:text-[#0B2545] transition"
            >
              Explore Detailed Eligibility &amp; Rates <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cmsData.loans.map((loan, i) => (
              <Reveal key={loan.id} delay={i * 0.05}>
                <Link
                  href={loan.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={loan.image}
                      alt={loan.alt}
                      fill
                      className="object-cover photo-grade transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    {loan.flagship && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#F4A300] px-3 py-1 text-[11px] font-extrabold text-[#0B2545] shadow">
                        Flagship Product
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-extrabold text-[#0B2545] group-hover:text-[#1E5AA8] transition">
                      {loan.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#4B5563] leading-relaxed">
                      {loan.shortDesc}
                    </p>
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#E5E7EB]">
                      <span className="text-xs font-semibold text-[#16A34A]">
                        {loan.indicativeRate}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1E5AA8] group-hover:translate-x-1 transition-transform">
                        Know More <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EQUIPMENT WE FINANCE (Horizontal Scroll) */}
      <section className="bg-[#F7F9FC] py-16 md:py-20 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                12 Machinery Categories Covered
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
                Equipment We Finance
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollEquip("left")}
                aria-label="Scroll equipment left"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#0B2545] shadow-sm hover:border-[#F4A300] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollEquip("right")}
                aria-label="Scroll equipment right"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#0B2545] shadow-sm hover:border-[#F4A300] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <Link
                href="/construction-equipment-loans"
                className="ml-2 rounded-xl bg-[#0B2545] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1E5AA8] transition"
              >
                View All 12 →
              </Link>
            </div>
          </div>

          <div
            ref={equipScrollRef}
            className="flex gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
          >
            {cmsData.equipment.map((eq) => (
              <Link
                key={eq.id}
                href="/construction-equipment-loans#equipment-grid"
                className="group w-64 shrink-0 snap-start overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover"
              >
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={eq.image}
                    alt={eq.name}
                    fill
                    className="object-cover photo-grade transition-transform duration-500 group-hover:scale-105"
                    sizes="256px"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-extrabold text-[#0B2545] group-hover:text-[#1E5AA8]">
                    {eq.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#4B5563]">
                    {eq.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE CSR GLOBAL ALLIANCE (Split Layout) */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative h-[380px] sm:h-[460px] w-full overflow-hidden rounded-2xl card-shadow">
                <Image
                  src="/images/office-meeting.webp"
                  alt="CSR Global Alliance loan advisory team reviewing contractor applications"
                  fill
                  className="object-cover photo-grade"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#0B2545]/92 p-4 text-white backdrop-blur-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F4A300]">
                    100% Genuine Facilitation
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    Zero advance fees. Dedicated Kolar &amp; Bengaluru advisors from first call to machine delivery.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Why Contractors &amp; Businesses Trust Us
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
                Why Choose CSR Global Alliance
              </h2>
              <p className="mt-5 text-base text-[#4B5563]">
                Applying directly to multiple banks wastes weeks and hurts your CIBIL score. We pre-qualify your profile and negotiate cleanly across our partner lender network.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {whyPoints.map((pt, i) => {
                  const Icon = pt.icon;
                  return (
                    <Reveal key={pt.title} delay={i * 0.06}>
                      <div className="group flex items-start gap-3.5 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-4 transition hover:border-[#F4A300] hover:bg-white hover:shadow-md">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0B2545] shadow-sm transition group-hover:bg-[#F4A300]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-extrabold text-[#0B2545]">
                            {pt.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                            {pt.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS (4-Step Timeline with Photos) */}
      <section className="bg-[#F7F9FC] py-16 md:py-20 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Fast, Simple Process
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent amber-accent-center">
              How Your Loan Gets Approved
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((st, idx) => (
              <Reveal key={st.num} delay={idx * 0.08}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover">
                  <div className="relative h-36 w-full overflow-hidden">
                    <Image
                      src={st.image}
                      alt={st.title}
                      fill
                      className="object-cover photo-grade"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F4A300] text-sm font-extrabold text-[#0B2545] shadow-md">
                      {st.num}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-extrabold text-[#0B2545]">{st.title}</h3>
                    <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0B2545] px-6 py-3 text-sm font-bold text-[#0B2545] transition hover:bg-[#0B2545] hover:text-white"
            >
              See Full 6-Step Process &amp; Document Checklist <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. MINI EMI CALCULATOR + SIDE PHOTO */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center mb-8">
            <div className="lg:col-span-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Plan Your Monthly Cashflow
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
                Quick EMI Calculator
              </h2>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/emi-calculator"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B2545] px-5 py-3 text-xs font-bold text-white hover:bg-[#1E5AA8] transition"
              >
                Open Full Calculator &amp; Eligibility Check →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-4 relative min-h-[280px] overflow-hidden rounded-2xl card-shadow">
              <Image
                src="/images/emi-calculator.webp"
                alt="Contractor planning equipment loan EMI with calculator and documents"
                fill
                className="object-cover photo-grade"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F4A300]">
                  Down Payment &amp; Margin Guide
                </p>
                <p className="mt-1 text-lg font-extrabold">
                  Know Your Exact Outflow Before Visiting Any Dealer
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <EmiCalculator mode="mini" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. CUSTOMER STORIES (Clearly Marked Placeholders + Google Reviews Link) */}
      <section className="bg-[#F7F9FC] py-16 md:py-20 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Customer Stories
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
                Contractors &amp; Businesses Across Karnataka
              </h2>
            </div>
            <a
              href={cmsData.settings.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-bold text-[#0B2545] shadow-sm hover:border-[#F4A300]"
            >
              View Google Business Reviews <ExternalLink className="h-3.5 w-3.5 text-[#1E5AA8]" />
            </a>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 card-shadow">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-5 relative h-64 sm:h-72 overflow-hidden rounded-2xl">
                <Image
                  src={activeStory.image}
                  alt={`${activeStory.machineBought} financed in ${activeStory.town}`}
                  fill
                  className="object-cover photo-grade"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                {activeStory.isPlaceholder && (
                  <span className="absolute top-3 left-3 rounded-full bg-[#0B2545]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F4A300]">
                    Sample Placeholder Slot
                  </span>
                )}
              </div>
              <div className="md:col-span-7">
                <div className="flex items-center gap-1 text-[#F4A300]">
                  {Array.from({ length: activeStory.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#F4A300]" />
                  ))}
                </div>
                <blockquote className="mt-4 text-lg font-medium text-[#1A1A2E] leading-relaxed">
                  &ldquo;{activeStory.quote}&rdquo;
                </blockquote>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-4">
                  <div>
                    <p className="font-bold text-[#0B2545]">{activeStory.customerName}</p>
                    <p className="text-xs text-[#4B5563]">
                      {activeStory.town} · {activeStory.machineBought}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setStoryIndex((i) => (i - 1 + stories.length) % stories.length)}
                      aria-label="Previous customer story"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] hover:border-[#F4A300] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4 text-[#0B2545]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setStoryIndex((i) => (i + 1) % stories.length)}
                      aria-label="Next customer story"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] hover:border-[#F4A300] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4 text-[#0B2545]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. SERVING KOLAR & BENGALURU */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Local Presence Across South Karnataka
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent amber-accent-center">
              Serving Kolar &amp; Bengaluru
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Stylised Karnataka Corridor Map */}
            <div className="lg:col-span-5 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-6 flex flex-col justify-between card-shadow">
              <div>
                <h3 className="text-lg font-extrabold text-[#0B2545]">
                  NH-75 Corridor Coverage
                </h3>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Rapid doorstep field executive visits across Kolar district &amp; Greater Bengaluru.
                </p>
              </div>
              <div className="my-5 flex items-center justify-center">
                <svg viewBox="0 0 360 220" className="w-full max-w-sm" aria-label="Map of Kolar and Bengaluru Service Corridor">
                  <rect width="360" height="220" rx="16" fill="#0B2545" />
                  <path
                    d="M35 165 Q 115 110, 180 120 T 320 65"
                    stroke="#F4A300"
                    strokeWidth="3"
                    strokeDasharray="6 5"
                    fill="none"
                  />
                  {/* Bengaluru Pin */}
                  <circle cx="115" cy="126" r="14" fill="#1E5AA8" opacity="0.45" />
                  <circle cx="115" cy="126" r="7" fill="#F4A300" />
                  <text x="72" y="154" fill="#FFFFFF" fontSize="12" fontWeight="700">Bengaluru Branch</text>
                  <text x="74" y="169" fill="#CBD5E1" fontSize="9">Whitefield · Peenya · E-City</text>

                  {/* Hoskote */}
                  <circle cx="195" cy="108" r="4" fill="#FFFFFF" />
                  <text x="176" y="96" fill="#E2E8F0" fontSize="10">Hoskote</text>

                  {/* Kolar Pin */}
                  <circle cx="272" cy="82" r="15" fill="#16A34A" opacity="0.4" />
                  <circle cx="272" cy="82" r="7" fill="#F4A300" />
                  <text x="220" y="54" fill="#FFFFFF" fontSize="12" fontWeight="700">Kolar Head Office</text>
                  <text x="210" y="110" fill="#CBD5E1" fontSize="9">KGF · Mulbagal · Malur</text>
                </svg>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cmsData.settings.areasServed.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B2545]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Two Branch Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {cmsData.settings.branches.map((branch) => (
                <div
                  key={branch.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover"
                >
                  <div className="relative h-48 w-full">
                    <Image
                      src={branch.image}
                      alt={branch.name}
                      fill
                      className="object-cover photo-grade"
                      sizes="(max-width: 640px) 100vw, 30vw"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0B2545] px-3 py-1 text-[11px] font-bold text-[#F4A300]">
                      {branch.badge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-extrabold text-[#0B2545] flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#F4A300]" />
                      {branch.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-[#4B5563] leading-relaxed">
                      {branch.address}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[#1E5AA8]">
                      {branch.timings}
                    </p>
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#0B2545]/20 py-2.5 text-xs font-bold text-[#0B2545] transition hover:bg-[#0B2545] hover:text-white"
                    >
                      Get Directions <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. REFER & EARN TEASER */}
      <section className="bg-[#F7F9FC] py-14 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:grid-cols-12 card-shadow">
            <div className="lg:col-span-5 relative h-60 w-full overflow-hidden rounded-xl">
              <Image
                src="/images/refer-friends.webp"
                alt="Partners shaking hands on a successful equipment referral"
                fill
                className="object-cover photo-grade"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4A300]/20 px-3 py-1 text-xs font-bold text-[#0B2545]">
                <Handshake className="h-3.5 w-3.5 text-[#F4A300]" />
                Dealer, Operator &amp; Customer Referral Program
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                Refer a Customer, Earn Rewards After Disbursal
              </h2>
              <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                Know a contractor buying a JCB, excavator, tipper, or tractor—or a business owner seeking LAP or MSME capital? Share the lead and earn transparent rewards once the bank/NBFC disburses.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/refer-and-earn"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F4A300] px-6 py-3 text-sm font-bold text-[#0B2545] shadow transition hover:bg-[#DC9100]"
                >
                  Explore Refer &amp; Earn <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/refer-and-earn#sub-dsa"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0B2545]/20 px-6 py-3 text-sm font-bold text-[#0B2545] hover:bg-[#F7F9FC]"
                >
                  Become a Channel Partner
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. LATEST FROM KNOWLEDGE CENTER */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Guides &amp; Financial Insights
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-4xl amber-accent">
                Latest from the Knowledge Center
              </h2>
            </div>
            <Link
              href="/knowledge-center"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1E5AA8] hover:text-[#0B2545]"
            >
              Read All 9 Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {cmsData.blog.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <Link
                  href={`/knowledge-center/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover photo-grade transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0B2545]">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold text-[#4B5563]">
                      {post.publishedAt} · {post.readTime}
                    </p>
                    <h3 className="mt-2 text-lg font-extrabold text-[#0B2545] group-hover:text-[#1E5AA8] transition">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#4B5563]">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1E5AA8]">
                      Read Guide <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

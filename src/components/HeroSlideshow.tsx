"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { cmsData } from "@/lib/cms";
import { useApplyModal } from "@/context/ApplyModalContext";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

interface SlideItem {
  id: number;
  image: string;
  alt: string;
  badge: string;
  headline: string;
  headlineKn: string;
  subtext: string;
  subtextKn: string;
  primaryCta: { label: string; action: "apply" | "link" | "call"; href?: string };
  secondaryCta?: { label: string; action: "call" | "whatsapp" | "link" | "apply"; href?: string };
}

const SLIDES: SlideItem[] = [
  {
    id: 1,
    image: "/images/hero-excavator.webp",
    alt: "Yellow hydraulic excavator at an Indian construction site at sunset",
    badge: "Flagship · Construction Equipment",
    headline: "Construction Equipment Loans Made Simple",
    headlineKn: "ನಿರ್ಮಾಣ ಯಂತ್ರೋಪಕರಣ ಸಾಲಗಳು ಈಗ ಅತ್ಯಂತ ಸುಲಭ",
    subtext: "Finance for JCBs, excavators, cranes & more, new or used",
    subtextKn: "ಹೊಸ ಮತ್ತು ಹಳೆಯ JCB, ಎಕ್ಸ್‌ಕವೇಟರ್, ಕ್ರೇನ್‌ಗಳಿಗೆ ಸುಲಭ ಸಾಲ ಸೌಲಭ್ಯ",
    primaryCta: { label: "Apply Now", action: "apply" },
    secondaryCta: { label: "Call 70191 69994", action: "call" },
  },
  {
    id: 2,
    image: "/images/hero-backhoe.webp",
    alt: "Backhoe loader operating on a Karnataka road construction project",
    badge: "Kolar & Bengaluru Doorstep Service",
    headline: "Own Your Machine. Grow Your Business.",
    headlineKn: "ನಿಮ್ಮ ಯಂತ್ರದ ಮಾಲೀಕರಾಗಿ. ವ್ಯವಹಾರವನ್ನು ಬೆಳೆಸಿ.",
    subtext: "Low down payment, quick processing, doorstep service in Kolar & Bengaluru",
    subtextKn: "ಕಡಿಮೆ ಡೌನ್ ಪೇಮೆಂಟ್, ತ್ವರಿತ ಪ್ರಕ್ರಿಯೆ, ಕೋಲಾರ ಮತ್ತು ಬೆಂಗಳೂರಿನಲ್ಲಿ ಮನೆಬಾಗಿಲ ಸೇವೆ",
    primaryCta: { label: "Check Eligibility", action: "link", href: "/emi-calculator#eligibility" },
    secondaryCta: { label: "WhatsApp Us", action: "whatsapp" },
  },
  {
    id: 3,
    image: "/images/hero-bengaluru.webp",
    alt: "Bengaluru city skyline with modern commercial towers and construction",
    badge: "Bengaluru Commercial & MSME Desk",
    headline: "Funding Bengaluru's Builders",
    headlineKn: "ಬೆಂಗಳೂರಿನ ನಿರ್ಮಾಣ ಉದ್ಯಮಿಗಳಿಗೆ ಹಣಕಾಸು ನೆರವು",
    subtext: "Business loans, loans against property and working capital",
    subtextKn: "ವ್ಯಾಪಾರ ಸಾಲ, ಆಸ್ತಿ ಅಡಮಾನ ಸಾಲ ಮತ್ತು ವರ್ಕಿಂಗ್ ಕ್ಯಾಪಿಟಲ್ ಸೌಲಭ್ಯ",
    primaryCta: { label: "Explore Loans", action: "link", href: "/loans" },
    secondaryCta: { label: "Apply Now", action: "apply" },
  },
  {
    id: 4,
    image: "/images/hero-handshake.webp",
    alt: "Contractor and loan advisor collaborating in modern financial advisory office",
    badge: "Dedicated Single-Advisor Support",
    headline: "Trusted Loan Partner, Personal Service",
    headlineKn: "ನಂಬಿಕಸ್ಥ ಸಾಲ ಪಾಲುದಾರ, ವೈಯಕ್ತಿಕ ಸೇವೆ",
    subtext: "One advisor handles your loan from enquiry to disbursal",
    subtextKn: "ವಿಚಾರಣೆಯಿಂದ ಹಣ ಬಿಡುಗಡೆಯವರೆಗೆ ಒಬ್ಬರೇ ಸಲಹೆಗಾರರ ಸಂಪೂರ್ಣ ನೆರವು",
    primaryCta: { label: "Talk to an Advisor", action: "call" },
    secondaryCta: { label: "How It Works", action: "link", href: "/how-it-works" },
  },
  {
    id: 5,
    image: "/images/hero-tractor.webp",
    alt: "Tractor working in green Karnataka farmland at sunrise",
    badge: "Agri, Transport & MSME Finance",
    headline: "Tractor, Vehicle & Business Loans",
    headlineKn: "ಟ್ರ್ಯಾಕ್ಟರ್, ವಾಹನ ಮತ್ತು ವ್ಯಾಪಾರ ಸಾಲಗಳು",
    subtext: "Loans for farmers, transporters and MSMEs across Karnataka",
    subtextKn: "ಕರ್ನಾಟಕದ ರೈತರು, ಸಾಗಣೆದಾರರು ಮತ್ತು MSME ಉದ್ಯಮಿಗಳಿಗೆ ಸಾಲ",
    primaryCta: { label: "View All Loans", action: "link", href: "/loans" },
    secondaryCta: { label: "WhatsApp Us", action: "whatsapp" },
  },
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const { openApplyModal } = useApplyModal();
  const { lang } = useLanguage();

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % SLIDES.length);

  const slide = SLIDES[current];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-[#0B2545] min-h-[75vh] lg:min-h-[90vh] flex items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Featured Loan Slideshow"
    >
      {/* Background Crossfading Slides with Ken-Burns Zoom */}
      {SLIDES.map((item, idx) => {
        const isActive = idx === current;
        return (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-[800ms] ease-in-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className={`relative h-full w-full ${isActive ? "animate-ken-burns" : ""}`}>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                priority={idx === 0}
                className="object-cover object-center photo-grade"
                sizes="100vw"
              />
            </div>
          </div>
        );
      })}

      {/* Left-to-Right Navy Gradient Overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(95deg, rgba(11,37,69,0.92) 0%, rgba(11,37,69,0.78) 48%, rgba(11,37,69,0.28) 100%)",
        }}
      />

      {/* Foreground Content + Fixed Glass Quick Loan Enquiry Card */}
      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Slide Copy */}
          <div className="lg:col-span-7 text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F4A300]/50 bg-[#0B2545]/75 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F4A300] backdrop-blur-sm">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {slide.badge}
                </span>

                <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                  {lang === "kn" ? slide.headlineKn : slide.headline}
                </h1>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                >
                  <p className="mt-4 max-w-xl text-base text-white/90 sm:text-xl leading-relaxed">
                    {lang === "kn" ? slide.subtextKn : slide.subtext}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    {slide.primaryCta.action === "apply" ? (
                      <button
                        type="button"
                        onClick={() => openApplyModal("Construction Equipment Loan")}
                        className="rounded-xl bg-[#F4A300] px-6 py-3.5 text-sm font-extrabold text-[#0B2545] shadow-lg transition hover:bg-[#DC9100] cursor-pointer"
                      >
                        {slide.primaryCta.label}
                      </button>
                    ) : slide.primaryCta.action === "call" ? (
                      <a
                        href={cmsData.settings.phoneHref}
                        onClick={() => trackEvent("call_click", { source: "hero-primary" })}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#F4A300] px-6 py-3.5 text-sm font-extrabold text-[#0B2545] shadow-lg transition hover:bg-[#DC9100]"
                      >
                        <PhoneCall className="h-4 w-4" />
                        {slide.primaryCta.label}
                      </a>
                    ) : (
                      <Link
                        href={slide.primaryCta.href || "/loans"}
                        className="rounded-xl bg-[#F4A300] px-6 py-3.5 text-sm font-extrabold text-[#0B2545] shadow-lg transition hover:bg-[#DC9100]"
                      >
                        {slide.primaryCta.label}
                      </Link>
                    )}

                    {slide.secondaryCta &&
                      (slide.secondaryCta.action === "call" ? (
                        <a
                          href={cmsData.settings.phoneHref}
                          onClick={() => trackEvent("call_click", { source: "hero-secondary" })}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                        >
                          <PhoneCall className="h-4 w-4 text-[#F4A300]" />
                          {slide.secondaryCta.label}
                        </a>
                      ) : slide.secondaryCta.action === "whatsapp" ? (
                        <a
                          href={cmsData.settings.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEvent("whatsapp_click", { source: "hero-secondary" })}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#15803D]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {slide.secondaryCta.label}
                        </a>
                      ) : slide.secondaryCta.action === "apply" ? (
                        <button
                          type="button"
                          onClick={() => openApplyModal("Business / MSME Loan")}
                          className="rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 cursor-pointer"
                        >
                          {slide.secondaryCta.label}
                        </button>
                      ) : (
                        <Link
                          href={slide.secondaryCta.href || "/how-it-works"}
                          className="rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                        >
                          {slide.secondaryCta.label}
                        </Link>
                      ))}
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Controls: Arrows + Dots */}
            <div className="mt-9 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-[#F4A300] hover:text-[#0B2545] hover:border-[#F4A300] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-[#F4A300] hover:text-[#0B2545] hover:border-[#F4A300] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center gap-2" role="tablist" aria-label="Slide pagination">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    onClick={() => setCurrent(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-selected={idx === current}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === current ? "w-8 bg-[#F4A300]" : "w-2.5 bg-white/45 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
              <span className="hidden sm:inline text-xs font-medium text-white/70">
                {paused ? "Paused" : "Auto-advancing"} · 0{current + 1} / 0{SLIDES.length}
              </span>
            </div>
          </div>

          {/* Right Fixed Glass Quick Loan Enquiry Card (Desktop + Tablet/Mobile stacked below) */}
          <div className="lg:col-span-5">
            <LeadForm variant="hero-glass" sourceLabel="homepage-hero-glass" />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Clock,
  Globe,
  Mail,
  MapPin,
  Menu,
  PhoneCall,
  X,
} from "lucide-react";
import { cmsData } from "@/lib/cms";
import { useLanguage } from "@/context/LanguageContext";
import { useApplyModal } from "@/context/ApplyModalContext";
import { trackEvent } from "@/lib/analytics";

export default function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const { openApplyModal } = useApplyModal();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/loans", label: t.nav.loans, hasMega: true },
    { href: "/emi-calculator", label: t.nav.emi },
    { href: "/how-it-works", label: t.nav.howItWorks },
    { href: "/refer-and-earn", label: t.nav.refer },
    { href: "/faqs", label: t.nav.faqs },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Info Bar */}
      <div className="bg-[#0B2545] text-white/90 text-xs">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={cmsData.settings.phoneHref}
              onClick={() => trackEvent("call_click", { source: "topbar" })}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#F4A300] transition"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#F4A300]" />
              {cmsData.settings.phoneDisplay}
            </a>
            <a
              href={`mailto:${cmsData.settings.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#F4A300] transition"
            >
              <Mail className="h-3.5 w-3.5 text-[#F4A300]" />
              {cmsData.settings.email}
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#F4A300]" />
              Kolar · Bengaluru
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-white/80">
              <Clock className="h-3.5 w-3.5 text-[#F4A300]" />
              {cmsData.settings.workingHours}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-[#F4A300]">
              Loan Facilitation &amp; DSA
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div
        className={`bg-white transition-shadow duration-300 border-b border-[#E5E7EB] ${
          scrolled ? "shadow-lg" : "shadow-none"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="40" height="40" rx="10" fill="#0B2545" />
              <path
                d="M10 27L17.5 13L22.5 21L26.5 15L31 27H10Z"
                fill="#F4A300"
              />
              <circle cx="26.5" cy="11.5" r="2.5" fill="#FFFFFF" />
            </svg>
            <div className="leading-tight">
              <span className="block font-heading text-base sm:text-lg font-extrabold tracking-tight text-[#0B2545] group-hover:text-[#1E5AA8] transition">
                {t.brand}
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#4B5563]">
                Kolar · Bengaluru
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    (item.hasMega && pathname === "/construction-equipment-loans");

              if (item.hasMega) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                  >
                    <button
                      type="button"
                      onClick={() => setMegaOpen((v) => !v)}
                      aria-expanded={megaOpen}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition cursor-pointer ${
                        active
                          ? "text-[#1E5AA8] bg-[#F7F9FC]"
                          : "text-[#1A1A2E] hover:text-[#1E5AA8] hover:bg-[#F7F9FC]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          megaOpen ? "rotate-180 text-[#F4A300]" : ""
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    active
                      ? "text-[#1E5AA8] bg-[#F7F9FC]"
                      : "text-[#1A1A2E] hover:text-[#1E5AA8] hover:bg-[#F7F9FC]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* EN / ಕನ್ನಡ Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language between English and Kannada"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F7F9FC] px-2.5 py-1.5 text-xs font-bold text-[#0B2545] transition hover:border-[#1E5AA8] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#1E5AA8]" />
              <span className={lang === "en" ? "text-[#1E5AA8]" : "text-[#4B5563]"}>EN</span>
              <span className="text-[#E5E7EB]">/</span>
              <span className={lang === "kn" ? "text-[#1E5AA8]" : "text-[#4B5563]"}>ಕನ್ನಡ</span>
            </button>

            <a
              href={cmsData.settings.phoneHref}
              onClick={() => trackEvent("call_click", { source: "header" })}
              title="Call +91 70191 69994"
              aria-label="Call CSR Global Alliance"
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B2545]/15 text-[#0B2545] transition hover:border-[#F4A300] hover:bg-[#F4A300]/10"
            >
              <PhoneCall className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => openApplyModal("Construction Equipment Loan")}
              className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#F4A300] px-4 py-2.5 text-sm font-bold text-[#0B2545] shadow-sm transition hover:bg-[#DC9100] cursor-pointer"
            >
              {t.nav.applyNow}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#0B2545] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Loans Mega-Menu */}
        {megaOpen && (
          <div className="hidden xl:block border-t border-[#E5E7EB] bg-white shadow-2xl">
            <div className="mx-auto max-w-[1280px] px-8 py-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F4A300]">
                    Multi-Lender Loan Solutions
                  </p>
                  <h3 className="text-lg font-bold text-[#0B2545]">
                    Compare Offers Across 15+ Partner Banks &amp; NBFCs*
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href="/construction-equipment-loans"
                    className="rounded-xl bg-[#0B2545] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E5AA8] transition"
                  >
                    Flagship: {t.nav.constructionEquipment} →
                  </Link>
                  <Link
                    href="/loans"
                    className="rounded-xl border border-[#E5E7EB] px-4 py-2 text-xs font-bold text-[#0B2545] hover:border-[#F4A300] transition"
                  >
                    {t.nav.allLoans}
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3.5">
                {cmsData.loans.map((loan) => (
                  <Link
                    key={loan.id}
                    href={loan.slug}
                    className="group flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-[#F7F9FC]/60 p-3 transition hover:border-[#F4A300] hover:bg-white hover:shadow-md"
                  >
                    <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={loan.image}
                        alt={loan.alt}
                        fill
                        className="object-cover photo-grade group-hover:scale-105 transition-transform"
                        sizes="64px"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-sm font-bold text-[#0B2545] group-hover:text-[#1E5AA8]">
                          {loan.title}
                        </p>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs text-[#4B5563] leading-snug">
                        {loan.shortDesc}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    pathname === item.href
                      ? "bg-[#F7F9FC] text-[#1E5AA8]"
                      : "text-[#1A1A2E] hover:bg-[#F7F9FC]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/construction-equipment-loans"
                className="rounded-xl bg-[#0B2545]/5 px-3.5 py-2.5 text-sm font-bold text-[#0B2545]"
              >
                ★ {t.nav.constructionEquipment}
              </Link>
              <Link
                href="/knowledge-center"
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#1A1A2E] hover:bg-[#F7F9FC]"
              >
                Knowledge Center (Blog)
              </Link>
              <div className="mt-3 pt-3 border-t border-[#E5E7EB] flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openApplyModal("Construction Equipment Loan");
                  }}
                  className="flex-1 rounded-xl bg-[#F4A300] py-3 text-center text-sm font-bold text-[#0B2545]"
                >
                  {t.nav.applyNow}
                </button>
                <a
                  href={cmsData.settings.phoneHref}
                  className="flex-1 rounded-xl bg-[#0B2545] py-3 text-center text-sm font-bold text-white"
                >
                  {t.nav.callNow}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

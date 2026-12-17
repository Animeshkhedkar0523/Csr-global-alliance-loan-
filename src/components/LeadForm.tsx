"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock, MessageCircle, PhoneCall, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { isValidIndianMobile } from "@/lib/finance";
import { trackEvent } from "@/lib/analytics";
import { cmsData } from "@/lib/cms";

interface LeadFormProps {
  variant?: "hero-glass" | "standard" | "detailed" | "referral";
  defaultLoanType?: string;
  sourceLabel?: string;
  enableOtp?: boolean;
  onSuccess?: () => void;
}

const LOAN_OPTIONS = [
  "Construction Equipment Loan",
  "Used Equipment Loan",
  "Commercial Vehicle Loan",
  "Tractor & Farm Loan",
  "Business / MSME Loan",
  "Loan Against Property",
  "Home Loan",
  "Personal Loan",
  "Used Car Loan",
];

const CITIES = [
  "Kolar",
  "Bengaluru",
  "KGF / Bangarpet",
  "Mulbagal",
  "Malur",
  "Srinivaspur",
  "Hoskote",
  "Whitefield / KR Puram",
  "Other Karnataka District",
];

export default function LeadForm({
  variant = "standard",
  defaultLoanType = "Construction Equipment Loan",
  sourceLabel = "website-form",
  enableOtp = false,
  onSuccess,
}: LeadFormProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [loanType, setLoanType] = useState(defaultLoanType);
  const [city, setCity] = useState("Kolar");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [preferredTime, setPreferredTime] = useState("Anytime (9:30 AM – 6:30 PM)");
  const [message, setMessage] = useState("");
  const [refereeName, setRefereeName] = useState("");
  const [refereeMobile, setRefereeMobile] = useState("");
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState("");

  // Optional OTP state
  const [otpRequested, setOtpRequested] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const isHero = variant === "hero-glass";
  const isDetailed = variant === "detailed";
  const isReferral = variant === "referral";
  const showOtp = enableOtp && process.env.NEXT_PUBLIC_SITE_MODE !== "demo";

  const handleRequestOtp = () => {
    setError("");
    if (!isValidIndianMobile(mobile)) {
      setError("Enter a valid 10-digit Indian mobile number (starting with 6–9) to verify OTP.");
      return;
    }
    const code = String(Math.floor(1000 + Math.random() * 9000));
    setGeneratedOtp(code);
    setOtpRequested(true);
  };

  const handleVerifyOtp = () => {
    if (otpInput.trim() === generatedOtp) {
      setOtpVerified(true);
      setError("");
    } else {
      setError("Incorrect OTP code. Please check the 4-digit code shown.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidIndianMobile(mobile)) {
      setError("Please enter a valid 10-digit Indian mobile number starting with 6–9.");
      return;
    }
    if (isReferral) {
      if (refereeName.trim().length < 2) {
        setError("Please enter the referred customer's full name.");
        return;
      }
      if (!isValidIndianMobile(refereeMobile)) {
        setError("Please enter a valid 10-digit mobile number for the referred customer.");
        return;
      }
    }
    if (showOtp && otpRequested && !otpVerified) {
      setError("Please verify your OTP code or continue after verifying.");
      return;
    }
    if (!consent) {
      setError("Please authorise CSR Global Alliance to contact you.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          mobile,
          loanType,
          city,
          email,
          amount,
          preferredTime,
          message,
          refereeName,
          refereeMobile,
          consent,
          honeypot,
          source: sourceLabel,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your request. Please call +91 70191 69994.");
        return;
      }
      setSubmittedLeadId(data.leadId || "CSR-NEW");
      trackEvent("lead_submitted", { loanType, city, source: sourceLabel });
      onSuccess?.();
    } catch {
      setError("Network error. Please reach us directly on +91 70191 69994 or WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    isReferral
      ? `Hi CSR Global Alliance, I submitted a referral (${submittedLeadId}). Referrer: ${name} (${mobile}), Lead: ${refereeName} (${refereeMobile}) for ${loanType} in ${city}.`
      : `Hi CSR Global Alliance, I submitted a loan enquiry (${submittedLeadId}). Name: ${name}, Mobile: ${mobile}, Loan: ${loanType}, City: ${city}${amount ? `, Amount: ${amount}` : ""}.`
  );

  if (submittedLeadId) {
    return (
      <div
        className={`rounded-2xl p-6 text-center ${
          isHero ? "hero-glass-card" : "bg-white border border-[#E5E7EB] card-shadow"
        }`}
      >
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A]/15 text-[#16A34A]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-[#0B2545]">Enquiry Confirmed!</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#1E5AA8]">
          Reference ID: {submittedLeadId}
        </p>
        <p className="mt-2 text-sm text-[#4B5563]">
          {t.heroForm.success}
        </p>
        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={`https://wa.me/917019169994?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { source: "form-confirmation" })}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4" />
            Send Details on WhatsApp
          </a>
          <a
            href={cmsData.settings.phoneHref}
            onClick={() => trackEvent("call_click", { source: "form-confirmation" })}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0B2545]/20 px-4 py-2.5 text-sm font-semibold text-[#0B2545] transition hover:bg-[#F7F9FC]"
          >
            <PhoneCall className="h-4 w-4" />
            Call +91 70191 69994
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedLeadId(null);
              setName("");
              setMobile("");
              setMessage("");
              setRefereeName("");
              setRefereeMobile("");
            }}
            className="mt-1 text-xs font-medium text-[#1E5AA8] underline"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl ${
        isHero
          ? "hero-glass-card p-6 sm:p-7"
          : "bg-white border border-[#E5E7EB] p-6 sm:p-7 card-shadow"
      }`}
      noValidate
    >
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="companyFax"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="mb-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-bold text-[#0B2545]">
            {isReferral ? "Refer a Customer & Earn" : t.heroForm.title}
          </h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#16A34A]/10 px-2.5 py-1 text-[11px] font-semibold text-[#16A34A]">
            <ShieldCheck className="h-3.5 w-3.5" />
            ₹0 Agency Fee
          </span>
        </div>
        <p className="mt-1 text-xs text-[#4B5563]">
          {isReferral
            ? "Share a genuine buyer or borrower contact. Payout after bank/NBFC disbursal."
            : t.heroForm.subtitle}
        </p>
      </div>

      <div className="space-y-3.5">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
            {isReferral ? "Your Name (Referrer) *" : `${t.heroForm.name} *`}
          </label>
          <input
            type="text"
            required
            placeholder="e.g., Ramesh Gowda"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1A1A2E] outline-none transition focus:border-[#1E5AA8] focus:ring-2 focus:ring-[#1E5AA8]/15"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
            {isReferral ? "Your 10-Digit Mobile *" : `${t.heroForm.mobile} *`}
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#4B5563]">
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                placeholder="70191 69994"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value.replace(/\D/g, "").slice(0, 10));
                  setOtpVerified(false);
                }}
                className="w-full rounded-xl border border-[#E5E7EB] bg-white py-2.5 pl-11 pr-3.5 text-sm text-[#1A1A2E] outline-none transition focus:border-[#1E5AA8] focus:ring-2 focus:ring-[#1E5AA8]/15"
              />
            </div>
            {showOtp && !otpVerified && (
              <button
                type="button"
                onClick={handleRequestOtp}
                className="shrink-0 rounded-xl border border-[#1E5AA8] px-3 py-2 text-xs font-semibold text-[#1E5AA8] transition hover:bg-[#1E5AA8] hover:text-white"
              >
                {otpRequested ? "Resend OTP" : "Verify OTP"}
              </button>
            )}
          </div>
          {showOtp && otpRequested && !otpVerified && (
            <div className="mt-2 rounded-xl bg-[#F7F9FC] p-3 border border-[#E5E7EB]">
              <p className="text-[11px] text-[#4B5563] mb-1.5">
                Verification Code (Demo OTP: <strong className="text-[#0B2545]">{generatedOtp}</strong>)
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={4}
                  placeholder="Enter 4-digit OTP"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs outline-none focus:border-[#1E5AA8]"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  className="rounded-lg bg-[#0B2545] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Confirm
                </button>
              </div>
            </div>
          )}
          {otpVerified && (
            <p className="mt-1 text-xs font-semibold text-[#16A34A]">
              ✓ Mobile number verified
            </p>
          )}
        </div>

        {isReferral && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
                Customer Name *
              </label>
              <input
                type="text"
                required
                placeholder="Lead's full name"
                value={refereeName}
                onChange={(e) => setRefereeName(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1A1A2E] outline-none focus:border-[#1E5AA8]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
                Customer Mobile *
              </label>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                placeholder="10-digit mobile"
                value={refereeMobile}
                onChange={(e) => setRefereeMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1A1A2E] outline-none focus:border-[#1E5AA8]"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
              {t.heroForm.loanType}
            </label>
            <select
              value={loanType}
              onChange={(e) => setLoanType(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1A1A2E] outline-none transition focus:border-[#1E5AA8]"
            >
              {LOAN_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
              {t.heroForm.city}
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1A1A2E] outline-none transition focus:border-[#1E5AA8]"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isDetailed && (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  placeholder="you@company.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1A1A2E] outline-none focus:border-[#1E5AA8]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
                  Required Loan Amount
                </label>
                <input
                  type="text"
                  placeholder="e.g., ₹25 Lakhs"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1A1A2E] outline-none focus:border-[#1E5AA8]"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
                Preferred Callback Time
              </label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1A1A2E] outline-none focus:border-[#1E5AA8]"
              >
                <option>Morning (9:30 AM – 12:30 PM)</option>
                <option>Afternoon (12:30 PM – 4:00 PM)</option>
                <option>Evening (4:00 PM – 6:30 PM)</option>
                <option>Anytime (9:30 AM – 6:30 PM)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1A1A2E]">
                Equipment / Requirement Notes
              </label>
              <textarea
                rows={3}
                placeholder="Tell us machine model, new/used, or business requirement..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#1A1A2E] outline-none focus:border-[#1E5AA8]"
              />
            </div>
          </>
        )}

        <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#E5E7EB] accent-[#0B2545]"
          />
          <span className="text-[11.5px] leading-snug text-[#4B5563]">
            {t.heroForm.consent}
          </span>
        </label>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 border border-red-200">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-[#F4A300] px-5 py-3.5 text-sm font-bold text-[#0B2545] shadow-md transition hover:bg-[#DC9100] disabled:opacity-60 cursor-pointer"
        >
          {submitting ? "Submitting..." : isReferral ? "Submit Referral Lead" : t.heroForm.submit}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#4B5563]">
          <Lock className="h-3 w-3 text-[#16A34A]" />
          100% private. Zero spam or upfront charges.
        </p>
      </div>
    </form>
  );
}

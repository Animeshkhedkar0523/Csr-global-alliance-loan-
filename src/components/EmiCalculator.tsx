"use client";

import React, { useMemo, useState } from "react";
import { Download, Calculator, ArrowRight } from "lucide-react";
import { calculateEMI, formatINR } from "@/lib/finance";
import { useApplyModal } from "@/context/ApplyModalContext";
import { trackEvent } from "@/lib/analytics";

interface EmiCalculatorProps {
  mode?: "mini" | "full";
  defaultAmount?: number;
  defaultRate?: number;
  defaultTenure?: number;
}

export default function EmiCalculator({
  mode = "full",
  defaultAmount = 2500000,
  defaultRate = 12.5,
  defaultTenure = 48,
}: EmiCalculatorProps) {
  const { openApplyModal } = useApplyModal();
  const [amount, setAmount] = useState(defaultAmount);
  const [rate, setRate] = useState(defaultRate);
  const [tenure, setTenure] = useState(defaultTenure);
  const [showSchedule, setShowSchedule] = useState(mode === "full");

  const result = useMemo(() => calculateEMI(amount, rate, tenure), [amount, rate, tenure]);

  const principalPct =
    result.totalPayment > 0 ? Math.round((amount / result.totalPayment) * 100) : 50;
  const interestPct = 100 - principalPct;

  // SVG Donut geometry
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const interestStroke = (interestPct / 100) * circumference;

  const handleDownloadCsv = () => {
    const header = "Year,Principal Paid (INR),Interest Paid (INR),Ending Balance (INR)\n";
    const rows = result.schedule
      .map((r) => `${r.year},${r.principalPaid},${r.interestPaid},${r.endingBalance}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CSR-Global-Alliance-EMI-Schedule-${amount}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    trackEvent("emi_calculated", { amount, rate, tenure });
  };

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 card-shadow">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Sliders */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2545] text-[#F4A300]">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#0B2545]">
                Loan EMI Estimator
              </h3>
              <p className="text-xs text-[#4B5563]">
                Indicative monthly outflow based on reducing-balance formula
              </p>
            </div>
          </div>

          {/* Loan Amount */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label className="text-sm font-bold text-[#1A1A2E]">
                Loan Amount
              </label>
              <div className="flex items-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] px-3 py-1.5">
                <span className="text-xs font-bold text-[#4B5563]">₹</span>
                <input
                  type="number"
                  min={100000}
                  max={20000000}
                  step={50000}
                  value={amount}
                  onChange={(e) => setAmount(Math.min(20000000, Math.max(100000, Number(e.target.value) || 100000)))}
                  aria-label="Loan Amount in Rupees"
                  className="w-28 bg-transparent text-right text-sm font-extrabold text-[#0B2545] outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min={100000}
              max={20000000}
              step={50000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-[#F4A300] cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#4B5563]">
              <span>₹1 Lakh</span>
              <span>₹1 Crore</span>
              <span>₹2 Crore</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label className="text-sm font-bold text-[#1A1A2E]">
                Indicative Interest Rate (p.a.)
              </label>
              <div className="flex items-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] px-3 py-1.5">
                <input
                  type="number"
                  min={8}
                  max={24}
                  step={0.25}
                  value={rate}
                  onChange={(e) => setRate(Math.min(24, Math.max(8, Number(e.target.value) || 8)))}
                  aria-label="Interest Rate Percent"
                  className="w-16 bg-transparent text-right text-sm font-extrabold text-[#0B2545] outline-none"
                />
                <span className="text-xs font-bold text-[#4B5563]">%</span>
              </div>
            </div>
            <input
              type="range"
              min={8}
              max={24}
              step={0.25}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-[#F4A300] cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#4B5563]">
              <span>8%</span>
              <span>16%</span>
              <span>24%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label className="text-sm font-bold text-[#1A1A2E]">
                Loan Tenure (Months)
              </label>
              <div className="flex items-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] px-3 py-1.5">
                <input
                  type="number"
                  min={12}
                  max={84}
                  step={6}
                  value={tenure}
                  onChange={(e) => setTenure(Math.min(84, Math.max(12, Number(e.target.value) || 12)))}
                  aria-label="Tenure in Months"
                  className="w-14 bg-transparent text-right text-sm font-extrabold text-[#0B2545] outline-none"
                />
                <span className="text-xs font-bold text-[#4B5563]">mo</span>
              </div>
            </div>
            <input
              type="range"
              min={12}
              max={84}
              step={6}
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full accent-[#F4A300] cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#4B5563]">
              <span>12 mo (1 yr)</span>
              <span>48 mo (4 yrs)</span>
              <span>84 mo (7 yrs)</span>
            </div>
          </div>
        </div>

        {/* Right Result + Donut Chart */}
        <div className="lg:col-span-5 rounded-2xl bg-[#F7F9FC] p-6 border border-[#E5E7EB]">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Estimated Monthly EMI*
            </p>
            <p className="mt-1 font-heading text-3xl sm:text-4xl font-extrabold text-[#0B2545]">
              {formatINR(result.emi)}
              <span className="text-sm font-medium text-[#4B5563]"> /mo</span>
            </p>
          </div>

          {/* SVG Donut */}
          <div className="my-5 flex items-center justify-center gap-6">
            <svg width="144" height="144" viewBox="0 0 144 144" aria-label="Principal vs Interest Chart">
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke="#0B2545"
                strokeWidth="18"
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke="#F4A300"
                strokeWidth="18"
                strokeDasharray={`${interestStroke} ${circumference}`}
                strokeDashoffset="0"
                transform="rotate(-90 72 72)"
              />
              <text
                x="72"
                y="68"
                textAnchor="middle"
                className="fill-[#0B2545] text-xs font-bold"
              >
                {principalPct}%
              </text>
              <text
                x="72"
                y="84"
                textAnchor="middle"
                className="fill-[#4B5563] text-[10px]"
              >
                Principal
              </text>
            </svg>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-[#0B2545]" />
                <div>
                  <p className="text-[#4B5563]">Principal Amount</p>
                  <p className="font-bold text-[#0B2545]">{formatINR(amount)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-[#F4A300]" />
                <div>
                  <p className="text-[#4B5563]">Total Interest</p>
                  <p className="font-bold text-[#0B2545]">{formatINR(result.totalInterest)}</p>
                </div>
              </div>
              <div className="pt-1 border-t border-[#E5E7EB]">
                <p className="text-[#4B5563]">Total Payable</p>
                <p className="font-extrabold text-[#1E5AA8]">{formatINR(result.totalPayment)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => openApplyModal("Construction Equipment Loan")}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4A300] px-4 py-3 text-sm font-bold text-[#0B2545] shadow transition hover:bg-[#DC9100] cursor-pointer"
            >
              Apply for Exact Lender Quote
              <ArrowRight className="h-4 w-4" />
            </button>
            {mode === "full" && (
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0B2545]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#0B2545] transition hover:bg-[#0B2545] hover:text-white cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download Year-Wise Amortisation (CSV)
              </button>
            )}
          </div>
          <p className="mt-3 text-center text-[11px] text-[#4B5563]">
            *Indicative calculation only. Actual rate &amp; EMI depend on partner lender policy.
          </p>
        </div>
      </div>

      {/* Year-wise Amortisation Table (Full Mode) */}
      {mode === "full" && (
        <div className="mt-8 border-t border-[#E5E7EB] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="text-base font-bold text-[#0B2545]">
              Year-Wise Repayment Schedule (Indicative)
            </h4>
            <button
              type="button"
              onClick={() => setShowSchedule((v) => !v)}
              className="text-xs font-bold text-[#1E5AA8] underline cursor-pointer"
            >
              {showSchedule ? "Hide Schedule" : "Show Schedule"}
            </button>
          </div>
          {showSchedule && (
            <div className="overflow-x-auto rounded-xl border border-[#E5E7EB]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#0B2545] text-white text-xs uppercase">
                  <tr>
                    <th className="px-4 py-3">Year</th>
                    <th className="px-4 py-3">Principal Paid</th>
                    <th className="px-4 py-3">Interest Paid</th>
                    <th className="px-4 py-3">Ending Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] bg-white">
                  {result.schedule.map((row) => (
                    <tr key={row.year} className="hover:bg-[#F7F9FC]">
                      <td className="px-4 py-3 font-bold text-[#0B2545]">Year {row.year}</td>
                      <td className="px-4 py-3 text-[#16A34A] font-semibold">
                        {formatINR(row.principalPaid)}
                      </td>
                      <td className="px-4 py-3 text-[#4B5563]">{formatINR(row.interestPaid)}</td>
                      <td className="px-4 py-3 font-semibold text-[#1A1A2E]">
                        {formatINR(row.endingBalance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

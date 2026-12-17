"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqAccordionItem {
  q: string;
  a: string;
  category?: string;
}

export default function FaqAccordion({ items }: { items: FaqAccordionItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition hover:border-[#F4A300]/70"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
            >
              <span className="text-sm sm:text-base font-bold text-[#0B2545]">
                {item.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#1E5AA8] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#F4A300]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#E5E7EB] bg-[#F7F9FC]/60 px-5 py-4 text-sm leading-relaxed text-[#4B5563]">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

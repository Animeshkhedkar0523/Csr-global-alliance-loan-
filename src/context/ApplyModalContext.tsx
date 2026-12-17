"use client";

import React, { createContext, useContext, useState } from "react";
import { X } from "lucide-react";
import LeadForm from "@/components/LeadForm";

interface ApplyModalContextType {
  openApplyModal: (defaultLoanType?: string) => void;
  closeApplyModal: () => void;
}

const ApplyModalContext = createContext<ApplyModalContextType>({
  openApplyModal: () => {},
  closeApplyModal: () => {},
});

export function ApplyModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultLoan, setDefaultLoan] = useState("Construction Equipment Loan");

  const openApplyModal = (loanType?: string) => {
    if (loanType) setDefaultLoan(loanType);
    setIsOpen(true);
  };

  const closeApplyModal = () => setIsOpen(false);

  return (
    <ApplyModalContext.Provider value={{ openApplyModal, closeApplyModal }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B2545]/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Loan Application"
          onClick={closeApplyModal}
        >
          <div
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeApplyModal}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F9FC] text-[#0B2545] shadow hover:bg-[#E5E7EB] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <LeadForm
              variant="standard"
              defaultLoanType={defaultLoan}
              sourceLabel="global-apply-modal"
              enableOtp
            />
          </div>
        </div>
      )}
    </ApplyModalContext.Provider>
  );
}

export function useApplyModal() {
  return useContext(ApplyModalContext);
}

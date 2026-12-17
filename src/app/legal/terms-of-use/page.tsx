import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the CSR Global Alliance website, calculators, and loan facilitation services.",
};

export default function TermsOfUsePage() {
  return (
    <LegalPageLayout
      title="Terms of Use"
      subtitle="Conditions governing your use of CSR Global Alliance's website, tools, and advisory services."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Role of CSR Global Alliance",
          body: [
            "CSR Global Alliance operates strictly as a loan facilitation and Direct Selling Agent (DSA) advisory firm in Karnataka. We are not a bank, NBFC, or RBI-registered lender.",
          ],
        },
        {
          heading: "2. Indicative Calculators & Estimates",
          body: [
            "EMI calculators, down-payment estimators, and eligibility checkers provide indicative numbers for educational planning only. Actual interest rates, tenure, processing fees, and loan amounts are determined solely by the sanctioning bank or NBFC.",
          ],
        },
        {
          heading: "3. Accuracy of Information",
          body: [
            "Users agree to furnish genuine and accurate KYC, income, and asset documents. Any misrepresentation may lead to immediate rejection by lending institutions.",
          ],
        },
        {
          heading: "4. Governing Law",
          body: [
            "These terms are governed by the laws of India, with jurisdiction in Karnataka courts.",
          ],
        },
      ]}
    />
  );
}

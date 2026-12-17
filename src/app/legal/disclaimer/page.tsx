import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Disclaimer & Fraud Warning",
  description: "Important regulatory disclaimer and zero-upfront-fee fraud warning from CSR Global Alliance.",
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Disclaimer & Fraud Alert"
      subtitle="Important disclosures regarding loan sanctions, interest rates, and our zero upfront fee policy."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Facilitation & Discretion of Lenders",
          body: [
            "CSR Global Alliance is a loan facilitation and advisory agency. Loans are sanctioned and disbursed solely by our partner banks/NBFCs at their discretion, subject to their credit policies. Interest rates and terms are set by the lender.",
          ],
        },
        {
          heading: "2. Zero Upfront Fee Policy",
          body: [
            "We do not charge any upfront, advance, or approval fee from borrowers. Never transfer money to any personal UPI ID or bank account claiming 'file clearance' or 'guaranteed sanction'. Report suspicious calls immediately to +91 70191 69994.",
          ],
        },
        {
          heading: "3. Placeholders & Partner Marks",
          body: [
            "Partner lender trademarks are displayed only with written permission. Any sample testimonials or indicative ranges marked with an asterisk (*) are subject to verification and lender policy.",
          ],
        },
      ]}
    />
  );
}

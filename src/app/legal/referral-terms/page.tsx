import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Referral Terms & Conditions",
  description: "Terms governing the CSR Global Alliance Refer & Earn and Sub-DSA partner program.",
};

export default function ReferralTermsPage() {
  return (
    <LegalPageLayout
      title="Referral Terms & Conditions"
      subtitle="Eligibility, payout triggers, and compliance rules for Refer & Earn and Channel Partners."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Eligible Referrals",
          body: [
            "A referred lead qualifies if the applicant is not already active in CSR Global Alliance's CRM within the preceding 60 days and has provided verbal or written consent to be contacted.",
          ],
        },
        {
          heading: "2. Payout Trigger",
          body: [
            "Referral rewards are released solely after complete loan sanction and official disbursal by the partner bank/NBFC, subject to verified invoice/mortgage completion.",
          ],
        },
        {
          heading: "3. Tax & Compliance",
          body: [
            "Approved payouts are transferred digitally via NEFT/IMPS/UPI to the referrer's verified bank account and are subject to applicable Indian TDS regulations.",
          ],
        },
      ]}
    />
  );
}

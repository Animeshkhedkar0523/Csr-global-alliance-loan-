import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CSR Global Alliance collects, uses, and protects your loan enquiry and KYC data.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How we protect your personal, financial, and KYC information across Kolar & Bengaluru."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Information We Collect",
          body: [
            "When you submit an enquiry, eligibility check, or referral form on CSR Global Alliance, we collect your name, mobile number, city, email (if provided), loan requirement details, and documents voluntarily shared during loan facilitation.",
          ],
        },
        {
          heading: "2. Purpose & Lender Sharing",
          body: [
            "Your data is used strictly to evaluate loan options and coordinate credit applications with empaneled partner banks and NBFCs on your behalf. We do not sell your personal contact details to unrelated telemarketers.",
          ],
        },
        {
          heading: "3. Consent & Communication",
          body: [
            "By checking the consent box on our forms, you authorise CSR Global Alliance to contact you via phone call, SMS, or WhatsApp regarding your loan request, documentation updates, and status tracking.",
          ],
        },
        {
          heading: "4. Data Security & Cookies",
          body: [
            "We use essential cookies and privacy-conscious analytics to measure website performance. For data correction or deletion requests, email loans@csrglobalalliance.in or call +91 70191 69994.",
          ],
        },
      ]}
    />
  );
}

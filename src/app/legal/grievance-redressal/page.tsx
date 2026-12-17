import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Grievance Redressal",
  description: "Grievance officer contact details, escalation matrix, and resolution timelines at CSR Global Alliance.",
};

export default function GrievancePage() {
  return (
    <LegalPageLayout
      title="Grievance Redressal Policy"
      subtitle="Dedicated escalation mechanism for service concerns, documentation feedback, or fraud reporting."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Nodal Grievance Officer",
          body: [
            "Officer: Grievance Officer (To be updated with appointed officer name by management)",
            "Email: grievance@csrglobalalliance.in | Helpline: +91 70191 69994 (Mon–Sat, 9:30 AM – 6:30 PM)",
          ],
        },
        {
          heading: "2. Resolution Timeline",
          body: [
            "Every complaint is acknowledged within 24 working hours with a reference ticket. Our branch leadership aims to investigate and resolve all service grievances within 7 working days.",
          ],
        },
        {
          heading: "3. Reporting Misconduct or Fee Demands",
          body: [
            "If anyone using the name CSR Global Alliance asks for cash or advance fees for loan sanction, please call +91 70191 69994 immediately or visit our Kolar Head Office / Bengaluru Branch.",
          ],
        },
      ]}
    />
  );
}

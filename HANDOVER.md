# CSR Global Alliance — Website Handover & CMS Guide

Welcome to your **CSR Global Alliance** web platform! This guide explains how to update content, connect lead notifications (Google Sheets, Email, GA4, Meta Pixel), and deploy to production.

---

## 1. Architecture Summary

- **Framework:** Next.js 15 (App Router, TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons)
- **Pages Included (10 Main Pages + 5 Legal Pages + Blog Detail + CMS Studio):**
  1. `/` — Homepage (5-slide Ken-Burns Auto-Hero, Glass Enquiry Form, Stats, Partner Categories, 8 Loan Cards, 12 Equipment Scroller, Why Us, How It Works, Mini EMI Calculator, Testimonials, Kolar & Bengaluru Map, Refer Teaser, Knowledge Center)
  2. `/about` — About Us, Story, Mission/Vision/Values, Founder Message, Team, Timeline, Lending Partners, Registrations
  3. `/construction-equipment-loans` — Flagship product page (12 Equipment categories, 4 Loan Types, Features, Eligibility, Docs, Full EMI Calculator, Interest Table, FAQs, Sticky Sidebar Form)
  4. `/loans` — All Loan Products with category filter tabs & alternating blocks
  5. `/emi-calculator` — Full EMI Calculator with CSV download, 5-step Eligibility Checker, Equipment Down-Payment Calculator, Approval Tips
  6. `/how-it-works` — 6-Step Process, Applicant-type Document Checklists (downloadable), Turnaround Table, Promise, Video Slot
  7. `/refer-and-earn` — Referral Workflow, Who Can Refer, Reward Schedule, Referral Form, Sub-DSA & Dealer Tie-Up
  8. `/faqs` — Searchable 30-item FAQ Hub with Category Tabs & FAQPage SEO Schema
  9. `/knowledge-center` + `/knowledge-center/[slug]` — 9 Starter Guides with Article Reader Template
  10. `/contact` — Contact Cards, Kolar & Bengaluru Branch Cards with Embedded Google Maps, Detailed Form, Grievance Officer, Areas Served
  11. `/legal/*` — Privacy Policy, Terms of Use, Disclaimer, Grievance Redressal, Referral T&Cs
  12. `/cms` — Visual JSON Content Studio

---

## 2. How to Update Content (No Coding Required Locally)

All editable site content lives inside `src/data/cms/`:

| File | What It Controls |
|---|---|
| `src/data/cms/settings.json` | Phone, email, working hours, Kolar & Bengaluru addresses, map links, trust counters, partner categories, GST/Udyam numbers, grievance officer |
| `src/data/cms/loans.json` | Loan product cards, rates, features, and target audiences |
| `src/data/cms/equipment.json` | 12 construction equipment tiles & descriptions |
| `src/data/cms/testimonials.json` | Customer stories (replace `[Sample Placeholder]` entries once client approvals & photos are ready) |
| `src/data/cms/team.json` | Founder & advisor names, roles, branches, portraits, and quotes |
| `src/data/cms/blog.json` | Knowledge Center articles, categories, read times, and full article paragraphs |
| `src/data/cms/faqs.json` | All 30+ FAQs across 6 categories |
| `src/data/cms/referrals.json` | Referral reward slabs and Terms & Conditions |

**Using Content Studio (`/cms`):**
1. Run `npm run dev` locally and visit `http://localhost:3000/cms`.
2. Select any collection on the left, edit the JSON, and click **Save Changes** (or **Export JSON** to download).

---

## 3. Replacing Placeholder Photos, Logos & Stats

1. **Images (`public/images/`):** Replace any `.webp` file (e.g. `founder-portrait.webp`, `office-kolar.webp`, `office-bengaluru.webp`) with your own compressed `.webp` photo keeping the same filename, and update `IMAGE_CREDITS.md`.
2. **Partner Bank/NBFC Logos:** Currently displayed as clean compliance-safe category cards in `settings.json` (`partnerCategories`). Once you have written permission from specific banks/NBFCs, place their monochrome/color logos in `public/images/partners/` and render them inside `HomeClientSections.tsx`.
3. **Stats & Registrations:** Update `stats` and `registrations` (GSTIN, Udyam) in `src/data/cms/settings.json`.

---

## 4. Connecting Lead Webhooks, Analytics & OTP (`.env.local`)

Create a `.env.local` file in the project root with any of the following optional integrations:

```env
# Forward form leads automatically to Google Sheets (Apps Script Web App URL) or Zapier/Make
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec

# Forward form leads to an email relay webhook (e.g., Formspree, Resend endpoint)
EMAIL_NOTIFICATION_WEBHOOK_URL=https://your-email-relay-endpoint

# Google Analytics 4 & Meta Pixel
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=123456789012345
```

For live SMS OTP verification (replacing the built-in demo OTP preview in `src/components/LeadForm.tsx`), connect MSG91 or Twilio via a dedicated `/api/otp` route.

---

## 5. Running & Deploying

```bash
npm install
npm run dev      # Start local development server at http://localhost:3000
npm run build    # Build optimized production bundle
npm run start    # Start production server
```

Recommended hosting: **Vercel** (zero-config Next.js deployment with automatic HTTPS, image optimization, and edge caching).

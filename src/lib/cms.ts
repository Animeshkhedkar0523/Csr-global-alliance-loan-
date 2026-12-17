import settingsData from "@/data/cms/settings.json";
import loansData from "@/data/cms/loans.json";
import equipmentData from "@/data/cms/equipment.json";
import testimonialsData from "@/data/cms/testimonials.json";
import teamData from "@/data/cms/team.json";
import blogData from "@/data/cms/blog.json";
import faqsData from "@/data/cms/faqs.json";
import referralsData from "@/data/cms/referrals.json";

export type SiteSettings = typeof settingsData;
export type LoanProduct = (typeof loansData)[number];
export type EquipmentItem = (typeof equipmentData)[number];
export type Testimonial = (typeof testimonialsData)[number];
export type TeamMember = (typeof teamData)[number];
export type BlogArticle = (typeof blogData)[number];
export type FaqItem = (typeof faqsData)[number];
export type ReferralData = typeof referralsData;

export const cmsData = {
  settings: settingsData,
  loans: loansData,
  equipment: equipmentData,
  testimonials: testimonialsData,
  team: teamData,
  blog: blogData,
  faqs: faqsData,
  referrals: referralsData,
};

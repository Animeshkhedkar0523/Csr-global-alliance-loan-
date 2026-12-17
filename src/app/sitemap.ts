import type { MetadataRoute } from "next";
import { cmsData } from "@/lib/cms";
import { getSiteUrl } from "@/lib/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const staticRoutes = [
    "",
    "/about",
    "/construction-equipment-loans",
    "/loans",
    "/emi-calculator",
    "/how-it-works",
    "/refer-and-earn",
    "/faqs",
    "/knowledge-center",
    "/contact",
    "/legal/privacy-policy",
    "/legal/terms-of-use",
    "/legal/disclaimer",
    "/legal/grievance-redressal",
    "/legal/referral-terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/construction-equipment-loans" ? 0.95 : 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = cmsData.blog.map((post) => ({
    url: `${baseUrl}/knowledge-center/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}

import type { MetadataRoute } from "next";
import {
  getCaseStudies,
  getInsights,
  getPackagedSolutions,
  getServices,
} from "@/lib/cms";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.inkitsolutions.com.au";
  const staticRoutes = [
    "",
    "/services",
    "/solutions",
    "/case-study",
    "/about-us",
    "/gcc",
    "/insights",
    "/blogs",
    "/gallery",
    "/careers",
    "/enquiry",
    "/contact-us",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const serviceRoutes = getServices().map((s) => ({
    url: `${base}/services/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const solutionRoutes = getPackagedSolutions().map((p) => ({
    url: `${base}/solutions/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const caseStudyRoutes = getCaseStudies().map((cs) => ({
    url: `${base}/case-study/${cs.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = getInsights().blogs.map((b) => ({
    url: `${base}/insights/${b.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...solutionRoutes,
    ...caseStudyRoutes,
    ...blogRoutes,
  ];
}

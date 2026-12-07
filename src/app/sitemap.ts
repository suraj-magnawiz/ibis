import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ibis-usa.com";
  const staticRoutes = [
    "",
    "/equipments",
    "/custom-filter-media",
    "/air-filtration-system-spare-parts",
    "/filter-media-and-filter-elements",
    "/media",
    "/about-us",
    "/staff",
    "/contact-us",
    "/blog",
    "/privacy-policy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : route === "/equipments" ? 0.9 : 0.7,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

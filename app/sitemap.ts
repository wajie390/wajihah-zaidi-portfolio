import type { MetadataRoute } from "next";
import { getAllProjectSlugs } from "@/data/projects";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    ...getAllProjectSlugs().map((slug) => ({
      url: `${siteUrl}/projects/${slug}`,
      priority: 0.7,
    })),
  ];
}

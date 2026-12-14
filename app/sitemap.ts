import { MetadataRoute } from "next";
import { SITE_CONTENT_UPDATED, SITE_URL, blogPosts, kannadaPages, servicePages } from "@/lib/site";
import { areas } from "@/lib/areas";

export default function sitemap(): MetadataRoute.Sitemap {
  // A fixed date, not the build time: if every URL claims to change on every deploy,
  // Google stops trusting lastmod. Bump this when page content actually changes.
  const now = new Date(SITE_CONTENT_UPDATED);

  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    ...servicePages.map((s) => ({
      url: `${SITE_URL}/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/areas-we-serve`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/our-work`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...Object.values(kannadaPages).map((path) => ({
      url: `${SITE_URL}/${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...areas.map((a) => ({
      url: `${SITE_URL}/glass-film/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...blogPosts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}

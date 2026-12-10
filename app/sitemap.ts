import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://palvia.xyz", changeFrequency: "daily" },
    { url: "https://palvia.xyz/blog", changeFrequency: "daily" },
    ...posts.map((p) => ({
      url: `https://palvia.xyz/blog/${p.slug}`,
      lastModified: p.date,
      changeFrequency: "monthly" as const,
    })),
  ];
}

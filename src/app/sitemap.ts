import type { MetadataRoute } from "next";
import { getPublicPosts, getTotalPages } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublicPosts().filter((p) => !p.draft);
  const pages = Array.from({ length: Math.max(0, getTotalPages() - 1) }, (_, i) => `${SITE_URL}/blog/page/${i + 2}`);
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/blog` },
    ...pages.map((url) => ({ url })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated ?? p.date })),
  ];
}

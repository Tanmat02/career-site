import type { Metadata } from "next";
import { getPage } from "@/lib/posts";
import ArchiveView from "@/components/blog/archive-view";

import { BLOG_DESCRIPTION, BLOG_IMAGE, BLOG_TITLE, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  path: "/blog",
  image: BLOG_IMAGE,
});

export default function BlogIndex() {
  return <ArchiveView data={getPage(1)!} />;
}

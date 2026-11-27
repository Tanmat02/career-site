import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getPage, getTotalPages } from "@/lib/posts";
import ArchiveView from "@/components/blog/archive-view";
import { BLOG_DESCRIPTION, BLOG_IMAGE, BLOG_TITLE, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  const total = getTotalPages();
  return Array.from({ length: total }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata(props: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  const { page } = await props.params;
  return pageMetadata({
    title: `${BLOG_TITLE} ${page}페이지`,
    description: `${BLOG_DESCRIPTION} 글 목록 ${page}페이지입니다.`,
    path: `/blog/page/${page}`,
    image: BLOG_IMAGE,
  });
}

export default async function BlogPage(props: PageProps<"/blog/page/[page]">) {
  const { page } = await props.params;
  const n = Number(page);
  if (n === 1) permanentRedirect("/blog");
  const data = getPage(n);
  if (!data) notFound();
  return <ArchiveView data={data} />;
}

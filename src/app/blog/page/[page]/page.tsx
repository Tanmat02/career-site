import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getPage, getTotalPages } from "@/lib/posts";
import ArchiveView from "@/components/blog/archive-view";

export const dynamicParams = false;

export function generateStaticParams() {
  const total = getTotalPages();
  return Array.from({ length: total }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata(props: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  const { page } = await props.params;
  return { title: `블로그 ${page}페이지`, alternates: { canonical: `/blog/page/${page}` } };
}

export default async function BlogPage(props: PageProps<"/blog/page/[page]">) {
  const { page } = await props.params;
  const n = Number(page);
  if (n === 1) permanentRedirect("/blog");
  const data = getPage(n);
  if (!data) notFound();
  return <ArchiveView data={data} />;
}

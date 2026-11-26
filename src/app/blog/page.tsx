import type { Metadata } from "next";
import { getPage } from "@/lib/posts";
import ArchiveView from "@/components/blog/archive-view";

export const metadata: Metadata = {
  title: "블로그",
  description: "프로젝트를 하며 판단하고 측정하고 배운 것을 기록합니다.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return <ArchiveView data={getPage(1)!} />;
}

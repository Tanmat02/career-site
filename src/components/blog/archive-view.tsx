import Link from "next/link";
import type { PostPage } from "@/lib/post-types";
import ArticleList from "./article-list";
import ArchiveFeed from "./archive-feed";
import { MAX_AUTO_LOADS } from "@/lib/site";

export default function ArchiveView({ data }: { data: PostPage }) {
  const { page, totalPages, posts } = data;
  return (
    <div className="mx-auto max-w-3xl px-5 pt-16">
      <p className="lab">Blog</p>
      <div className="mt-3 border-t-2 border-ink" />
      <h1 className="mt-6 text-[34px] font-extrabold tracking-[-0.03em]">블로그{page > 1 && <span className="ml-3 text-[18px] font-semibold text-muted">{page}페이지</span>}</h1>
      <p className="mt-2 text-[16px] text-muted">프로젝트를 하며 판단하고 측정하고 배운 것을 기록합니다.</p>
      <div className="mt-10">
        {posts.length === 0 ? (
          <p className="border-t-2 border-ink py-12 text-muted">아직 공개한 글이 없습니다.</p>
        ) : (
          <>
            <ArticleList posts={posts} />
            <ArchiveFeed startPage={page} totalPages={totalPages} maxAutoLoads={MAX_AUTO_LOADS} />
          </>
        )}
      </div>
      {totalPages > 1 && (
        <nav aria-label="블로그 페이지" className="mt-6 flex justify-between text-[15px] font-bold">
          {page > 1 ? <Link href={page === 2 ? "/blog" : `/blog/page/${page - 1}`} className="text-accent underline underline-offset-4">← 이전 페이지</Link> : <span />}
          {page < totalPages ? <Link href={`/blog/page/${page + 1}`} className="text-accent underline underline-offset-4">다음 페이지 →</Link> : <span />}
        </nav>
      )}
    </div>
  );
}

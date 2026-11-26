import Link from "next/link";
import type { PostSummary } from "@/lib/post-types";

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${y}.${m}.${d}`;
}

export function ArticleCard({ post }: { post: PostSummary }) {
  return (
    <li className="border-b border-line">
      <Link href={`/blog/${post.slug}`} className="group block py-7">
        <p className="lab">{post.category ?? "글"}{post.draft && <span className="ml-2 text-accent">· 초안</span>}</p>
        <h2 className="mt-2 text-[22px] font-extrabold leading-snug tracking-[-0.02em] group-hover:text-accent md:text-[24px]">{post.title}</h2>
        <p className="mt-2 text-[16px] leading-[1.7] text-muted">{post.description}</p>
        <time dateTime={post.date} className="mt-3 block text-[13px] text-muted tabular-nums">{formatDate(post.date)}</time>
      </Link>
    </li>
  );
}

export default function ArticleList({ posts }: { posts: PostSummary[] }) {
  return <ul className="border-t-2 border-ink">{posts.map((p) => <ArticleCard key={p.slug} post={p} />)}</ul>;
}

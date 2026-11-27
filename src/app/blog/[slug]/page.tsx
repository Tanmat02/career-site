import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPublicPosts, formatDate } from "@/lib/posts";
import ArticleBody from "@/components/blog/article-body";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BLOG_IMAGE, blogShareImage, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublicPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  const title = post.ogTitle ?? post.title;
  const meta = pageMetadata({
    title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.ogImage ? blogShareImage(post.ogImage, `${SITE_NAME}의 프로젝트 기록 · ${title}`) : BLOG_IMAGE,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated,
      tags: post.tags,
    },
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    ...(post.updated ? { dateModified: post.updated } : {}),
    author: { "@type": "Person", name: post.author, ...(post.author === SITE_NAME ? { url: `${SITE_URL}/` } : {}) },
    inLanguage: "ko",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(post.representativeImage ? { image: [new URL(post.representativeImage, SITE_URL).href] } : {}),
  };
  return (
    <article className="mx-auto max-w-[720px] px-5 pt-14">
      <Link href="/blog" className="text-[14px] font-bold text-accent">← 블로그</Link>
      <header className="mt-8 border-b-2 border-ink pb-8">
        <p className="lab">{post.category ?? "글"}{post.draft && <span className="ml-2 text-accent">· 초안 (로컬 미리보기)</span>}</p>
        <h1 className="mt-3 text-[32px] font-extrabold leading-[1.3] tracking-[-0.03em] md:text-[40px]">{post.title}</h1>
        <p className="mt-4 text-[17px] leading-[1.7] text-muted">{post.description}</p>
        <p className="mt-5 text-[14px] text-muted">
          {post.author} · <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && <> · 수정 <time dateTime={post.updated}>{formatDate(post.updated)}</time></>}
        </p>
      </header>
      <div className="mt-10"><ArticleBody markdown={post.body} /></div>
      {post.tags.length > 0 && (
        <ul className="mt-12 flex flex-wrap gap-2 border-t border-line pt-6">
          {post.tags.map((t) => <li key={t} className="border border-line px-2.5 py-1 text-[13px] text-muted">#{t}</li>)}
        </ul>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </article>
  );
}

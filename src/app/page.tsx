import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PROFILE } from "@/lib/profile";
import { getPublicPosts, formatDate } from "@/lib/posts";
import SectionNav from "@/components/section-nav";
import { HOME_DESCRIPTION, HOME_IMAGE, HOME_TITLE, pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/", image: HOME_IMAGE }),
  title: { absolute: HOME_TITLE },
};

const website = { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` };

function SecTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-6 text-[13px] font-bold tracking-[.14em] text-[#8a929a] lg:sr-only">{children}</h2>;
}

export default function Home() {
  const p = PROFILE;
  const posts = getPublicPosts().slice(0, 5);
  return (
    <div className="mx-auto max-w-6xl px-6 lg:grid lg:grid-cols-[400px_1fr] lg:gap-20 lg:px-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} />
      {/* 왼쪽 고정 소개 */}
      <header className="pt-16 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-20">
        <div>
          <h1 className="text-[40px] font-extrabold tracking-[-0.04em] lg:text-[46px]">
            <Link href="/">{p.name}</Link>
          </h1>
          <p className="mt-2 text-[18px] font-semibold">{p.role}</p>
          <p className="mt-4 max-w-[340px] text-[16px] leading-[1.75] text-muted">{p.intro}</p>
          <SectionNav />
        </div>
        <ul className="mt-8 flex gap-5 text-[14px] text-muted lg:mt-0" aria-label="외부 링크">
          {p.links.map((l) => (
            <li key={l.href}><a href={l.href} className="underline-offset-4 hover:text-accent hover:underline">{l.label}</a></li>
          ))}
          <li className="lg:hidden"><Link href="/blog" className="font-semibold text-accent">블로그 →</Link></li>
        </ul>
      </header>

      {/* 오른쪽 스크롤 영역 */}
      <div className="pb-8 pt-16 lg:py-20">
        <section id="about" className="scroll-mt-16" aria-label="소개">
          <SecTitle>ABOUT</SecTitle>
          <p className="text-[16.5px] leading-[1.85] text-[#3b434b]">
            {p.school}에서 공부하고 있습니다. 학과 자작자동차 팀에서 <b className="text-ink">전장팀장</b>을 맡아 전기차를 만들고 있습니다.
          </p>
          <p className="mt-4 text-[16.5px] leading-[1.85] text-[#3b434b]">
            피지컬 AI 교육과정(ND1·ND3)에서 GPS 경로 추종과 장애물 회피 시뮬레이션을 다뤘습니다. 다음 목표는 자작차 GPS 경로 추종입니다.
          </p>
        </section>

        <section id="projects" className="mt-24 scroll-mt-16" aria-label="프로젝트">
          <SecTitle>PROJECTS</SecTitle>
          <ul className="space-y-2">
            {p.projects.map((pr) => {
              const hasPost = pr.post && posts.some((x) => x.slug === pr.post);
              return (
                <li key={pr.slug} className="-mx-5 grid gap-5 rounded-xl p-5 transition hover:bg-white hover:shadow-[0_1px_0_#e3e1dc] sm:grid-cols-[200px_1fr]">
                  <div className="relative h-[140px] overflow-hidden rounded-md border border-line bg-white sm:h-[126px]">
                    <Image src={pr.image} alt={pr.imageAlt} fill sizes="(min-width:640px) 200px, 100vw" className="object-contain p-1.5" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-bold tracking-[.06em] text-[#8a929a]">{pr.group} · {pr.period}</p>
                    <h3 className="mt-1.5 text-[19px] font-extrabold tracking-[-0.01em]">{pr.title}</h3>
                    <p className="mt-0.5 text-[13.5px] text-[#8a929a]">{pr.role}</p>
                    <p className="mt-2 text-[15px] leading-[1.7] text-muted">{pr.summary}</p>
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label="주요 수치">
                      {pr.metrics.map((m) => (
                        <li key={m.label} className="rounded-full bg-accent-soft px-3 py-1 text-[13px] font-bold text-accent">
                          <span className="tabular-nums">{m.value}</span> <span className="font-semibold">{m.label}</span>
                        </li>
                      ))}
                    </ul>
                    {hasPost && <Link href={`/blog/${pr.post}`} className="mt-3 inline-block text-[14px] font-bold text-accent underline-offset-4 hover:underline">관련 글 읽기 →</Link>}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="education" className="mt-24 scroll-mt-16" aria-label="학력과 실습">
          <SecTitle>EDUCATION</SecTitle>
          <div className="grid gap-8 sm:grid-cols-2">
            {p.education.map((e) => (
              <div key={e.title}>
                <h3 className="text-[17px] font-extrabold">{e.title}</h3>
                <ul className="mt-3 space-y-1.5 text-[15px] text-muted">{e.lines.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-xl border-l-4 border-accent bg-white px-6 py-5">
            <p className="text-[17px] font-extrabold">{p.next.title}</p>
            <p className="mt-2 text-[15px] leading-[1.75] text-muted">{p.next.text}</p>
          </div>
        </section>

        <section id="blog" className="mt-24 scroll-mt-16" aria-label="블로그">
          <SecTitle>BLOG</SecTitle>
          {posts.length === 0 ? (
            <p className="text-muted">아직 공개한 글이 없습니다.</p>
          ) : (
            <ul>
              {posts.map((post) => (
                <li key={post.slug} className="border-t border-line">
                  <Link href={`/blog/${post.slug}`} className="group grid gap-1 py-4 sm:grid-cols-[110px_1fr] sm:gap-4">
                    <time dateTime={post.date} className="pt-0.5 text-[13px] text-[#8a929a] tabular-nums">{formatDate(post.date)}</time>
                    <span>
                      <b className="text-[17px] group-hover:text-accent">{post.title}</b>
                      {post.draft && <span className="ml-2 text-[12px] font-bold text-accent">초안</span>}
                      <span className="mt-1 block text-[14.5px] text-muted">{post.description}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link href="/blog" className="mt-6 inline-block text-[15px] font-bold text-accent underline-offset-4 hover:underline">전체 글 보기 →</Link>
        </section>
      </div>
    </div>
  );
}

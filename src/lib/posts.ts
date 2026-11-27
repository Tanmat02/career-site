import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { PAGE_SIZE, SHOW_DRAFTS, SITE_TIMEZONE } from "./site";
import type { PostPage, PostSummary } from "./post-types";

// 글은 모두 빌드 때 정적으로 만들어지므로 파일 추적에서 제외한다(turbopackIgnore).
// 검증용: BLOG_CONTENT_DIR로 임시 글 폴더를 지정할 수 있다(운영 빌드에서는 쓰지 않음).
const BLOG_DIR = process.env.BLOG_CONTENT_DIR || path.join(process.cwd(), "content", "blog");
const RESERVED = new Set(["page"]);

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "YYYY-MM-DD 형식이어야 합니다")
  .refine((s) => {
    const [y, m, d] = s.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }, "존재하지 않는 날짜입니다");

const localPath = z.string().regex(/^\/images\/blog\/[a-z0-9-]+\/[A-Za-z0-9._-]+$/, "public/images/blog/<slug>/ 아래 경로여야 합니다");

const Front = z
  .object({
    title: z.string().trim().min(1),
    date: isoDate,
    updated: isoDate.optional(),
    description: z.string().trim().min(1),
    author: z.string().trim().min(1),
    category: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean(),
    thumbnail: localPath.optional(),
    ogTitle: z.string().trim().min(1).optional(),
    ogImage: z.string().regex(/^\/images\/og\/[a-z0-9-]+\.jpg$/).optional(),
  })
  .refine((f) => !f.updated || f.updated >= f.date, { message: "updated는 date 이후여야 합니다" });

export type Post = PostSummary & { author: string; body: string; ogTitle?: string; ogImage?: string; representativeImage?: string };

function todayInSeoul(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: SITE_TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

let cache: Post[] | null = null;

function loadAll(): Post[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  if (!fs.existsSync(/*turbopackIgnore: true*/ BLOG_DIR)) return [];
  const files = fs.readdirSync(/*turbopackIgnore: true*/ BLOG_DIR).filter((f) => f.endsWith(".md"));
  const seen = new Set<string>();
  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || RESERVED.has(slug)) throw new Error(`[blog] 잘못된 파일 이름(slug): ${file}`);
    if (seen.has(slug)) throw new Error(`[blog] 중복 slug: ${slug}`);
    seen.add(slug);
    const raw = fs.readFileSync(path.join(/*turbopackIgnore: true*/ BLOG_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const parsed = Front.safeParse(data);
    if (!parsed.success) throw new Error(`[blog] ${file} frontmatter 오류: ${parsed.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    if (!content.trim()) throw new Error(`[blog] ${file} 본문이 비어 있습니다`);
    let representativeImage: string | undefined;
    for (const m of content.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) {
      const src = m[1];
      if (!src.startsWith(`/images/blog/${slug}/`)) throw new Error(`[blog] ${file} 이미지 경로는 /images/blog/${slug}/ 아래여야 합니다: ${src}`);
      if (!fs.existsSync(/*turbopackIgnore: true*/ path.join(process.cwd(), "public", src))) throw new Error(`[blog] ${file} 이미지 파일이 없습니다: ${src}`);
      representativeImage ??= src;
    }
    const f = parsed.data;
    if (f.ogImage && !fs.existsSync(/*turbopackIgnore: true*/ path.join(process.cwd(), "public", f.ogImage))) {
      throw new Error(`[blog] ${file} 공유 이미지 파일이 없습니다: ${f.ogImage}`);
    }
    return { slug, ...f, representativeImage: f.thumbnail ?? representativeImage, body: content };
  });
  cache = posts;
  return posts;
}

function isVisible(p: Post): boolean {
  if (p.draft) return SHOW_DRAFTS;
  return p.date <= todayInSeoul();
}

export function getPublicPosts(): Post[] {
  return loadAll()
    .filter(isVisible)
    .sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
}

export function getPost(slug: string): Post | undefined {
  return getPublicPosts().find((p) => p.slug === slug);
}

export function toSummary(p: Post): PostSummary {
  return { slug: p.slug, title: p.title, date: p.date, updated: p.updated, description: p.description, category: p.category, tags: p.tags, thumbnail: p.thumbnail, draft: p.draft };
}

export function getTotalPages(): number {
  return Math.max(1, Math.ceil(getPublicPosts().length / PAGE_SIZE));
}

export function getPage(page: number): PostPage | null {
  const total = getTotalPages();
  if (!Number.isInteger(page) || page < 1 || page > total) return null;
  const posts = getPublicPosts().slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(toSummary);
  return { page, totalPages: total, posts };
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${y}.${m}.${d}`;
}

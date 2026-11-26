import { getPage, getTotalPages } from "@/lib/posts";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  const total = getTotalPages();
  return Array.from({ length: total }, (_, i) => ({ page: String(i + 1) }));
}

// 공개 목록 메타데이터만 돌려준다(본문·초안 제외 필터는 posts.ts에서 동일하게 적용).
export async function GET(_req: Request, ctx: RouteContext<"/api/blog-pages/[page]">) {
  const { page } = await ctx.params;
  const data = getPage(Number(page));
  if (!data) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(data);
}

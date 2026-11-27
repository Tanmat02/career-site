// 사이트 공통 설정. 주소 우선순위: NEXT_PUBLIC_SITE_URL → Vercel 운영 주소(자동) → 로컬.
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || (vercelProd ? `https://${vercelProd}` : "http://localhost:3000")).replace(/\/$/, "");
export const SITE_NAME = "한정민";
export const SITE_TIMEZONE = "Asia/Seoul";
export const PAGE_SIZE = Number(process.env.BLOG_PAGE_SIZE ?? 9) || 9;
export const MAX_AUTO_LOADS = 3;
// 로컬 개발에서만 초안을 미리 볼 때: SHOW_DRAFTS=1 npm run dev
export const SHOW_DRAFTS = process.env.NODE_ENV !== "production" && process.env.SHOW_DRAFTS === "1";

import { SITE_NAME, SITE_URL } from "./site";

export const HOME_TITLE = `${SITE_NAME} | 자작 전기차 전장과 피지컬 AI`;
export const HOME_DESCRIPTION = "한정민의 자작 전기차 전장 설계, 속도 연동 가상주행음(AVAS), 피지컬 AI 무인선 시뮬레이션 프로젝트 기록입니다.";
export const HOME_IMAGE = {
  url: "/opengraph-image.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "한정민의 자작 전기차 전장 부품 3D 배치도",
};
export const BLOG_TITLE = "자작 전기차와 피지컬 AI 프로젝트 블로그";
export const BLOG_DESCRIPTION = "자작 전기차 전장 설계, 가상주행음 장치의 속도 신호 측정, AI 답변을 실제 측정과 교차 검토로 확인한 이야기를 기록합니다.";
export const BLOG_IMAGE = blogShareImage("/images/og/blog.jpg", "자작 전기차 3D 배치도와 가상주행음 장치 오실로스코프 파형");

export function blogShareImage(url: string, alt: string) {
  return { url, alt, width: 1200, height: 630, type: "image/jpeg" };
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  socialTitle = title,
}: {
  title: string;
  description: string;
  path: string;
  image: typeof HOME_IMAGE;
  socialTitle?: string;
}) {
  const url = new URL(path, SITE_URL).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      locale: "ko_KR",
      siteName: SITE_NAME,
      url,
      title: socialTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

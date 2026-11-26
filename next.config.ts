import type { NextConfig } from "next";

// 글이 0개(전부 초안)일 때도 빌드되도록 Cache Components는 쓰지 않는다.
// 블로그는 빌드 시 Markdown을 읽어 정적 페이지로 만든다.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

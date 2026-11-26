import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";

// http(s), 메일, 사이트 내부 경로만 허용한다. raw HTML은 렌더링하지 않는다.
function safeUrl(url: string) {
  if (url.startsWith("/") || url.startsWith("#") || /^https?:\/\//i.test(url) || /^mailto:/i.test(url)) return defaultUrlTransform(url);
  return "";
}

export default function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <div className="prose-ko">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={safeUrl}
        components={{
          // eslint-disable-next-line @next/next/no-img-element
          img: ({ src, alt }) => <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" decoding="async" />,
          a: ({ href, children }) => {
            const external = typeof href === "string" && /^https?:\/\//.test(href);
            return <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

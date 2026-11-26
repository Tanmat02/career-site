"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const ITEMS = [
  { id: "about", label: "ABOUT" },
  { id: "projects", label: "PROJECTS" },
  { id: "education", label: "EDUCATION" },
  { id: "blog", label: "BLOG" },
];

// 왼쪽 고정 메뉴: 지금 보고 있는 섹션을 표시한다.
export default function SectionNav() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    ITEMS.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="섹션" className="mt-14 hidden lg:block">
      <ul className="space-y-4">
        {ITEMS.map((i) => {
          const on = active === i.id;
          return (
            <li key={i.id}>
              <a href={`#${i.id}`} aria-current={on ? "true" : undefined} className={`group flex items-center gap-4 text-[12.5px] font-bold tracking-[.14em] ${on ? "text-ink" : "text-[#8a929a] hover:text-ink"}`}>
                <span className={`h-px transition-all ${on ? "w-16 bg-ink" : "w-8 bg-[#8a929a] group-hover:w-16 group-hover:bg-ink"}`} />
                {i.label}
              </a>
            </li>
          );
        })}
        <li className="pt-2">
          <Link href="/blog" className="group flex items-center gap-4 text-[12.5px] font-bold tracking-[.14em] text-[#8a929a] hover:text-accent">
            <span className="h-px w-8 bg-[#8a929a] group-hover:bg-accent" />전체 글 보기 →
          </Link>
        </li>
      </ul>
    </nav>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "홈" },
  { href: "/#projects", label: "프로젝트" },
  { href: "/#about", label: "소개" },
  { href: "/blog", label: "블로그" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname === "/") return null;
  const isCurrent = (href: string) => (href === "/blog" ? pathname.startsWith("/blog") : href === "/" ? pathname === "/" : false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[#f7f6f3]/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="text-[17px] font-extrabold tracking-tight">한정민</Link>
        <nav aria-label="주 메뉴" className="hidden md:block">
          <ul className="flex gap-7 text-[15px] font-semibold">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined} className={isCurrent(n.href) ? "text-accent" : "text-ink hover:text-accent"}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" className="md:hidden border border-ink px-3 py-1 text-sm font-semibold" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
          {open ? "닫기" : "메뉴"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="모바일 메뉴" className="md:hidden border-t border-line bg-[#f7f6f3]">
          <ul className="mx-auto max-w-6xl px-5 py-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined} onClick={() => setOpen(false)} className="block py-3 text-[16px] font-semibold border-b border-line last:border-0">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

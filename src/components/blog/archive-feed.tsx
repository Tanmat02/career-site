"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PostPage, PostSummary } from "@/lib/post-types";
import { ArticleCard } from "./article-list";

type Props = { startPage: number; totalPages: number; maxAutoLoads: number };
type Saved = { page: number; items: PostSummary[]; autoLoads: number; y: number };

// 뒤로가기(popstate)로 돌아온 경우에만 불러온 글과 스크롤 위치를 되살린다.
let cameBack = false;
if (typeof window !== "undefined") window.addEventListener("popstate", () => { cameBack = true; });
const keyOf = (start: number) => `blog-feed:${start}`;
function readSaved(start: number): Saved | null {
  try { const raw = sessionStorage.getItem(keyOf(start)); return raw ? (JSON.parse(raw) as Saved) : null; } catch { return null; }
}
function writeSaved(start: number, patch: Partial<Saved>) {
  try { const cur = readSaved(start) ?? { page: start, items: [], autoLoads: 0, y: 0 }; sessionStorage.setItem(keyOf(start), JSON.stringify({ ...cur, ...patch })); } catch { /* 저장 불가 환경은 무시 */ }
}

// 다음 페이지 묶음만 받아 이어 붙인다. 서버 HTML의 페이지 링크는 항상 그대로 둔다.
export default function ArchiveFeed({ startPage, totalPages, maxAutoLoads }: Props) {
  const [restored] = useState<Saved | null>(() => {
    if (!cameBack) return null;
    cameBack = false;
    const saved = readSaved(startPage);
    return saved && saved.page <= totalPages ? saved : null;
  });
  const [items, setItems] = useState<PostSummary[]>(restored?.items ?? []);
  const [page, setPage] = useState(restored?.page ?? startPage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [autoLoads, setAutoLoads] = useState(restored?.autoLoads ?? 0);
  const [status, setStatus] = useState("");
  const sentinel = useRef<HTMLDivElement>(null);
  const inflight = useRef<number | null>(null);
  const hasNext = page < totalPages;

  // 새로 들어온 경우 이전 기록을 지우고, 돌아온 경우 스크롤을 되돌린다.
  useEffect(() => {
    if (restored) requestAnimationFrame(() => window.scrollTo(0, restored.y));
    else writeSaved(startPage, { page: startPage, items: [], autoLoads: 0, y: 0 });
    // 페이지가 바뀌면 문서 높이가 줄며 스크롤 값이 바뀌므로, 링크를 누르는 순간의 위치를 저장한다.
    const save = () => writeSaved(startPage, { y: Math.round(window.scrollY) });
    const onClick = (e: MouseEvent) => { if ((e.target as Element | null)?.closest?.("a[href]")) save(); };
    document.addEventListener("click", onClick, true);
    window.addEventListener("pagehide", save);
    return () => { document.removeEventListener("click", onClick, true); window.removeEventListener("pagehide", save); };
  }, [restored, startPage]);

  useEffect(() => { writeSaved(startPage, { page, items, autoLoads }); }, [startPage, page, items, autoLoads]);

  const loadNext = useCallback(async (auto: boolean) => {
    const next = page + 1;
    if (next > totalPages || inflight.current === next) return;
    inflight.current = next;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`/api/blog-pages/${next}`);
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as PostPage;
      setItems((prev) => {
        const seen = new Set(prev.map((p) => p.slug));
        return [...prev, ...data.posts.filter((p) => !seen.has(p.slug))];
      });
      setPage(next);
      if (auto) setAutoLoads((n) => n + 1);
      setStatus(`${data.posts.length}개의 글을 더 불러왔습니다.${next >= totalPages ? " 마지막 글입니다." : ""}`);
    } catch {
      setError(true);
      setStatus("글을 불러오지 못했습니다. 다시 시도해 주세요.");
    } finally {
      inflight.current = null;
      setLoading(false);
    }
  }, [page, totalPages]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasNext || error || autoLoads >= maxAutoLoads || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && !loading) void loadNext(true);
    }, { rootMargin: "400px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [hasNext, error, autoLoads, maxAutoLoads, loading, loadNext]);

  return (
    <>
      {items.length > 0 && <ul>{items.map((p) => <ArticleCard key={p.slug} post={p} />)}</ul>}
      <div ref={sentinel} aria-hidden="true" />
      <p aria-live="polite" className="sr-only">{status}</p>
      {hasNext && (
        <div className="py-8 text-center">
          <button type="button" onClick={() => void loadNext(false)} disabled={loading} className="border border-ink px-5 py-2 text-[15px] font-bold hover:bg-ink hover:text-white disabled:opacity-50">
            {loading ? "불러오는 중…" : error ? "다시 시도" : "더 보기"}
          </button>
        </div>
      )}
      {!hasNext && items.length > 0 && <p className="py-8 text-center text-[14px] text-muted">마지막 글입니다.</p>}
    </>
  );
}

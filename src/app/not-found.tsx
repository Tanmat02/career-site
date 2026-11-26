import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24">
      <p className="lab">404</p>
      <div className="mt-3 border-t-2 border-ink" />
      <h1 className="mt-6 text-[32px] font-extrabold">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3 text-muted">주소가 바뀌었거나 아직 공개하지 않은 글일 수 있습니다.</p>
      <div className="mt-8 flex gap-6 font-bold">
        <Link href="/" className="text-accent underline underline-offset-4">홈으로</Link>
        <Link href="/blog" className="text-accent underline underline-offset-4">블로그로</Link>
      </div>
    </div>
  );
}

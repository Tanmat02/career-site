import { PROFILE } from "@/lib/profile";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <span>© 2026 {PROFILE.name} · {PROFILE.school}</span>
        <span className="flex gap-5">
          {PROFILE.links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-accent underline-offset-4 hover:underline">{l.label}</a>
          ))}
        </span>
      </div>
    </footer>
  );
}

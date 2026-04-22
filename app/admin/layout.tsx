import Link from "next/link";
import { getCurrentRole } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const role = await getCurrentRole();

  return (
    <main className="page-frame py-10">
      <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
        <aside className="glass-panel h-fit rounded-[2rem] p-5 xl:sticky xl:top-28">
          <p className="section-label">Admin CMS</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
            운영 제어 패널
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            현재 역할: <span className="font-semibold text-brand">{role}</span>
          </p>
          <div className="mt-6 space-y-2">
            <Link href="/admin/content" className="block rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-muted">
              콘텐츠 관리
            </Link>
            <Link href="/admin/assessments" className="block rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-muted">
              평가 템플릿
            </Link>
            <Link href="/admin/videos" className="block rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-muted">
              영상 메타데이터
            </Link>
            <Link href="/admin/users" className="block rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-muted">
              사용자 역할
            </Link>
          </div>
        </aside>
        <section>{children}</section>
      </div>
    </main>
  );
}

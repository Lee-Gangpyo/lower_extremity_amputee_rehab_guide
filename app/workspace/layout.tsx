import Link from "next/link";
import { getCurrentRole } from "@/lib/auth";

export default async function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const role = await getCurrentRole();

  return (
    <main className="page-frame py-10">
      <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
        <aside className="glass-panel h-fit rounded-[2rem] p-5 xl:sticky xl:top-28">
          <p className="section-label">Workspace</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
            임상가 워크스페이스
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            현재 역할: <span className="font-semibold text-brand">{role}</span>
          </p>
          <div className="mt-6 space-y-2">
            <Link href="/workspace" className="block rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-muted">
              개요
            </Link>
            <Link href="/workspace/patients" className="block rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-muted">
              환자 목록
            </Link>
          </div>
        </aside>
        <section>{children}</section>
      </div>
    </main>
  );
}

import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const next = params.next ?? "/workspace";
  const configured = isSupabaseConfigured();

  return (
    <main className="page-frame py-16">
      <section className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="glass-panel rounded-[2rem] p-8">
          <p className="section-label">Login</p>
          <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
            임상가와 관리자를 위한 접근 제어
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted">
            운영 환경에서는 Supabase + Google OAuth를 사용하고, 초기 골격 검증을
            위해 데모 역할 로그인도 함께 제공합니다.
          </p>
          {params.error ? (
            <p className="mt-4 rounded-2xl border border-accent/20 bg-[rgba(229,107,53,0.08)] px-4 py-3 text-sm text-accent">
              로그인 중 문제가 발생했습니다: {params.error}
            </p>
          ) : null}
          <div className="mt-8 rounded-[1.5rem] border border-line bg-white/80 p-5">
            <p className="text-sm font-semibold text-ink">환경 상태</p>
            <p className="mt-2 text-sm leading-7 text-muted">
              Supabase 구성:{" "}
              <span className="font-semibold text-brand">
                {configured ? "연결 가능" : "미구성"}
              </span>
            </p>
            <p className="mt-2 text-sm leading-7 text-muted">
              미구성 상태에서는 아래 데모 로그인으로 보호 라우트와 UI를 점검할 수
              있습니다.
            </p>
          </div>
        </article>

        <article className="glass-panel rounded-[2rem] p-8">
          <div className="space-y-4">
            <a
              href={`/api/auth/google?next=${encodeURIComponent(next)}`}
              className="inline-flex w-full justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-soft"
            >
              Google OAuth 시작
            </a>

            <form action="/api/demo-auth" method="post" className="space-y-3">
              <input type="hidden" name="next" value={next} />
              <input type="hidden" name="role" value="clinician" />
              <button
                type="submit"
                className="w-full rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink"
              >
                데모 임상가 로그인
              </button>
            </form>

            <form action="/api/demo-auth" method="post" className="space-y-3">
              <input type="hidden" name="next" value={next} />
              <input type="hidden" name="role" value="admin" />
              <button
                type="submit"
                className="w-full rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink"
              >
                데모 관리자 로그인
              </button>
            </form>

            <p className="pt-4 text-sm leading-7 text-muted">
              실제 운영에서는 Google 계정으로 로그인한 뒤 역할은{" "}
              <code className="rounded bg-canvas px-2 py-1">role_assignments</code>{" "}
              테이블과 앱 메타데이터로 관리합니다.
            </p>
            <Link href="/" className="text-sm font-semibold text-brand">
              공개 가이드로 돌아가기
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}

import Link from "next/link";
import { demoPatients, demoSessions } from "@/lib/content";

export default function WorkspacePage() {
  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-8">
        <p className="section-label">Clinical Overview</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          평가 입력과 환자 추적을 위한 작업공간
        </h1>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-muted">
          이 초기 버전은 시드 환자와 평가 세션으로 플로우를 검증합니다. Supabase
          연결 후에는 동일 UI를 환자별 영구 기록 저장으로 전환할 수 있습니다.
        </p>
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        <article className="glass-panel rounded-[1.75rem] p-6">
          <p className="text-sm font-semibold text-brand">활성 환자</p>
          <p className="mt-3 font-display text-4xl font-semibold text-ink">
            {demoPatients.length}
          </p>
        </article>
        <article className="glass-panel rounded-[1.75rem] p-6">
          <p className="text-sm font-semibold text-brand">평가 세션</p>
          <p className="mt-3 font-display text-4xl font-semibold text-ink">
            {demoSessions.length}
          </p>
        </article>
      </section>
      <section className="glass-panel rounded-[2rem] p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="section-label">Recent Sessions</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
              최근 평가 세션
            </h2>
          </div>
          <Link
            href="/workspace/patients"
            className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink"
          >
            환자 보기
          </Link>
        </div>
        <div className="mt-6 grid gap-4">
          {demoSessions.map((session) => (
            <Link
              key={session.id}
              href={`/workspace/sessions/${session.id}`}
              className="rounded-[1.5rem] border border-line bg-white/80 p-5"
            >
              <p className="text-sm font-semibold text-brand">{session.status}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                {session.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted">{session.note}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

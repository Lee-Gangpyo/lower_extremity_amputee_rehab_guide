import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-frame py-20">
      <section className="glass-panel rounded-[2rem] p-8 text-center">
        <p className="section-label justify-center">Not Found</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          요청한 페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          목차 기준 시드가 없는 경로이거나 보호된 영역일 수 있습니다.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white"
        >
          홈으로 돌아가기
        </Link>
      </section>
    </main>
  );
}

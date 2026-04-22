import Link from "next/link";
import { getSectionsByVideoId, videos } from "@/lib/content";
import { formatPage } from "@/lib/utils";

export default function VideosPage() {
  return (
    <main className="page-frame py-12">
      <section className="rounded-[2.2rem] border border-line/80 bg-white/60 px-6 py-8 shadow-soft backdrop-blur-xl sm:px-8">
        <p className="section-label">Video Index</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          단계별 운동영상
        </h1>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-muted">
          영상은 홈 재활 가이드와 다시 연결되도록 구성했습니다. URL이 없는 경우에도
          메타데이터와 연결 위치를 먼저 확인할 수 있습니다.
        </p>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {videos.map((video) => {
          const relatedSections = getSectionsByVideoId(video.id);

          return (
            <article
              key={video.id}
              id={video.id}
              className="rounded-[1.8rem] border border-line/80 bg-white/60 px-5 py-5"
            >
              <p className="section-label">
                {video.audience} · {video.stage}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
                {video.title}
              </h2>
              <p className="mt-3 text-sm text-muted">{formatPage(video.page)}</p>
              <p className="mt-4 text-sm leading-7 text-muted">{video.description}</p>
              <p className="mt-4 text-sm font-semibold text-accent">
                {video.youtubeUrl ? "연결된 YouTube URL 있음" : "YouTube URL 미입력 상태"}
              </p>

              {relatedSections.length > 0 ? (
                <div className="mt-6 border-t border-line/70 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                    관련 가이드 섹션
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {relatedSections.map((section) => (
                      <Link
                        key={section.id}
                        href={`/guide/${section.part.slug}/${section.slug}`}
                        className="rounded-full border border-line bg-white/80 px-3 py-2 text-sm text-ink transition hover:border-brand hover:text-brand"
                      >
                        {section.part.title} · {section.navLabel}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </section>
    </main>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guideParts, referenceCollection } from "@/lib/content";

export default function GuideHubPage() {
  return (
    <main className="page-frame py-12">
      <section className="rounded-[2.5rem] border border-line/80 bg-white/60 px-6 py-8 shadow-soft backdrop-blur-xl sm:px-8">
        <p className="section-label">Guide Hub</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl font-semibold text-ink">
          Part I, Part II, 참고자료를 한 흐름으로 연결한 가이드 지도
        </h1>
        <p className="mt-5 max-w-4xl text-lg leading-8 text-muted">
          가이드 본문은 학습 경로 중심으로, 참고자료는 별도 레이어로 배치했습니다.
          필요한 경우 파트 전체를 훑거나, 바로 첫 섹션으로 들어가도 길을 잃지 않게
          설계했습니다.
        </p>
      </section>

      <div className="mt-12 space-y-12">
        {guideParts.map((part) => (
          <section key={part.id} className="grid gap-8 border-t border-line/70 pt-10 lg:grid-cols-[0.36fr_0.64fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {part.label}
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold text-ink">
                {part.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-muted">
                {part.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/guide/${part.slug}`}
                  className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-soft"
                >
                  파트 전체 보기
                </Link>
                <Link
                  href={`/guide/${part.slug}/${part.sections[0]?.slug}`}
                  className="rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
                >
                  첫 섹션부터 읽기
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              {part.groups.map((group) => (
                <article
                  key={group.id}
                  className="rounded-[1.8rem] border border-line/80 bg-white/60 px-5 py-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                        {group.label}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-sm font-medium text-muted">
                      {group.sections.length}개 섹션
                    </p>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">{group.description}</p>
                  <div className="mt-5 grid gap-3">
                    {group.sections.map((section) => (
                      <Link
                        key={section.id}
                        href={`/guide/${part.slug}/${section.slug}`}
                        className="group flex items-start justify-between gap-4 border-b border-line/60 py-3 last:border-b-0"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink">{section.navLabel}</p>
                          <p className="mt-1 text-sm leading-7 text-muted">
                            {section.summary}
                          </p>
                        </div>
                        <ArrowRight
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-brand transition group-hover:translate-x-1"
                        />
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="grid gap-8 border-t border-line/70 pt-10 lg:grid-cols-[0.36fr_0.64fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {referenceCollection.label}
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-ink">
              {referenceCollection.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-muted">
              {referenceCollection.description}
            </p>
            <Link
              href="/appendix"
              className="mt-6 inline-flex rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              참고자료 보기
            </Link>
          </div>
          <div className="rounded-[1.8rem] bg-brand px-6 py-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              Reference Items
            </p>
            <div className="mt-4 grid gap-4">
              {referenceCollection.items.map((item) => (
                <Link
                  key={item.id}
                  href={`/appendix#${item.slug}`}
                  className="rounded-[1.4rem] border border-white/14 bg-white/10 px-4 py-4 transition hover:bg-white/16"
                >
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-white/80">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

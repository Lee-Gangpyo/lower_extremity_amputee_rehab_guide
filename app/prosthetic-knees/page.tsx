import Link from "next/link";
import { getSectionsByModelId, prostheticModels } from "@/lib/content";
import { formatPage } from "@/lib/utils";

export default function ProstheticKneesPage() {
  return (
    <main className="page-frame py-12">
      <section className="rounded-[2.2rem] border border-line/80 bg-white/60 px-6 py-8 shadow-soft backdrop-blur-xl sm:px-8">
        <p className="section-label">Model Library</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          의지모델과 훈련 포인트
        </h1>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-muted">
          모델 카드는 라이브러리로 독립해 두되, 실제 맥락은 가이드의 선택 기준,
          모델 비교, MPK 훈련 섹션과 다시 연결되도록 구성했습니다.
        </p>
      </section>

      <section className="mt-8 grid gap-4 xl:grid-cols-2">
        {prostheticModels.map((model) => {
          const relatedSections = getSectionsByModelId(model.id);

          return (
            <article
              key={model.id}
              id={model.slug}
              className="rounded-[1.85rem] border border-line/80 bg-white/60 px-6 py-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line/70 pb-5">
                <div>
                  <p className="section-label">{model.category}</p>
                  <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
                    {model.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    {model.manufacturer} · {model.activityLevel} · {formatPage(model.page)}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-muted">{model.bestFor}</p>
              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-ink">핵심 특징</p>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {model.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-2xl border border-line bg-white/80 px-4 py-3"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">훈련 시 고려사항</p>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {model.trainingFocus.map((focus) => (
                      <li
                        key={focus}
                        className="rounded-2xl border border-line bg-canvas px-4 py-3"
                      >
                        {focus}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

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

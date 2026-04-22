import Link from "next/link";
import { assessmentTemplates, getSectionsByAssessmentId } from "@/lib/content";

export default function AssessmentsPage() {
  return (
    <main className="page-frame py-12">
      <section className="rounded-[2.2rem] border border-line/80 bg-white/60 px-6 py-8 shadow-soft backdrop-blur-xl sm:px-8">
        <p className="section-label">Assessment Library</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          평가도구 템플릿
        </h1>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-muted">
          평가도구는 단독 템플릿으로도 보이지만, 실제 사용 맥락은 가이드의 각
          섹션과 다시 연결됩니다.
        </p>
      </section>

      <section className="mt-8 grid gap-4">
        {assessmentTemplates.map((template) => {
          const relatedSections = getSectionsByAssessmentId(template.id);

          return (
            <article
              key={template.id}
              id={template.slug}
              className="rounded-[1.85rem] border border-line/80 bg-white/60 px-6 py-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line/70 pb-5">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-ink">
                    {template.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
                    {template.description}
                  </p>
                </div>
                <p className="rounded-full border border-line bg-white/80 px-3 py-1 text-sm font-semibold text-brand">
                  {template.scoring.label}
                </p>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {template.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-muted"
                  >
                    {item.label} · {item.type}
                  </div>
                ))}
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

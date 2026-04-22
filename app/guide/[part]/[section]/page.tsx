import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ContentBlockRenderer } from "@/components/content-block-renderer";
import {
  findAssessmentTemplate,
  findModel,
  findVideo,
  getAllGuideSections,
  getAllSectionRoutes,
  getRelatedSectionsForSection,
  getSectionContext,
} from "@/lib/content";

export function generateStaticParams() {
  return getAllSectionRoutes();
}

export default async function GuideSectionPage({
  params,
}: {
  params: Promise<{ part: string; section: string }>;
}) {
  const { part, section } = await params;

  if (part === "part-3") {
    redirect(`/appendix#${section}`);
  }

  const context = getSectionContext(part, section);
  if (!context) {
    notFound();
  }

  const { part: guidePart, group, section: guideSection, previousSection, nextSection } =
    context;
  const guideIndex = getAllGuideSections();
  const relatedSections = getRelatedSectionsForSection(guideSection);
  const relatedAssessments =
    guideSection.relatedAssessmentIds
      ?.map((assessmentId) => findAssessmentTemplate(assessmentId))
      .filter((assessment): assessment is NonNullable<typeof assessment> => Boolean(assessment)) ?? [];
  const relatedModels =
    guideSection.relatedModelIds
      ?.map((modelId) => findModel(modelId))
      .filter((model): model is NonNullable<typeof model> => Boolean(model)) ?? [];
  const relatedVideos =
    guideSection.relatedVideoIds
      ?.map((videoId) => findVideo(videoId))
      .filter((video): video is NonNullable<typeof video> => Boolean(video)) ?? [];

  function getGuideHref(sectionId: string, slug: string) {
    const match = guideIndex.find((entry) => entry.id === sectionId);
    return match ? `/guide/${match.part.slug}/${slug}` : `/appendix#${slug}`;
  }

  return (
    <main className="page-frame py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="transition hover:text-brand">
          홈
        </Link>
        <span className="mx-2">/</span>
        <Link href="/guide" className="transition hover:text-brand">
          가이드
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/guide/${guidePart.slug}`} className="transition hover:text-brand">
          {guidePart.title}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{guideSection.navLabel}</span>
      </nav>

      <div className="mt-8 grid gap-8 xl:grid-cols-[250px_minmax(0,1fr)_260px]">
        <aside className="hidden h-fit rounded-[2rem] border border-line/80 bg-white/60 p-5 xl:block xl:sticky xl:top-28">
          <p className="section-label">{guidePart.label}</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
            {guidePart.title}
          </h2>
          <div className="mt-6 space-y-5">
            {guidePart.groups.map((itemGroup) => (
              <div key={itemGroup.id}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  {itemGroup.label}
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">{itemGroup.title}</p>
                <div className="mt-3 space-y-2">
                  {itemGroup.sections.map((item) => (
                    <Link
                      key={item.id}
                      href={`/guide/${guidePart.slug}/${item.slug}`}
                      className={`block rounded-2xl px-4 py-3 text-sm transition ${
                        item.id === guideSection.id
                          ? "bg-brand text-white"
                          : "border border-line bg-white/70 text-muted hover:border-brand hover:text-brand"
                      }`}
                    >
                      {item.navLabel}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        <section className="min-w-0 space-y-6">
          <article className="rounded-[2.3rem] border border-line/80 bg-white/60 px-6 py-8 shadow-soft backdrop-blur-xl sm:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <p className="section-label">{guidePart.label}</p>
              <span className="rounded-full border border-line bg-white/80 px-3 py-1 text-xs font-semibold text-muted">
                {group.title}
              </span>
            </div>
            <h1 className="mt-5 font-display text-5xl font-semibold text-ink">
              {guideSection.title}
            </h1>
            <p className="mt-5 max-w-4xl text-lg leading-8 text-muted">
              {guideSection.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {guideSection.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-white/80 px-3 py-1 text-xs font-semibold text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          <ContentBlockRenderer blocks={guideSection.blocks} />

          <div className="grid gap-4 md:grid-cols-2">
            {previousSection ? (
              <Link
                href={`/guide/${guidePart.slug}/${previousSection.slug}`}
                className="rounded-[1.6rem] border border-line/80 bg-white/60 px-5 py-5 transition hover:border-brand"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Previous
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {previousSection.navLabel}
                </p>
                <p className="mt-1 text-sm leading-7 text-muted">
                  {previousSection.summary}
                </p>
              </Link>
            ) : (
              <div className="rounded-[1.6rem] border border-dashed border-line/80 bg-white/40 px-5 py-5 text-sm text-muted">
                이 섹션이 이 파트의 첫 번째 섹션입니다.
              </div>
            )}
            {nextSection ? (
              <Link
                href={`/guide/${guidePart.slug}/${nextSection.slug}`}
                className="rounded-[1.6rem] border border-line/80 bg-white/60 px-5 py-5 transition hover:border-brand"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Next
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {nextSection.navLabel}
                </p>
                <p className="mt-1 text-sm leading-7 text-muted">
                  {nextSection.summary}
                </p>
              </Link>
            ) : (
              <div className="rounded-[1.6rem] border border-dashed border-line/80 bg-white/40 px-5 py-5 text-sm text-muted">
                이 섹션이 이 파트의 마지막 섹션입니다.
              </div>
            )}
          </div>
        </section>

        <aside className="space-y-4">
          <section className="rounded-[1.8rem] border border-line/80 bg-white/60 px-5 py-5">
            <p className="section-label">Current Group</p>
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
              {group.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">{group.description}</p>
            <p className="mt-4 text-sm font-medium text-ink">
              {guideSection.order} / {group.sections.length}
            </p>
          </section>

          {relatedSections.length > 0 ? (
            <section className="rounded-[1.8rem] border border-line/80 bg-white/60 px-5 py-5">
              <p className="section-label">Related Context</p>
              <div className="mt-4 space-y-3">
                {relatedSections.map((relatedSection) => (
                  <Link
                    key={relatedSection.id}
                    href={getGuideHref(relatedSection.id, relatedSection.slug)}
                    className="block rounded-2xl border border-line bg-white/80 px-4 py-4 transition hover:border-brand"
                  >
                    <p className="text-sm font-semibold text-ink">
                      {relatedSection.title}
                    </p>
                    <p className="mt-1 text-sm leading-7 text-muted">
                      {relatedSection.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {relatedAssessments.length > 0 ? (
            <section className="rounded-[1.8rem] border border-line/80 bg-white/60 px-5 py-5">
              <p className="section-label">Assessments</p>
              <div className="mt-4 space-y-3">
                {relatedAssessments.map((assessment) => (
                  <Link
                    key={assessment.id}
                    href={`/assessments#${assessment.slug}`}
                    className="block rounded-2xl border border-line bg-white/80 px-4 py-4 transition hover:border-brand"
                  >
                    <p className="text-sm font-semibold text-ink">{assessment.title}</p>
                    <p className="mt-1 text-sm leading-7 text-muted">
                      {assessment.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {relatedModels.length > 0 ? (
            <section className="rounded-[1.8rem] border border-line/80 bg-white/60 px-5 py-5">
              <p className="section-label">Models</p>
              <div className="mt-4 space-y-3">
                {relatedModels.map((model) => (
                  <Link
                    key={model.id}
                    href={`/prosthetic-knees#${model.slug}`}
                    className="block rounded-2xl border border-line bg-white/80 px-4 py-4 transition hover:border-brand"
                  >
                    <p className="text-sm font-semibold text-ink">{model.name}</p>
                    <p className="mt-1 text-sm leading-7 text-muted">{model.bestFor}</p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {relatedVideos.length > 0 ? (
            <section className="rounded-[1.8rem] border border-line/80 bg-white/60 px-5 py-5">
              <p className="section-label">Videos</p>
              <div className="mt-4 space-y-3">
                {relatedVideos.map((video) => (
                  <Link
                    key={video.id}
                    href={`/videos#${video.id}`}
                    className="block rounded-2xl border border-line bg-white/80 px-4 py-4 transition hover:border-brand"
                  >
                    <p className="text-sm font-semibold text-ink">{video.title}</p>
                    <p className="mt-1 text-sm leading-7 text-muted">
                      {video.audience} · {video.stage}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </aside>
      </div>
    </main>
  );
}

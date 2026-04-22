import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { findGuidePartBySlug } from "@/lib/content";

export default async function GuidePartPage({
  params,
}: {
  params: Promise<{ part: string }>;
}) {
  const { part: partSlug } = await params;

  if (partSlug === "part-3") {
    redirect("/appendix");
  }

  const part = findGuidePartBySlug(partSlug);
  if (!part) {
    notFound();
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
        <span className="text-ink">{part.title}</span>
      </nav>

      <section className="mt-5 grid gap-8 rounded-[2.5rem] border border-line/80 bg-white/60 px-6 py-8 shadow-soft backdrop-blur-xl lg:grid-cols-[0.78fr_0.22fr] sm:px-8">
        <div>
          <p className="section-label">{part.label}</p>
          <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
            {part.title}
          </h1>
          <p className="mt-5 max-w-4xl text-lg leading-8 text-muted">
            {part.description}
          </p>
        </div>
        <div className="rounded-[1.8rem] border border-line/80 bg-white/70 px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Reading Shape
          </p>
          <p className="mt-4 text-sm leading-7 text-muted">
            이 파트는 {part.groups.length}개 그룹, {part.sections.length}개 섹션으로
            구성됩니다.
          </p>
          <Link
            href={`/guide/${part.slug}/${part.sections[0]?.slug}`}
            className="mt-5 inline-flex rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-soft"
          >
            처음부터 읽기
          </Link>
        </div>
      </section>

      <div className="mt-10 grid gap-10 xl:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-[2rem] border border-line/80 bg-white/60 p-5 xl:sticky xl:top-28">
          <p className="section-label">Part Map</p>
          <div className="mt-5 space-y-4">
            {part.groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="block border-b border-line/70 pb-4 text-sm last:border-b-0 last:pb-0"
              >
                <p className="font-semibold text-ink">{group.title}</p>
                <p className="mt-1 leading-7 text-muted">{group.description}</p>
              </a>
            ))}
          </div>
        </aside>

        <div className="space-y-10">
          {part.groups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              className="content-anchor border-t border-line/70 pt-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                    {group.label}
                  </p>
                  <h2 className="mt-3 font-display text-4xl font-semibold text-ink">
                    {group.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-base leading-8 text-muted">
                    {group.description}
                  </p>
                </div>
                <p className="text-sm font-medium text-muted">
                  {group.sections.length}개 섹션
                </p>
              </div>

              <div className="mt-6 grid gap-4">
                {group.sections.map((section) => (
                  <Link
                    key={section.id}
                    href={`/guide/${part.slug}/${section.slug}`}
                    className="rounded-[1.75rem] border border-line/80 bg-white/70 px-5 py-5 transition hover:border-brand hover:bg-white"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-ink">
                        {section.navLabel}
                      </p>
                      <span className="text-sm font-medium text-brand">
                        {section.kind === "assessment"
                          ? "Assessment"
                          : section.kind === "model"
                            ? "Model"
                            : "Guide"}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                      {section.title}
                    </h3>
                    <p className="mt-3 max-w-4xl text-sm leading-7 text-muted">
                      {section.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

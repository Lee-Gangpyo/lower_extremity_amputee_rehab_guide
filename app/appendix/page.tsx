import Link from "next/link";
import { ContentBlockRenderer } from "@/components/content-block-renderer";
import { getSectionsByReferenceId, referenceCollection } from "@/lib/content";

export default function AppendixPage() {
  return (
    <main className="page-frame py-12">
      <section className="rounded-[2.5rem] border border-line/80 bg-white/60 px-6 py-8 shadow-soft backdrop-blur-xl sm:px-8">
        <p className="section-label">{referenceCollection.label}</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          {referenceCollection.title}
        </h1>
        <p className="mt-5 max-w-4xl text-lg leading-8 text-muted">
          {referenceCollection.description}
        </p>
      </section>

      <div className="mt-10 grid gap-10 xl:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-[2rem] border border-line/80 bg-white/60 p-5 xl:sticky xl:top-28">
          <p className="section-label">Reference Index</p>
          <div className="mt-5 space-y-3">
            {referenceCollection.items.map((item) => (
              <a
                key={item.id}
                href={`#${item.slug}`}
                className="block rounded-2xl border border-line bg-white/80 px-4 py-4 text-sm transition hover:border-brand hover:text-brand"
              >
                {item.title}
              </a>
            ))}
          </div>
        </aside>

        <div className="space-y-10">
          {referenceCollection.items.map((item) => {
            const relatedGuideSections = getSectionsByReferenceId(item.id);

            return (
              <article
                key={item.id}
                id={item.slug}
                className="content-anchor space-y-6 border-t border-line/70 pt-8"
              >
                <div className="rounded-[2rem] border border-line/80 bg-white/60 px-6 py-6">
                  <p className="section-label">Reference Item</p>
                  <h2 className="mt-4 font-display text-4xl font-semibold text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-4 max-w-4xl text-base leading-8 text-muted">
                    {item.summary}
                  </p>
                </div>

                {relatedGuideSections.length > 0 ? (
                  <section className="rounded-[1.8rem] border border-line/80 bg-white/60 px-5 py-5">
                    <p className="section-label">Linked From Guide</p>
                    <div className="mt-4 grid gap-3">
                      {relatedGuideSections.map((section) => (
                        <Link
                          key={section.id}
                          href={`/guide/${section.part.slug}/${section.slug}`}
                          className="rounded-2xl border border-line bg-white/80 px-4 py-4 transition hover:border-brand"
                        >
                          <p className="text-sm font-semibold text-ink">
                            {section.part.title} · {section.navLabel}
                          </p>
                          <p className="mt-1 text-sm leading-7 text-muted">
                            {section.summary}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </section>
                ) : null}

                <ContentBlockRenderer blocks={item.blocks} />
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";
import { groupSearchEntries, searchEntries } from "@/lib/search";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q ?? "";
  const results = searchEntries(query);
  const groupedResults = groupSearchEntries(results);

  return (
    <main className="page-frame py-12">
      <section className="rounded-[2.2rem] border border-line/80 bg-white/60 px-6 py-8 shadow-soft backdrop-blur-xl sm:px-8">
        <p className="section-label">Unified Search</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-ink">
          통합 검색
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
          가이드, 평가도구, 의지모델, 운동영상, 참고자료를 하나의 검색창에서
          찾을 수 있습니다.
        </p>
        <form className="mt-6">
          <label htmlFor="search-query" className="sr-only">
            통합 검색어
          </label>
          <input
            id="search-query"
            name="q"
            autoComplete="off"
            defaultValue={query}
            placeholder="예: POGS, C-Leg, 홈재활, BLART…"
            className="w-full rounded-[1.5rem] border border-line bg-white px-5 py-4 text-base text-ink focus-visible:border-brand"
          />
        </form>
      </section>

      {groupedResults.length > 0 ? (
        <div className="mt-10 space-y-10">
          {groupedResults.map((group) => (
            <section key={group.group} className="border-t border-line/70 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="section-label">{group.group}</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-ink">
                    {group.group} 결과
                  </h2>
                </div>
                <p className="text-sm font-medium text-muted">
                  {group.items.length}개 항목
                </p>
              </div>
              <div className="mt-5 grid gap-4">
                {group.items.map((result) => (
                  <Link
                    key={result.id}
                    href={result.href}
                    className="rounded-[1.75rem] border border-line/80 bg-white/60 px-5 py-5 transition hover:border-brand hover:bg-white"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                      {result.breadcrumbs.join(" / ")}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                      {result.title}
                    </h3>
                    <p className="mt-3 max-w-4xl text-sm leading-7 text-muted">
                      {result.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <section className="mt-10 rounded-[1.8rem] border border-dashed border-line/80 bg-white/50 px-6 py-8 text-sm leading-7 text-muted">
          검색 결과가 없습니다. 다른 평가명, 의지모델명, 영상 단계, 부록 키워드로 다시
          찾아보세요.
        </section>
      )}
    </main>
  );
}

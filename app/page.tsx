import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import {
  assessmentCategoryHighlights,
  homepageMetrics,
} from "@/content/site-content";
import { guideParts, referenceCollection } from "@/lib/content";

const SURFACES = [
  {
    title: "Guide",
    href: "/guide",
    description: "Part I, Part II를 그룹 단위로 살펴보고 현재 위치를 잃지 않도록 설계한 학습 허브입니다.",
  },
  {
    title: "Reference",
    href: "/appendix",
    description: "본문과 연결되는 참고자료 레이어로 이동성 등급표, 순서도, BLART 해설을 모아 둡니다.",
  },
  {
    title: "Workspace",
    href: "/workspace",
    description: "시드 환자와 평가 세션을 바탕으로 임상 입력 흐름을 검토하는 작업공간입니다.",
  },
  {
    title: "Admin",
    href: "/admin/content",
    description: "Part -> Group -> Section 트리로 공개 가이드 구조를 관리하는 운영 영역입니다.",
  },
];

export default function Home() {
  return (
    <main>
      <HomeHero
        metrics={homepageMetrics}
        parts={guideParts}
        referenceCollection={referenceCollection}
      />

      <section className="py-16">
        <div className="page-frame grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="section-label">Site Map</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-ink">
              홈에서 전체 구조를 바로 파악할 수 있는 지도형 진입
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
              공개 가이드, 참고자료, 워크스페이스, 운영 영역을 분리해 두고, 각
              축이 어떤 역할을 하는지 한 번에 읽히도록 정리했습니다.
            </p>
            <div className="mt-8 space-y-4">
              {SURFACES.map((surface) => (
                <Link
                  key={surface.title}
                  href={surface.href}
                  className="flex items-start justify-between gap-4 border-b border-line/70 py-4 transition hover:border-brand"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                      {surface.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {surface.description}
                    </p>
                  </div>
                  <ArrowRight aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-brand" />
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {guideParts.map((part) => (
              <section key={part.id} className="rounded-[2rem] border border-line/80 bg-white/60 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line/70 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
                      {part.label}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-semibold text-ink">
                      {part.title}
                    </h3>
                  </div>
                  <Link
                    href={`/guide/${part.slug}`}
                    className="rounded-full border border-line bg-white/80 px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
                  >
                    파트 보기
                  </Link>
                </div>
                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  {part.groups.map((group) => (
                    <div key={group.id} className="border-l border-line/70 pl-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                        {group.label}
                      </p>
                      <h4 className="mt-2 font-display text-2xl font-semibold text-ink">
                        {group.title}
                      </h4>
                      <p className="mt-2 text-sm leading-7 text-muted">
                        {group.description}
                      </p>
                      <p className="mt-3 text-sm font-medium text-ink">
                        {group.sections.map((section) => section.navLabel).join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className="rounded-[2rem] bg-brand px-6 py-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                Reference Layer
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold">
                {referenceCollection.title}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/85">
                {referenceCollection.description}
              </p>
              <p className="mt-4 text-sm font-medium">
                {referenceCollection.items.map((item) => item.title).join(" · ")}
              </p>
            </section>
          </div>
        </div>
      </section>

      <section className="border-t border-line/70 py-16">
        <div className="page-frame grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="section-label">Assessment Lens</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-ink">
              평가 엔진과 공개 가이드를 서로 연결하는 기준
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
              평가도구는 단독 라이브러리로도 보이지만, 실제 사용 맥락은 가이드
              섹션과 다시 연결되도록 설계했습니다.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {assessmentCategoryHighlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-[1.5rem] border border-line/80 bg-white/70 px-5 py-5 text-sm leading-7 text-muted"
              >
                {highlight}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

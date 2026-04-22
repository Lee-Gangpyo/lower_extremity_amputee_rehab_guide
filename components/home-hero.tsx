"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { GuidePart, ReferenceCollection } from "@/lib/types";

interface HomeHeroProps {
  metrics: Array<{ label: string; value: string }>;
  parts: GuidePart[];
  referenceCollection: ReferenceCollection;
}

const AXES = [
  {
    title: "Guide",
    href: "/guide",
    description: "평가, 훈련, 의지무릎 이해를 학습 경로 중심으로 탐색합니다.",
  },
  {
    title: "Reference",
    href: "/appendix",
    description: "이동성 등급표, 임상진료지침, BLART 해설을 빠르게 찾습니다.",
  },
  {
    title: "Workspace",
    href: "/workspace",
    description: "환자 평가 입력과 세션 추적 흐름을 검토합니다.",
  },
  {
    title: "Admin",
    href: "/admin/content",
    description: "Part -> Group -> Section 트리로 콘텐츠를 관리합니다.",
  },
];

export function HomeHero({
  metrics,
  parts,
  referenceCollection,
}: HomeHeroProps) {
  const reduceMotion = useReducedMotion();
  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55 },
      };

  return (
    <section className="relative overflow-hidden border-b border-line/70 pb-16 pt-10 sm:pb-20">
      <div className="page-frame grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <motion.div {...motionProps}>
          <p className="section-label">Clinical Guide Map</p>
          <h1 className="display-balance mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] text-ink sm:text-6xl">
            하지절단 재활의 길찾기를 다시 설계한 임상가용 가이드 허브
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">
            평가 프레임, 기본훈련, 의지무릎 선택, 참고자료를 한눈에 파악할 수
            있도록 구조를 다시 정리했습니다. 이제 사용자는 파트보다 먼저
            학습 흐름과 참고 레이어를 확인할 수 있습니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/guide"
              className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-soft"
            >
              가이드 구조 보기
            </Link>
            <Link
              href={`/guide/${parts[0]?.slug}/${parts[0]?.sections[0]?.slug}`}
              className="rounded-full border border-line bg-white/70 px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              첫 섹션부터 읽기
            </Link>
          </div>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[1.75rem] border border-line/80 bg-white/60 px-5 py-5"
              >
                <dt className="text-sm text-muted">{metric.label}</dt>
                <dd className="mt-2 font-display text-3xl font-semibold text-ink">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.aside
          {...(reduceMotion
            ? {}
            : {
                initial: { opacity: 0, y: 32 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.65, delay: 0.08 },
              })}
          className="rounded-[2rem] border border-line/80 bg-[rgba(255,255,255,0.58)] p-6 shadow-soft backdrop-blur-xl"
        >
          <div className="border-b border-line/70 pb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              Site Axes
            </p>
            <div className="mt-4 grid gap-3">
              {AXES.map((axis) => (
                <Link
                  key={axis.title}
                  href={axis.href}
                  className="rounded-[1.5rem] border border-line/80 bg-white/70 px-4 py-4 transition hover:border-brand hover:bg-white"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                    {axis.title}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {axis.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-5 space-y-4">
            {parts.map((part) => (
              <div key={part.id} className="border-b border-line/70 pb-4 last:border-b-0 last:pb-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  {part.label}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                  {part.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-muted">{part.description}</p>
                <p className="mt-3 text-sm font-medium text-ink">
                  {part.groups.length}개 그룹 · {part.sections.length}개 섹션
                </p>
              </div>
            ))}
            <div className="rounded-[1.5rem] bg-brand px-5 py-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                Reference Layer
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold">
                {referenceCollection.title}
              </h2>
              <p className="mt-2 text-sm leading-7 text-white/84">
                {referenceCollection.description}
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

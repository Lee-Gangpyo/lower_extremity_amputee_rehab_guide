import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line/80 bg-white/55">
      <div className="page-frame grid gap-6 py-10 text-sm text-muted md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-semibold text-ink">
            Lower Extremity Amputee Rehab Guide
          </p>
          <p className="mt-3 max-w-xl leading-7">
            공개 가이드, 참고자료, 임상가 워크스페이스, 관리자 CMS를 한 저장소에서
            운영하는 임상 교육 플랫폼입니다.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
            Public
          </p>
          <div className="mt-3 grid gap-2">
            <Link href="/guide" className="transition hover:text-brand">
              가이드 허브
            </Link>
            <Link href="/appendix" className="transition hover:text-brand">
              참고자료
            </Link>
            <Link href="/search" className="transition hover:text-brand">
              통합 검색
            </Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
            Clinical
          </p>
          <div className="mt-3 grid gap-2">
            <Link href="/workspace" className="transition hover:text-brand">
              워크스페이스
            </Link>
            <Link href="/admin/content" className="transition hover:text-brand">
              관리자 CMS
            </Link>
            <Link href="/videos" className="transition hover:text-brand">
              운동영상
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

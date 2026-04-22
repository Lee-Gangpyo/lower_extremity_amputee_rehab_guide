import Link from "next/link";
import { BookOpenText, LogIn, Menu, ShieldCheck, Stethoscope } from "lucide-react";
import { getCurrentUserState } from "@/lib/auth";

const NAV_ITEMS = [
  { href: "/guide", label: "가이드" },
  { href: "/assessments", label: "평가도구" },
  { href: "/prosthetic-knees", label: "의지모델" },
  { href: "/videos", label: "운동영상" },
  { href: "/appendix", label: "부록" },
  { href: "/workspace", label: "워크스페이스" },
];

export async function SiteHeader() {
  const userState = await getCurrentUserState();

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-[rgba(251,250,247,0.88)] backdrop-blur-xl">
      <div className="page-frame flex items-center justify-between gap-6 py-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-soft">
            <BookOpenText aria-hidden="true" className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p
              className="text-xs font-semibold uppercase tracking-[0.28em] text-brand"
              translate="no"
            >
              COMWEL RMRC
            </p>
            <p className="truncate font-display text-lg font-semibold text-ink">
              하지절단 의지훈련 가이드
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-muted lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-brand">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {userState.isAuthenticated ? (
            <>
              <Link
                href="/workspace"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-strong px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
              >
                <Stethoscope aria-hidden="true" className="h-4 w-4" />
                워크스페이스
              </Link>
              {userState.role === "admin" ? (
                <Link
                  href="/admin/content"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-soft"
                >
                  <ShieldCheck aria-hidden="true" className="h-4 w-4" />
                  관리자
                </Link>
              ) : null}
              <form action="/api/sign-out" method="post">
                <button
                  type="submit"
                  className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted transition hover:border-brand hover:text-brand"
                >
                  로그아웃
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-soft"
            >
              <LogIn aria-hidden="true" className="h-4 w-4" />
              로그인
            </Link>
          )}
        </div>

        <details className="relative lg:hidden">
          <summary
            aria-label="모바일 메뉴 열기"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white/80 text-ink transition hover:border-brand hover:text-brand"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </summary>
          <div className="absolute right-0 top-[calc(100%+0.75rem)] w-[min(24rem,calc(100vw-1rem))] rounded-[1.8rem] border border-line/80 bg-[rgba(255,255,255,0.96)] p-4 shadow-soft backdrop-blur-xl">
            <nav className="grid gap-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm font-medium text-ink transition hover:border-brand hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 border-t border-line/70 pt-4">
              {userState.isAuthenticated ? (
                <div className="grid gap-2">
                  <p className="text-sm text-muted">
                    현재 역할:{" "}
                    <span className="font-semibold text-brand">{userState.role}</span>
                  </p>
                  {userState.role === "admin" ? (
                    <Link
                      href="/admin/content"
                      className="rounded-2xl bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-soft"
                    >
                      관리자 바로가기
                    </Link>
                  ) : null}
                  <form action="/api/sign-out" method="post">
                    <button
                      type="submit"
                      className="w-full rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
                    >
                      로그아웃
                    </button>
                  </form>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="block rounded-2xl bg-brand px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-soft"
                >
                  로그인
                </Link>
              )}
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}

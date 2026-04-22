# lower_extremity_amputee_rehab_guide

재활의학연구센터가 개발한 하지절단 의지훈련 가이드를 공개 웹 가이드, 임상가 워크스페이스, 관리자 CMS 구조로 재편한 Next.js 15 기반 초기 플랫폼입니다.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Supabase (Postgres, Auth, RLS)
- Vitest

## Included Scope

- 공개 가이드: `/`, `/guide/[part]`, `/guide/[part]/[section]`
- 공개 라이브러리: `/assessments`, `/prosthetic-knees`, `/videos`, `/appendix`, `/search`
- 보호 영역: `/workspace`, `/workspace/patients/[id]`, `/workspace/sessions/[id]`
- 관리자 CMS: `/admin/content`, `/admin/assessments`, `/admin/videos`, `/admin/users`
- 데모 역할 로그인 + Google OAuth 진입점
- Supabase 초기 스키마, RLS, 시드 SQL

## Local Development

```bash
npm install
npm run dev
```

추가 점검:

```bash
npm run lint
npm run typecheck
npm run test
```

## Environment Variables

`.env.example`을 복사해 `.env.local`을 만듭니다.

```bash
cp .env.example .env.local
```

필수 키:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Supabase가 아직 준비되지 않은 경우에도 데모 역할 로그인으로 보호 라우트를 확인할 수 있습니다.

## Supabase Setup

1. 새 Supabase 프로젝트를 생성합니다.
2. `supabase/migrations/202604220001_initial_schema.sql`을 실행합니다.
3. `supabase/seed.sql`을 실행합니다.
4. Google OAuth provider를 활성화하고 redirect URL에 다음을 추가합니다.
   - `http://localhost:3000/auth/callback`
   - 배포 URL 기준 `https://<your-domain>/auth/callback`
5. `role_assignments`에 관리자/임상가 계정을 연결합니다.

## Deployment

Vercel 기준 체크리스트:

1. 저장소를 Vercel에 연결합니다.
2. `.env.example`의 값을 Preview/Production 모두에 등록합니다.
3. Supabase Auth redirect URL에 Preview/Production 도메인을 모두 추가합니다.
4. 첫 배포 후 `/login`, `/workspace`, `/admin/content` 흐름을 검증합니다.

## Notes

- 콘텐츠는 현재 PDF 전체 목차 기반 시드이며, 본문은 구조화된 요약 블록 중심으로 채워져 있습니다.
- 홈 재활 영상은 PDF에서 QR만 확인되어 URL이 자동 추출되지 않았으므로 관리자 화면에서 수동 입력하도록 설계했습니다.
- 워크스페이스와 CMS는 시드 데이터 기반으로 동작하며, 추후 Supabase 저장 로직으로 대체할 수 있도록 데이터 구조를 분리해 두었습니다.

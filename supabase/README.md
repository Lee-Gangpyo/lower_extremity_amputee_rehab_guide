# Supabase Notes

이 폴더에는 하지절단 의지훈련 가이드 웹앱의 초기 데이터 구조와 RLS 정책이 들어 있습니다.

## Files

- `migrations/202604220001_initial_schema.sql`
  - 핵심 테이블
  - 역할 함수
  - 공개 콘텐츠용 정책
  - 임상 기록용 정책
- `seed.sql`
  - 공개 파트/대표 템플릿/대표 모델용 최소 시드

## Intended Data Flow

- `content/site-content.ts`
  - 개발 초기의 로컬 시드
- `guide_parts`, `guide_sections`, `content_blocks`
  - CMS 저장용 공개 콘텐츠 구조
- `assessment_templates`, `assessment_items`, `assessment_rules`
  - 평가 엔진 저장 구조
- `patients`, `assessment_sessions`, `assessment_responses`, `assessment_scores`
  - 임상 기록 저장 구조

초기 구현에서는 런타임이 로컬 시드 데이터를 읽지만, 동일한 shape를 Supabase에 옮길 수 있도록 테이블 이름과 필드를 맞춰 두었습니다.

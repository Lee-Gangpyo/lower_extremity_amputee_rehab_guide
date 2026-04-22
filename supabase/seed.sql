insert into public.guide_parts (slug, label, title, description, accent, position)
values
  ('part-1', 'PART I', '근거중심재활프로그램과 기본훈련', '평가, 다차원평가, 홈재활 프로그램', 'from-brand via-brand-soft to-accent', 1),
  ('part-2', 'PART II', '의지무릎장치에 대한 이해와 훈련', '보행주기, 정렬, 모델별 특성, 양측 대퇴 절단 재활', 'from-brand-soft via-brand to-[#173a59]', 2),
  ('part-3', 'PART III', '별첨 및 임상 부록', '제조사별 이동성 등급, 임상지침 순서도, BLART', 'from-[#173a59] via-brand to-accent', 3)
on conflict (slug) do update
set
  label = excluded.label,
  title = excluded.title,
  description = excluded.description,
  accent = excluded.accent,
  position = excluded.position;

insert into public.assessment_templates (slug, title, description, page, scoring)
values
  ('amp', '절단환자 이동성 예측변수 (AMP)', 'K-Level과 의지 처방 근거를 제공하는 핵심 평가', 2, '{"method":"sum","label":"총점"}'::jsonb),
  ('nrs', '통증 측정 (NRS)', '절단단 통증과 환상통의 변화 추적', 14, '{"method":"average","label":"평균 통증점수"}'::jsonb),
  ('pogs', '의지보행관찰점수 (POGS)', '보행 보상 패턴을 관찰하는 점수체계', 43, '{"method":"sum","label":"총점"}'::jsonb),
  ('blart', 'BLART 점수', '고난도 케이스 이동성 추론용 부록 도구', 177, '{"method":"sum","label":"총점"}'::jsonb)
on conflict (slug) do update
set
  title = excluded.title,
  description = excluded.description,
  page = excluded.page,
  scoring = excluded.scoring;

insert into public.videos (slug, title, stage, audience, page, description)
values
  ('tt-stage1-warmup', '하퇴 1단계 준비운동', '1단계', '하퇴', 64, '워밍업 루틴'),
  ('tf-stage1-warmup', '대퇴 1단계 준비운동', '1단계', '대퇴', 69, '대퇴 절단자 초기 준비운동')
on conflict (slug) do update
set
  title = excluded.title,
  stage = excluded.stage,
  audience = excluded.audience,
  page = excluded.page,
  description = excluded.description;

insert into public.prosthetic_models (slug, name, manufacturer, category, page, activity_level, best_for)
values
  ('ottobock-3r80', 'Ottobock 3R80', 'Ottobock', '단축 굴곡제어', 113, '중·고강도 활동', '다양한 속도와 계단/경사로 훈련이 필요한 사용자'),
  ('ottobock-c-leg-4', 'Ottobock C-Leg 4', 'Ottobock', '전자제어식', 134, '중·고강도 활동', '지역사회 보행과 환경 변화가 많은 사용자'),
  ('blatchford-orion-3', 'Blatchford Orion 3', 'Blatchford', '전자제어식', 152, '중·고강도 활동', '계단, 경사, 실내외 전환이 잦은 사용자')
on conflict (slug) do update
set
  name = excluded.name,
  manufacturer = excluded.manufacturer,
  category = excluded.category,
  page = excluded.page,
  activity_level = excluded.activity_level,
  best_for = excluded.best_for;

create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('admin', 'clinician');
  end if;
end $$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'content_block_type') then
    create type public.content_block_type as enum (
      'rich_text',
      'table',
      'figure',
      'warning',
      'term_list',
      'video_card',
      'model_card',
      'checklist'
    );
  end if;
end $$;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.role_assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  role public.app_role not null,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.guide_parts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  label text not null,
  title text not null,
  description text not null,
  accent text,
  position integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.guide_sections (
  id uuid primary key default gen_random_uuid(),
  part_id uuid not null references public.guide_parts (id) on delete cascade,
  slug text not null,
  title text not null,
  page integer not null,
  summary text not null,
  tags text[] not null default '{}',
  position integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (part_id, slug)
);

create table if not exists public.content_blocks (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.guide_sections (id) on delete cascade,
  block_type public.content_block_type not null,
  title text,
  payload jsonb not null default '{}'::jsonb,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.figures (
  id uuid primary key default gen_random_uuid(),
  section_id uuid references public.guide_sections (id) on delete cascade,
  title text not null,
  caption text,
  reference text,
  image_url text,
  is_published boolean not null default true
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  stage text not null,
  audience text not null,
  page integer not null,
  description text not null,
  youtube_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.prosthetic_models (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  manufacturer text not null,
  category text not null,
  page integer not null,
  activity_level text not null,
  best_for text not null,
  features jsonb not null default '[]'::jsonb,
  training_focus jsonb not null default '[]'::jsonb,
  is_published boolean not null default true
);

create table if not exists public.glossary_terms (
  id uuid primary key default gen_random_uuid(),
  term text not null unique,
  description text not null,
  section_id uuid references public.guide_sections (id) on delete set null,
  is_published boolean not null default true
);

create table if not exists public.assessment_templates (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  page integer not null,
  scoring jsonb not null default '{}'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_sections (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references public.assessment_templates (id) on delete cascade,
  title text not null,
  position integer not null default 0
);

create table if not exists public.assessment_items (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references public.assessment_templates (id) on delete cascade,
  section_id uuid references public.assessment_sections (id) on delete set null,
  item_key text not null,
  label text not null,
  item_type text not null,
  meta jsonb not null default '{}'::jsonb,
  position integer not null default 0
);

create table if not exists public.assessment_rules (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references public.assessment_templates (id) on delete cascade,
  rule_kind text not null,
  config jsonb not null default '{}'::jsonb
);

create table if not exists public.patients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  amputation_level text not null,
  goal text,
  risk_label text,
  note text,
  created_by uuid not null references auth.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assessment_sessions (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  template_id uuid not null references public.assessment_templates (id),
  title text not null,
  status text not null default 'draft',
  note text,
  created_by uuid not null references auth.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assessment_responses (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.assessment_sessions (id) on delete cascade,
  item_key text not null,
  value jsonb not null default 'null'::jsonb,
  created_at timestamptz not null default now(),
  unique (session_id, item_key)
);

create table if not exists public.assessment_scores (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null unique references public.assessment_sessions (id) on delete cascade,
  score numeric,
  interpretation text,
  computed_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.role_assignments
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

create or replace function public.has_role(required_role public.app_role)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.role_assignments
    where user_id = auth.uid()
      and (role = required_role or role = 'admin')
  );
$$;

alter table public.profiles enable row level security;
alter table public.role_assignments enable row level security;
alter table public.guide_parts enable row level security;
alter table public.guide_sections enable row level security;
alter table public.content_blocks enable row level security;
alter table public.figures enable row level security;
alter table public.videos enable row level security;
alter table public.prosthetic_models enable row level security;
alter table public.glossary_terms enable row level security;
alter table public.assessment_templates enable row level security;
alter table public.assessment_sections enable row level security;
alter table public.assessment_items enable row level security;
alter table public.assessment_rules enable row level security;
alter table public.patients enable row level security;
alter table public.assessment_sessions enable row level security;
alter table public.assessment_responses enable row level security;
alter table public.assessment_scores enable row level security;

create policy "public can read published guide parts"
on public.guide_parts for select
using (is_published = true);

create policy "public can read published guide sections"
on public.guide_sections for select
using (is_published = true);

create policy "public can read content blocks"
on public.content_blocks for select
using (
  exists (
    select 1
    from public.guide_sections
    where guide_sections.id = content_blocks.section_id
      and guide_sections.is_published = true
  )
);

create policy "public can read published figures"
on public.figures for select
using (is_published = true);

create policy "public can read published videos"
on public.videos for select
using (is_published = true);

create policy "public can read published models"
on public.prosthetic_models for select
using (is_published = true);

create policy "public can read published glossary"
on public.glossary_terms for select
using (is_published = true);

create policy "public can read published assessment templates"
on public.assessment_templates for select
using (is_published = true);

create policy "public can read assessment sections"
on public.assessment_sections for select
using (
  exists (
    select 1
    from public.assessment_templates
    where assessment_templates.id = assessment_sections.template_id
      and assessment_templates.is_published = true
  )
);

create policy "public can read assessment items"
on public.assessment_items for select
using (
  exists (
    select 1
    from public.assessment_templates
    where assessment_templates.id = assessment_items.template_id
      and assessment_templates.is_published = true
  )
);

create policy "public can read assessment rules"
on public.assessment_rules for select
using (
  exists (
    select 1
    from public.assessment_templates
    where assessment_templates.id = assessment_rules.template_id
      and assessment_templates.is_published = true
  )
);

create policy "admin can manage guide parts"
on public.guide_parts for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage guide sections"
on public.guide_sections for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage content blocks"
on public.content_blocks for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage figures"
on public.figures for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage videos"
on public.videos for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage models"
on public.prosthetic_models for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage glossary"
on public.glossary_terms for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage assessment templates"
on public.assessment_templates for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage assessment sections"
on public.assessment_sections for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage assessment items"
on public.assessment_items for all
using (public.is_admin())
with check (public.is_admin());

create policy "admin can manage assessment rules"
on public.assessment_rules for all
using (public.is_admin())
with check (public.is_admin());

create policy "users can read own profile"
on public.profiles for select
using (auth.uid() = user_id or public.is_admin());

create policy "admin can manage role assignments"
on public.role_assignments for all
using (public.is_admin())
with check (public.is_admin());

create policy "clinicians can access patients"
on public.patients for all
using (public.has_role('clinician'))
with check (public.has_role('clinician'));

create policy "clinicians can access sessions"
on public.assessment_sessions for all
using (public.has_role('clinician'))
with check (public.has_role('clinician'));

create policy "clinicians can access responses"
on public.assessment_responses for all
using (public.has_role('clinician'))
with check (public.has_role('clinician'));

create policy "clinicians can access scores"
on public.assessment_scores for all
using (public.has_role('clinician'))
with check (public.has_role('clinician'));

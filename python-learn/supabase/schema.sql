-- ============================================================
-- 甘雨学 Python · Supabase Schema
-- 适用项目：python-learn（React + Vite + Supabase Auth + Postgres）
-- 部署方式：把整段贴到 Supabase 控制台 → SQL Editor → Run
-- ============================================================

-- 1. 用户档案（与 auth.users 1:1）
create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  username     text unique not null check (char_length(username) between 2 and 20),
  created_at   timestamptz not null default now(),
  last_login_at timestamptz
);

comment on table public.profiles is '用户档案：与 auth.users 一一对应，前端用 username 登录';

-- 2. 课程完成记录（细粒度）
create table if not exists public.lesson_completions (
  user_id       uuid not null references auth.users (id) on delete cascade,
  lesson_id     text not null,
  completed_at  timestamptz not null default now(),
  code_snapshot text,
  primary key (user_id, lesson_id)
);

create index if not exists lesson_completions_user_idx
  on public.lesson_completions (user_id);

comment on table public.lesson_completions is '每节课完成记录；code_snapshot 存最近一次通过的代码';

-- 3. 用户统计聚合（xp / streak / notes / goals / ...）
-- 用一张宽表 + JSONB 字段，避免 14+ 张表，跟原 localStorage shape 对齐
create table if not exists public.user_stats (
  user_id              uuid primary key references auth.users (id) on delete cascade,
  streak_days          int     not null default 0,
  last_learn_date      text,
  total_completed      int     not null default 0,
  xp                   int     not null default 0,
  level                int     not null default 1,
  points               int     not null default 0,
  achievements         jsonb   not null default '[]'::jsonb,
  milestones           jsonb   not null default '[]'::jsonb,
  daily_tasks          jsonb   not null default '{}'::jsonb,
  code_quality_scores  jsonb   not null default '{}'::jsonb,
  lesson_notes         jsonb   not null default '{}'::jsonb,
  learning_goals       jsonb   not null default '[]'::jsonb,
  weekly_reports       jsonb   not null default '{}'::jsonb,
  last_review_at       timestamptz,
  updated_at           timestamptz not null default now()
);

comment on table public.user_stats is '用户统计聚合：xp、level、连续天数、积分、成就/里程碑、笔记、目标、报告等';

-- ============================================================
-- RLS：每张表都开启行级安全
-- ============================================================
alter table public.profiles           enable row level security;
alter table public.lesson_completions  enable row level security;
alter table public.user_stats          enable row level security;

-- profiles：用户只能读写自己的
drop policy if exists "profiles_own" on public.profiles;
create policy "profiles_own" on public.profiles
  for all
  using  (auth.uid() = id)
  with check (auth.uid() = id);

-- lesson_completions：用户只能读写自己的
drop policy if exists "lesson_completions_own" on public.lesson_completions;
create policy "lesson_completions_own" on public.lesson_completions
  for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- user_stats：用户只能读写自己的
drop policy if exists "user_stats_own" on public.user_stats;
create policy "user_stats_own" on public.user_stats
  for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ============================================================
-- Trigger：auth.users 插入新用户时自动建 profile + user_stats
-- ============================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_username text;
begin
  -- 前端 signUp 时把 username 塞到 raw_user_meta_data
  v_username := coalesce(
    new.raw_user_meta_data ->> 'username',
    split_part(new.email, '@', 1)
  );

  insert into public.profiles (id, username)
  values (new.id, v_username)
  on conflict (id) do nothing;

  insert into public.user_stats (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- updated_at 自动维护
-- ============================================================
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists user_stats_touch on public.user_stats;
create trigger user_stats_touch
  before update on public.user_stats
  for each row execute function public.touch_updated_at();

-- ============================================================
-- 提示
-- ============================================================
-- 跑完本脚本后请到 Authentication → Providers → Email：
--   关闭 "Confirm email"（我们用 username + password，前端把 username
--   映射为 <username>@pzh-python-learn.com，不需要收验证邮件）
--   这样注册后立即可用，不会卡在 "等待验证" 状态。
--
-- 然后把 Project URL 和 anon key 填到 .env：
--   VITE_SUPABASE_URL=https://xxxxx.supabase.co
--   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...

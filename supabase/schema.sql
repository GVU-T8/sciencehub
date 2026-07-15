-- Run this once in the Supabase SQL Editor (Project -> SQL Editor -> New query).

create extension if not exists "pgcrypto";

create table if not exists experiments (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null check (category in ('化学', '物理', '生物', '地学', 'その他')),
  age_group text not null,
  video_url text not null,
  what_happens text not null,
  why_simple text not null,
  why_detailed text,
  materials text[] not null default '{}',
  safety_notes text[] not null default '{}',
  extension_ideas text[] not null default '{}',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  submitted_by_user_id text not null,
  submitted_by_name text,
  review_note text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists experiments_status_idx on experiments (status);
create index if not exists experiments_submitted_by_user_id_idx on experiments (submitted_by_user_id);

alter table experiments enable row level security;

-- Public (anon) clients may only ever read approved rows.
-- All writes and pending/rejected reads happen server-side via the service role key,
-- which bypasses RLS, so no other policies are needed.
create policy "Public can read approved experiments"
  on experiments
  for select
  to anon
  using (status = 'approved');

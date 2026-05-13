-- Phase 1 foundation schema for Clan Investment Careers.
-- Run in Supabase SQL editor during Phase 2, or convert into migrations.

create extension if not exists pgcrypto;

do $$
begin
  create type public.job_status as enum ('draft', 'published', 'unpublished');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.application_status as enum (
    'new',
    'reviewing',
    'shortlisted',
    'interview',
    'rejected'
  );
exception
  when duplicate_object then null;
end $$;

create table if not exists public.jobs (
  id text primary key,
  title text not null,
  department text not null,
  location text not null,
  type text not null,
  short_description text not null,
  full_description text not null,
  responsibilities text[] not null default '{}',
  requirements text[] not null default '{}',
  benefits text[] not null default '{}',
  status public.job_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id text not null,
  job_title text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  linkedin_url text,
  portfolio_url text,
  cover_letter text,
  cv_file_name text not null,
  cv_file_path text,
  status public.application_status not null default 'new',
  submitted_at timestamptz not null default now()
);

create index if not exists jobs_status_idx on public.jobs (status);
create index if not exists applications_status_idx on public.applications (status);
create index if not exists applications_job_id_idx on public.applications (job_id);
create index if not exists applications_submitted_at_idx on public.applications (submitted_at desc);

alter table public.jobs enable row level security;
alter table public.applications enable row level security;

-- Public website visitors can read only published jobs.
create policy "Allow public read access to published jobs"
on public.jobs
for select
to anon
using (status = 'published');

-- Public website visitors can submit applications.
-- Admin SELECT/UPDATE policies will be added with Supabase Auth in Phase 3.
create policy "Allow public application inserts"
on public.applications
for insert
to anon
with check (true);

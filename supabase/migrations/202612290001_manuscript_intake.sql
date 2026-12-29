-- OBRC manuscript intake, added safely to the existing shared Supabase project.
-- This migration creates only OBRC-prefixed storage resources and one OBRC-specific table.
create extension if not exists pgcrypto;

create table if not exists public.manuscript_submissions (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  title text not null check (char_length(title) between 8 and 300),
  abstract text not null check (char_length(abstract) between 50 and 10000),
  article_type text not null check (article_type in ('Original Research','Review','Scoping Review','Systematic Review','Case Report','Short Communication','Other')),
  corresponding_author text not null check (char_length(corresponding_author) between 2 and 160),
  author_email text not null,
  affiliation text not null,
  coauthors text not null default '',
  declarations_confirmed boolean not null default false check (declarations_confirmed = true),
  originality_confirmed boolean not null default false check (originality_confirmed = true),
  file_path text not null,
  file_name text not null,
  status text not null default 'received' check (status in ('received','initial_screening','revision_requested','under_review','accepted','rejected','withdrawn')),
  submitted_at timestamptz not null default now()
);

create index if not exists manuscript_submissions_submitted_at_idx
  on public.manuscript_submissions (submitted_at desc);
create index if not exists manuscript_submissions_email_idx
  on public.manuscript_submissions (lower(author_email));

alter table public.manuscript_submissions enable row level security;
revoke all on public.manuscript_submissions from anon, authenticated;
grant select, insert, update, delete on public.manuscript_submissions to service_role;

-- Private bucket; the server route uploads with the server-only service-role key.
-- No public storage policies are created.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'obrc-manuscripts',
  'obrc-manuscripts',
  false,
  20971520,
  array['application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
on conflict (id) do update set
  public = false,
  file_size_limit = 20971520,
  allowed_mime_types = excluded.allowed_mime_types;

-- Intentionally no anon/authenticated SELECT, INSERT, UPDATE or DELETE policy.

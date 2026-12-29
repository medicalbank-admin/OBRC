-- OBRC manuscript intake: private manuscripts, insert-only public intake.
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
grant insert on public.manuscript_submissions to anon, authenticated;

drop policy if exists "Public may submit manuscripts" on public.manuscript_submissions;
create policy "Public may submit manuscripts"
  on public.manuscript_submissions for insert to anon, authenticated
  with check (
    declarations_confirmed = true
    and originality_confirmed = true
    and status = 'received'
    and file_path like 'incoming/%'
  );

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

drop policy if exists "Public may upload manuscript files" on storage.objects;
create policy "Public may upload manuscript files"
  on storage.objects for insert to anon, authenticated
  with check (
    bucket_id = 'obrc-manuscripts'
    and name like 'incoming/%'
  );

-- No public SELECT, UPDATE or DELETE policy is created for submissions or files.

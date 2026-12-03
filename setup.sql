-- RaminSTUDY / StudyNest Supabase setup
-- Run this entire file once in Supabase → SQL Editor → New query.
-- It creates public read access and admin-only write access using Row Level Security.

begin;

create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  site_name text not null default 'RaminSTUDY',
  hero_eyebrow text not null default 'Your free study library',
  hero_title text not null default 'Study materials that ',
  hero_highlight text not null default 'make sense.',
  hero_description text not null default 'Clear notes, focused revision guides and useful practice material for Classes 6–12. Find what you need and learn at your own pace.',
  subjects_title text not null default 'What do you want to learn today?',
  library_title text not null default 'Find your next study sheet.',
  footer_tagline text not null default 'Friendly study materials for curious students. Learn clearly, practise confidently.',
  primary_color text not null default '#123c34' check (primary_color ~ '^#[0-9A-Fa-f]{6}$'),
  secondary_color text not null default '#176b57' check (secondary_color ~ '^#[0-9A-Fa-f]{6}$'),
  accent_color text not null default '#dff38b' check (accent_color ~ '^#[0-9A-Fa-f]{6}$'),
  show_study_plan boolean not null default true,
  show_subjects boolean not null default true,
  show_method boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 1 and 80),
  icon text not null default 'book' check (icon in ('book', 'math', 'flask', 'language', 'globe', 'code', 'spark')),
  color text not null default '#e3efe8' check (color ~ '^#[0-9A-Fa-f]{6}$'),
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete restrict,
  title text not null check (char_length(title) between 1 and 180),
  class_level integer not null check (class_level between 6 and 12),
  type text not null default 'Notes' check (type in ('Notes', 'Practice', 'Revision')),
  time text not null default '10 min read',
  description text not null default '',
  intro text not null default '',
  points jsonb not null default '[]'::jsonb check (jsonb_typeof(points) = 'array'),
  example text not null default '',
  tip text not null default '',
  pdf_path text,
  pdf_name text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

create index if not exists materials_subject_id_idx on public.materials(subject_id);
create index if not exists materials_published_idx on public.materials(published);

-- This function checks the private admin allowlist. It never exposes that list publicly.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists site_settings_updated_at on public.site_settings;
create trigger site_settings_updated_at before update on public.site_settings
for each row execute function public.set_updated_at();

drop trigger if exists materials_updated_at on public.materials;
create trigger materials_updated_at before update on public.materials
for each row execute function public.set_updated_at();

alter table public.site_settings enable row level security;
alter table public.subjects enable row level security;
alter table public.materials enable row level security;
alter table public.admin_users enable row level security;

-- Website settings: everyone can read; only an approved admin can change them.
drop policy if exists "Public settings read" on public.site_settings;
create policy "Public settings read" on public.site_settings
for select to anon, authenticated using (true);

drop policy if exists "Admins insert settings" on public.site_settings;
create policy "Admins insert settings" on public.site_settings
for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins update settings" on public.site_settings;
create policy "Admins update settings" on public.site_settings
for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- Subjects: publicly readable, admin-managed.
drop policy if exists "Public subjects read" on public.subjects;
create policy "Public subjects read" on public.subjects
for select to anon, authenticated using (true);

drop policy if exists "Admins insert subjects" on public.subjects;
create policy "Admins insert subjects" on public.subjects
for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins update subjects" on public.subjects;
create policy "Admins update subjects" on public.subjects
for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins delete subjects" on public.subjects;
create policy "Admins delete subjects" on public.subjects
for delete to authenticated using (public.is_admin());

-- Materials: visitors see published rows only. Admins can also see and manage drafts.
drop policy if exists "Published materials read" on public.materials;
create policy "Published materials read" on public.materials
for select to anon, authenticated using (published or public.is_admin());

drop policy if exists "Admins insert materials" on public.materials;
create policy "Admins insert materials" on public.materials
for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins update materials" on public.materials;
create policy "Admins update materials" on public.materials
for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins delete materials" on public.materials;
create policy "Admins delete materials" on public.materials
for delete to authenticated using (public.is_admin());

-- A signed-in user can confirm only whether their own account is an admin.
drop policy if exists "Read own admin record" on public.admin_users;
create policy "Read own admin record" on public.admin_users
for select to authenticated using (auth.uid() = user_id);

-- Explicit privileges; Row Level Security still restricts what each role can do.
grant select on public.site_settings, public.subjects, public.materials to anon;
grant select on public.site_settings, public.subjects, public.materials to authenticated;
grant insert, update, delete on public.site_settings, public.subjects, public.materials to authenticated;
grant select on public.admin_users to authenticated;

-- Public study PDFs, with uploads and changes restricted to admins.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('materials', 'materials', true, 10485760, array['application/pdf'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public PDFs are downloadable" on storage.objects;
create policy "Public PDFs are downloadable" on storage.objects
for select to anon, authenticated using (bucket_id = 'materials');

drop policy if exists "Admins upload PDFs" on storage.objects;
create policy "Admins upload PDFs" on storage.objects
for insert to authenticated with check (bucket_id = 'materials' and public.is_admin());

drop policy if exists "Admins update PDFs" on storage.objects;
create policy "Admins update PDFs" on storage.objects
for update to authenticated
using (bucket_id = 'materials' and public.is_admin())
with check (bucket_id = 'materials' and public.is_admin());

drop policy if exists "Admins delete PDFs" on storage.objects;
create policy "Admins delete PDFs" on storage.objects
for delete to authenticated using (bucket_id = 'materials' and public.is_admin());

-- Default website content and subject sections.
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

insert into public.subjects (name, icon, color, position) values
  ('Mathematics', 'math', '#dff38b', 1),
  ('Science', 'flask', '#ffcdb8', 2),
  ('English', 'language', '#f2cc68', 3),
  ('Social Science', 'globe', '#cfe2f4', 4),
  ('Computer Science', 'code', '#ded7f2', 5)
on conflict (name) do nothing;

commit;

-- IMPORTANT: After creating your admin user in Authentication → Users, run this
-- separately in SQL Editor, replacing the email with the exact admin email:
--
-- insert into public.admin_users (user_id, email)
-- select id, email from auth.users where email = 'your-email@example.com'
-- on conflict (user_id) do nothing;

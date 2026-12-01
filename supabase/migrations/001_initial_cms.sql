-- Portfolio CMS Schema & Least-Privilege Row-Level Security (RLS)
-- Run in Supabase SQL Editor. Ensure public registration is DISABLED in Supabase Auth settings.

create extension if not exists "pgcrypto";

-- 1. Admin allowlist helper (uses JWT app_metadata.role = 'admin')
-- Bootstrap your admin user in Supabase SQL Editor after creating the account:
--   update auth.users
--   set raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
--   where email = 'your-admin-email@example.com';
-- App middleware & Server Actions also enforce ADMIN_EMAIL + app_metadata.role = 'admin'.
create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin',
    false
  );
$$;

-- 2. Profile / About / Homepage / Contact singleton table
create table if not exists public.site_profile (
  id text primary key default 'singleton' check (id = 'singleton'),
  name text not null default 'Syed Mutaib',
  headline text not null default 'Building software, AI tools & digital products',
  intro text not null default '',
  about_heading text not null default 'The journey so far',
  about_body text not null default '',
  featured_project_slug text default 'localfit',
  featured_website_id uuid null,
  show_websites_section boolean not null default true,
  show_experiments_section boolean not null default true,
  whatsapp_url text null,
  whatsapp_display text null,
  instagram_url text null,
  instagram_display text null,
  contact_email text null,
  updated_at timestamptz not null default now()
);

-- 3. Projects table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text not null,
  detailed_description text not null default '',
  category text not null default 'Software',
  tags text[] not null default '{}',
  status text not null default 'In progress',
  date_label text not null default 'Date pending',
  cover_image_url text null,
  gallery_urls text[] not null default '{}',
  tech_stack text[] not null default '{}',
  live_url text null,
  github_url text null,
  problem_text text not null default '',
  approach_text text not null default '',
  challenges_text text not null default '',
  limitations_text text not null default '',
  is_featured boolean not null default false,
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Websites table
create table if not exists public.websites (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  context text null,
  preview_image_url text null,
  live_url text null,
  tech_stack text[] not null default '{}',
  is_featured boolean not null default false,
  display_order integer not null default 0,
  is_visible boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Experiments table
create table if not exists public.experiments (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null default 'Technical exploration',
  description text not null,
  status text not null default 'Prototype',
  live_url text null,
  repo_url text null,
  tech_stack text[] not null default '{}',
  display_order integer not null default 0,
  is_visible boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Skills table
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'General',
  icon_name text null,
  description text null,
  proficiency_label text null,
  display_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable RLS on all tables
alter table public.site_profile enable row level security;
alter table public.projects enable row level security;
alter table public.websites enable row level security;
alter table public.experiments enable row level security;
alter table public.skills enable row level security;

-- Public read policies (least privilege: only published/visible rows)
create policy "Public read site_profile"
  on public.site_profile for select
  using (true);

create policy "Public read published projects"
  on public.projects for select
  using (is_published = true);

create policy "Public read visible websites"
  on public.websites for select
  using (is_visible = true);

create policy "Public read visible experiments"
  on public.experiments for select
  using (is_visible = true);

create policy "Public read visible skills"
  on public.skills for select
  using (is_visible = true);

-- Admin full-access policies (requires app_metadata.role = 'admin')
create policy "Admin all site_profile"
  on public.site_profile for all
  using (public.is_portfolio_admin())
  with check (public.is_portfolio_admin());

create policy "Admin all projects"
  on public.projects for all
  using (public.is_portfolio_admin())
  with check (public.is_portfolio_admin());

create policy "Admin all websites"
  on public.websites for all
  using (public.is_portfolio_admin())
  with check (public.is_portfolio_admin());

create policy "Admin all experiments"
  on public.experiments for all
  using (public.is_portfolio_admin())
  with check (public.is_portfolio_admin());

create policy "Admin all skills"
  on public.skills for all
  using (public.is_portfolio_admin())
  with check (public.is_portfolio_admin());

-- Storage bucket for portfolio media (public read, admin-only write/delete)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;

create policy "Public read portfolio-media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

create policy "Admin insert portfolio-media"
  on storage.objects for insert
  with check (bucket_id = 'portfolio-media' and public.is_portfolio_admin());

create policy "Admin update portfolio-media"
  on storage.objects for update
  using (bucket_id = 'portfolio-media' and public.is_portfolio_admin());

create policy "Admin delete portfolio-media"
  on storage.objects for delete
  using (bucket_id = 'portfolio-media' and public.is_portfolio_admin());

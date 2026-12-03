-- =============================================================================
-- SiteForge AI - Initial Supabase / PostgreSQL schema
-- =============================================================================
-- Run this migration in your Supabase SQL editor (or via the Supabase CLI).
-- It creates all application tables, indexes, foreign keys, triggers and
-- Row Level Security (RLS) policies.
-- =============================================================================

-- profiles -------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  avatar_url text,
  created_at timestamptz not null default now()
);

-- projects -------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  description text,
  website_schema jsonb not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- project_versions -----------------------------------------------------------
create table if not exists public.project_versions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  version_number integer not null,
  website_schema jsonb not null,
  created_at timestamptz not null default now(),
  unique (project_id, version_number)
);

-- published_sites ------------------------------------------------------------
create table if not exists public.published_sites (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,60}$'),
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- usage_credits --------------------------------------------------------------
create table if not exists public.usage_credits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  credits integer not null default 2 check (credits >= 0),
  updated_at timestamptz not null default now()
);

-- subscriptions --------------------------------------------------------------
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'pro', 'business')),
  status text not null default 'inactive' check (status in ('active', 'canceled', 'past_due', 'inactive')),
  expires_at timestamptz,
  updated_at timestamptz not null default now()
);

-- =============================================================================
-- Indexes
-- =============================================================================
create index if not exists idx_projects_user_id on public.projects(user_id);
create index if not exists idx_projects_updated_at on public.projects(updated_at desc);
create index if not exists idx_project_versions_project_id on public.project_versions(project_id);
create index if not exists idx_published_sites_user_id on public.published_sites(user_id);
create index if not exists idx_published_sites_slug on public.published_sites(slug);
create index if not exists idx_usage_credits_user_id on public.usage_credits(user_id);

-- =============================================================================
-- updated_at trigger
-- =============================================================================
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists trg_credits_updated_at on public.usage_credits;
create trigger trg_credits_updated_at before update on public.usage_credits
  for each row execute function public.set_updated_at();

-- =============================================================================
-- New user provisioning (profile + free credits + free subscription)
-- =============================================================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email,
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;

  insert into public.usage_credits (user_id, credits)
  values (new.id, 2)
  on conflict (user_id) do nothing;

  insert into public.subscriptions (user_id, plan, status)
  values (new.id, 'free', 'active')
  on conflict (user_id) do nothing;

  return new;
end;
$$ language plpgsql security definer set search_path = public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- =============================================================================
-- Atomic credit spend (prevents double-spending / race conditions)
-- =============================================================================
create or replace function public.spend_credit(p_user_id uuid, p_amount integer default 1)
returns boolean as $$
declare
  v_credits integer;
begin
  select credits into v_credits from public.usage_credits
    where user_id = p_user_id for update;
  if v_credits is null or v_credits < p_amount then
    return false;
  end if;
  update public.usage_credits set credits = credits - p_amount
    where user_id = p_user_id;
  return true;
end;
$$ language plpgsql security definer set search_path = public;

-- =============================================================================
-- Row Level Security
-- =============================================================================
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_versions enable row level security;
alter table public.published_sites enable row level security;
alter table public.usage_credits enable row level security;
alter table public.subscriptions enable row level security;

-- profiles: users can read/update only their own profile
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- projects: full CRUD restricted to owner
create policy "projects_select_own" on public.projects
  for select using (auth.uid() = user_id);
create policy "projects_insert_own" on public.projects
  for insert with check (auth.uid() = user_id);
create policy "projects_update_own" on public.projects
  for update using (auth.uid() = user_id);
create policy "projects_delete_own" on public.projects
  for delete using (auth.uid() = user_id);

-- project_versions: readable/writable only via owned projects
create policy "versions_select_own" on public.project_versions
  for select using (
    exists (select 1 from public.projects p
            where p.id = project_id and p.user_id = auth.uid())
  );
create policy "versions_insert_own" on public.project_versions
  for insert with check (
    exists (select 1 from public.projects p
            where p.id = project_id and p.user_id = auth.uid())
  );

-- published_sites: owners manage; public can read published sites
create policy "published_select_public" on public.published_sites
  for select using (published = true or auth.uid() = user_id);
create policy "published_insert_own" on public.published_sites
  for insert with check (auth.uid() = user_id);
create policy "published_update_own" on public.published_sites
  for update using (auth.uid() = user_id);
create policy "published_delete_own" on public.published_sites
  for delete using (auth.uid() = user_id);

-- usage_credits / subscriptions: read only by owner
create policy "credits_select_own" on public.usage_credits
  for select using (auth.uid() = user_id);
create policy "subscriptions_select_own" on public.subscriptions
  for select using (auth.uid() = user_id);

-- =============================================================================
-- Grants
-- =============================================================================
grant usage on schema public to authenticated, anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on public.published_sites to anon;
grant execute on function public.spend_credit(uuid, integer) to authenticated;

-- Public, read-only portfolio content. Edit it in Supabase Studio.
-- Localized columns are jsonb: {"en": ..., "vi": ...}.

create domain localized as jsonb
  check (value ? 'en' and value ? 'vi');

create function set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table profile (
  id boolean primary key default true check (id),
  name localized not null,
  role localized not null,
  tagline localized not null,
  about_title localized not null,
  about_body localized not null,
  about_tags localized not null,
  role_intro localized not null,
  meta_title localized not null,
  meta_description localized not null,
  keywords text[] not null default '{}',
  email text not null,
  phone text not null,
  location text not null,
  linkedin_url text not null,
  cv_path text,
  avatar_path text not null,
  og_image_path text not null,
  icon_path text not null,
  education_background_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on column profile.cv_path is 'Object path in the storage bucket "portfolio"';

create table experiences (
  id text primary key,
  sort_order int not null default 0,
  company_name text not null,
  company_tagline localized not null,
  started_at timestamptz not null,
  ended_at timestamptz,
  tech_tags jsonb not null default '[]' check (jsonb_typeof(tech_tags) = 'array'),
  metrics jsonb not null default '[]' check (jsonb_typeof(metrics) = 'array'),
  images text[] not null default '{}',
  title localized not null,
  subtitle localized not null,
  problem localized not null,
  solution localized not null,
  result localized not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table skill_categories (
  id text primary key,
  sort_order int not null default 0,
  icon text not null check (icon in ('code', 'database', 'palette', 'server', 'wrench')),
  title localized not null,
  description localized not null,
  skills jsonb not null default '[]' check (jsonb_typeof(skills) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table education (
  id text primary key,
  sort_order int not null default 0,
  institution text not null,
  degree localized not null,
  start_year int not null,
  end_year int not null,
  logo_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$
declare
  table_name text;
begin
  foreach table_name in array array['profile', 'experiences', 'skill_categories', 'education'] loop
    execute format('alter table %I enable row level security', table_name);
    execute format('create policy public_read on %I for select to anon, authenticated using (true)', table_name);
    execute format('revoke all on %I from anon, authenticated', table_name);
    execute format('grant select on %I to anon, authenticated', table_name);
    execute format('grant all on %I to service_role', table_name);
    execute format('create trigger set_updated_at before update on %I for each row execute function set_updated_at()', table_name);
  end loop;
end;
$$;

insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

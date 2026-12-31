-- Content of the redesigned page. Only adds columns and a table, so the
-- previous version of the app keeps working on this schema.

alter table profile
  add column is_open_to_work boolean not null default false,
  add column github_url text,
  add column key_figures jsonb not null default '[]' check (jsonb_typeof(key_figures) = 'array');
comment on column profile.key_figures is '[{icon, value, label: {en, vi}}], the first one is shown large';

alter table experiences
  add column summary localized,
  add column highlights jsonb not null default '[]' check (jsonb_typeof(highlights) = 'array');
comment on column experiences.summary is 'One sentence; the page shows the subtitle when it is empty';
comment on column experiences.highlights is '[{icon, text: {en, vi}}]';

alter table education
  add column name localized,
  add column note text;
comment on column education.name is 'Localized school name; the page shows institution when it is empty';
comment on column education.note is 'One extra line, e.g. an English certificate';

alter table skill_categories
  drop constraint skill_categories_icon_check,
  add constraint skill_categories_icon_check
    check (icon in ('code', 'database', 'flask', 'palette', 'server', 'wrench'));

-- Work outside the employer: for a client, or personal.
create table projects (
  id text primary key,
  sort_order int not null default 0,
  kind text not null check (kind in ('client', 'personal')),
  status text not null check (status in ('in_development', 'launched')),
  name text not null,
  subtitle localized,
  summary localized not null,
  started_at timestamptz,
  ended_at timestamptz,
  logo_path text,
  images text[] not null default '{}',
  highlights jsonb not null default '[]' check (jsonb_typeof(highlights) = 'array'),
  tech_tags jsonb not null default '[]' check (jsonb_typeof(tech_tags) = 'array'),
  system_layers jsonb not null default '[]' check (jsonb_typeof(system_layers) = 'array'),
  problem localized,
  solution localized,
  result localized,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by bigint not null default 0 constraint fk_projects_created_by_to_users references users (id),
  updated_by bigint not null default 0 constraint fk_projects_updated_by_to_users references users (id)
);
comment on column projects.logo_path is 'Object path in the storage bucket "portfolio"';
comment on column projects.system_layers is '[{title: {en, vi}, nodes: [{icon, name: {en, vi}, tech: {name, icon}}]}], in request order';

alter table projects enable row level security;
create policy public_read on projects for select to anon, authenticated using (true);
revoke all on projects from anon, authenticated;
grant select on projects to anon, authenticated;
grant all on projects to service_role;
create trigger set_updated_at before update on projects
  for each row execute function set_updated_at();

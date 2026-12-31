-- JDs sent through the contact form. Only the Edge Function `submit-inquiry` writes here.

create table recruiter_inquiries (
  id uuid primary key,
  sender_name text not null,
  company_name text not null,
  email text not null,
  role_title text not null,
  work_mode text check (work_mode in ('on_site', 'hybrid', 'remote')),
  compensation text,
  message text not null,
  jd_file_path text,
  email_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by bigint not null default 0 constraint fk_recruiter_inquiries_created_by_to_users references users (id),
  updated_by bigint not null default 0 constraint fk_recruiter_inquiries_updated_by_to_users references users (id)
);
comment on column recruiter_inquiries.jd_file_path is 'Object path in the private storage bucket "jd-attachments"';
comment on column recruiter_inquiries.email_sent_at is 'When the owner was notified; null means the email failed';

-- Personal data. An insert policy for anon would let anyone skip the bot check
-- by calling the REST API with the publishable key.
alter table recruiter_inquiries enable row level security;
revoke all on recruiter_inquiries from anon, authenticated;
grant all on recruiter_inquiries to service_role;
create trigger set_updated_at before update on recruiter_inquiries
  for each row execute function set_updated_at();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'jd-attachments', 'jd-attachments', false, 5242880,
  array['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
on conflict (id) do nothing;

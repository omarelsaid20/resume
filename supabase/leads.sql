-- Run this once in the Supabase SQL editor.
-- The chat agent's `captureLead` tool writes here through the service-role key.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text,
  role text,
  message text,
  source text default 'portfolio-chat'
);

-- No policies are defined on purpose: the service-role key used by the API route
-- bypasses RLS, while the anon/public key gets no access at all.
alter table public.leads enable row level security;

create index if not exists leads_created_at_idx on public.leads (created_at desc);

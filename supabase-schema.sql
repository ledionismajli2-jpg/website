-- DADA Art Gallery: persistent JSONB state table
-- Run this once in Supabase Dashboard -> SQL Editor -> New query.

create table if not exists public.dada_gallery_state (
  id integer primary key check (id = 1),
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.dada_gallery_state enable row level security;

-- The application accesses this table only from its Node.js backend
-- using the Supabase service_role key. Never expose that key in frontend code.

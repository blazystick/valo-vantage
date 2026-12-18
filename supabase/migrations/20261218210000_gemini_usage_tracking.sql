create table if not exists public.gemini_usage_events (
  id bigint generated always as identity primary key,
  model text not null,
  usage_type text not null check (usage_type in ('chat', 'analysis')),
  label text not null default '',
  created_at timestamptz not null default statement_timestamp()
);

create index if not exists gemini_usage_events_created_at_idx
  on public.gemini_usage_events (created_at desc);
create index if not exists gemini_usage_events_model_created_at_idx
  on public.gemini_usage_events (model, created_at desc);

alter table public.gemini_usage_events enable row level security;
revoke all on table public.gemini_usage_events from anon, authenticated;
grant all on table public.gemini_usage_events to service_role;

comment on table public.gemini_usage_events is
  'Server-side successful Gemini request events used for VANTAGE admin usage estimates.';

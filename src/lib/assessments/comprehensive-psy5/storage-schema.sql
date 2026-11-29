-- Staged schema only. Generate a migration after development validation.
begin;
create table public.psy5_purchases (
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id text primary key check (session_id ~ '^cs_(test|live)_[A-Za-z0-9]+$'),
  created_at timestamptz not null default now(),
  unique (user_id, session_id)
);
create index psy5_purchases_user_idx on public.psy5_purchases(user_id);
create table public.psy5_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id text not null,
  foreign key (user_id, session_id) references public.psy5_purchases(user_id, session_id) on delete cascade,
  instrument_version text not null default 'CAT-PD-SF v1.1',
  revision integer not null default 1 check (revision > 0),
  page_index integer not null default 0 check (page_index between 0 and 11),
  responses jsonb not null default '{}'::jsonb check (jsonb_typeof(responses) = 'object'),
  started_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  submitted_at timestamptz,
  result jsonb,
  check ((submitted_at is null and result is null) or (submitted_at is not null and result is not null))
);
create unique index psy5_active_attempt_idx on public.psy5_attempts(user_id, session_id) where submitted_at is null;
create index psy5_attempts_user_idx on public.psy5_attempts(user_id);
alter table public.psy5_purchases enable row level security;
alter table public.psy5_attempts enable row level security;
revoke all on public.psy5_purchases, public.psy5_attempts from public, anon, authenticated;
grant select, insert, update, delete on public.psy5_purchases, public.psy5_attempts to service_role;
commit;

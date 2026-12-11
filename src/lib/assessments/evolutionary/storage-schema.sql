-- Staged schema; apply in isolated development before production.
begin;
create table public.evolutionary_attempts (
 user_id uuid primary key references auth.users(id) on delete cascade,
 instrument_version text not null default 'evolutionary-v1',
 revision integer not null default 1 check (revision > 0),
 page_index integer not null default 0 check (page_index between 0 and 11),
 responses jsonb not null default '{}'::jsonb check (jsonb_typeof(responses) = 'object'),
 updated_at timestamptz not null default now(),
 submitted_at timestamptz,
 result jsonb,
 check ((submitted_at is null) = (result is null))
);
create table public.evolutionary_purchases (
 session_id text primary key check (session_id ~ '^cs_(test|live)_[A-Za-z0-9]+$'),
 user_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
create table public.evolutionary_pending_checkouts (
 session_id text primary key check (session_id ~ '^cs_(test|live)_[A-Za-z0-9]+$'),
 user_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
create index evolutionary_purchases_user_idx on public.evolutionary_purchases(user_id);
create index evolutionary_pending_user_idx on public.evolutionary_pending_checkouts(user_id);
alter table public.evolutionary_attempts enable row level security;
alter table public.evolutionary_purchases enable row level security;
alter table public.evolutionary_pending_checkouts enable row level security;
revoke all on public.evolutionary_attempts, public.evolutionary_purchases, public.evolutionary_pending_checkouts from public, anon, authenticated;
grant select, insert, update, delete on public.evolutionary_attempts, public.evolutionary_purchases, public.evolutionary_pending_checkouts to service_role;
commit;

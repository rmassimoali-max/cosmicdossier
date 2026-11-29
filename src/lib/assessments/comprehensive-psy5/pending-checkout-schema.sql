-- Apply separately after the initial inventory schema.
begin;
create table public.psy5_pending_checkouts (
  session_id text primary key check (session_id ~ '^cs_(test|live)_[A-Za-z0-9]+$'),
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index psy5_pending_checkouts_user_idx on public.psy5_pending_checkouts(user_id);
alter table public.psy5_pending_checkouts enable row level security;
revoke all on public.psy5_pending_checkouts from public, anon, authenticated;
grant select, insert, delete on public.psy5_pending_checkouts to service_role;
commit;

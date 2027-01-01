-- One private, versioned Dossier per account. Derived charts, reports and
-- purchased inventory results remain outside this table.
create table if not exists public.dossier_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object' and pg_column_size(state) <= 262144),
  revision integer not null default 1 check (revision > 0),
  updated_at timestamptz not null default now()
);
alter table public.dossier_state enable row level security;
revoke all on public.dossier_state from anon, authenticated;
grant select, insert, update on public.dossier_state to authenticated;
create policy dossier_state_select_own on public.dossier_state for select to authenticated
  using ((select auth.uid()) = user_id);
create policy dossier_state_insert_own on public.dossier_state for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy dossier_state_update_own on public.dossier_state for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Staged schema for account-level Dossier access.
-- Checkout records do not independently prove payment.

begin;

create table public.dossier_access_checkouts (
  session_id text primary key
    check (session_id ~ '^cs_(test|live)_[A-Za-z0-9]+$'),

  user_id uuid not null
    references auth.users(id) on delete cascade,

  product text not null
    check (product in ('dossier', 'complete-pass')),

  source text not null
    check (source in ('account_checkout', 'legacy_claim')),

  expected_subtotal_cents integer not null,

  created_at timestamptz not null default now(),
  fulfilled_at timestamptz,

  check (
    (product = 'dossier' and expected_subtotal_cents = 400)
    or
    (
      product = 'complete-pass'
      and expected_subtotal_cents between 1 and 1000
    )
  ),

  check (
    source <> 'legacy_claim' or product = 'dossier'
  )
);

create index dossier_access_checkouts_user_idx
  on public.dossier_access_checkouts(user_id);

alter table public.dossier_access_checkouts
  enable row level security;

revoke all on public.dossier_access_checkouts
  from public, anon, authenticated, service_role;

grant select, insert on public.dossier_access_checkouts
  to service_role;

grant update (fulfilled_at)
  on public.dossier_access_checkouts
  to service_role;

commit;

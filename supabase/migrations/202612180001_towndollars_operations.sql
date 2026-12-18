-- Private operator records. Keep this schema outside Supabase's exposed schemas.
-- Fail if the name is already taken, leaving the existing schema untouched.
create schema towndollars;
revoke all on schema towndollars from public, anon, authenticated, service_role;

-- Local dates are inclusive in West Hartford. Never infer availability from expiry.
create table towndollars.service_terms (
  effective_on date primary key,
  closed_through date not null,
  refund_by_if_no_offer date not null,
  deposit_percent smallint not null check (deposit_percent = 50),
  first_offer_priority boolean not null check (first_offer_priority),
  full_refund_to_original_method boolean not null check (full_refund_to_original_method),
  checkout_enabled boolean not null default false check (not checkout_enabled),
  check (effective_on <= closed_through and closed_through < refund_by_if_no_offer)
);

-- Keep prior versions. Prices are US cents. A half cent rounds up on the
-- proposed deposit and down on the balance so both always sum to the price.
create table towndollars.packages (
  effective_on date not null references towndollars.service_terms (effective_on),
  package_code text not null check (package_code in ('evaluation', 'proposal', 'consult')),
  package_name text not null,
  price_cents integer not null check (price_cents between 1 and 99999999),
  deposit_cents integer generated always as ((price_cents + 1) / 2) stored,
  balance_cents integer generated always as (price_cents / 2) stored,
  primary key (effective_on, package_code)
);

-- Empty until a separately approved release. Only the random case ID may link
-- to the CRM. There is deliberately no disclosure ID, contact or free-text field.
create table towndollars.cases (
  case_id uuid primary key default gen_random_uuid(),
  effective_on date not null,
  package_code text not null,
  status text not null default 'pending' check (status in
    ('pending', 'offered', 'accepted', 'declined', 'refund_due', 'refund_initiated', 'closed')),
  created_at timestamptz not null default now(),
  first_offered_at timestamptz,
  refund_initiated_at timestamptz,
  closed_at timestamptz,
  foreign key (effective_on, package_code)
    references towndollars.packages (effective_on, package_code),
  check (status not in ('offered', 'accepted', 'declined') or first_offered_at is not null),
  check (status <> 'refund_initiated' or refund_initiated_at is not null),
  check ((status = 'closed') = (closed_at is not null)),
  check (first_offered_at >= created_at and refund_initiated_at >= created_at and closed_at >= created_at),
  check (closed_at >= first_offered_at and closed_at >= refund_initiated_at)
);

-- No client policies or grants. Owner-only administration.
alter table towndollars.service_terms enable row level security;
alter table towndollars.packages enable row level security;
alter table towndollars.cases enable row level security;
revoke all on all tables in schema towndollars from public, anon, authenticated, service_role;

insert into towndollars.service_terms
  (effective_on, closed_through, refund_by_if_no_offer, deposit_percent,
   first_offer_priority, full_refund_to_original_method, checkout_enabled)
values ('2026-12-18', '2026-12-31', '2027-01-15', 50, true, true, false);

insert into towndollars.packages (effective_on, package_code, package_name, price_cents)
values
  ('2026-12-18', 'evaluation', 'Evaluation', 4999),
  ('2026-12-18', 'proposal', 'Simple appeal proposal', 9999),
  ('2026-12-18', 'consult', 'In-depth review', 29900);

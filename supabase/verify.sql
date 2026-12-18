-- Run as the project operator. Expect three rows, zero initial cases, RLS on,
-- no client access, and no checkout. This query never returns case IDs.
with access_check as (
  select count(*) = 3 and bool_and(c.relrowsecurity) as all_tables_protected,
         bool_or(
           has_schema_privilege('anon', n.oid, 'USAGE,CREATE') or
           has_schema_privilege('authenticated', n.oid, 'USAGE,CREATE') or
           has_table_privilege('anon', c.oid, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') or
           has_table_privilege('authenticated', c.oid, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
         ) as client_access
  from pg_catalog.pg_class c
  join pg_catalog.pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'towndollars' and c.relkind = 'r'
)
select p.package_code, p.price_cents, p.deposit_cents, p.balance_cents,
       p.deposit_cents + p.balance_cents = p.price_cents as price_reconciled,
       t.effective_on, t.closed_through, t.refund_by_if_no_offer,
       t.deposit_percent, t.first_offer_priority, t.full_refund_to_original_method,
       t.checkout_enabled, a.all_tables_protected, a.client_access,
       (select count(*) from towndollars.cases) as case_count
from towndollars.packages p
join towndollars.service_terms t using (effective_on)
cross join access_check a
where p.effective_on = '2026-12-18'
order by p.price_cents;

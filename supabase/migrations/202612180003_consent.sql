alter table towndollars.openings add column consent_version text not null default 'opening-1', add column is_test boolean not null default false;
create function public.td_opening_v2(token text, entry jsonb) returns boolean
language plpgsql security definer set search_path='' as $$
declare test_case boolean;
begin
 if not exists(select 1 from towndollars.intake_config where token_hash=encode(sha256(convert_to(token,'UTF8')),'hex')) then raise exception 'Unauthorized'; end if;
 delete from towndollars.openings where expires_at<=now();
 if entry is null then return true; end if;
 if entry->'consent' is distinct from 'true'::jsonb or entry->>'version' is distinct from 'opening-2' or coalesce(entry->>'phone','') !~ '^[+]1[2-9][0-9]{2}[2-9][0-9]{6}$' then raise exception 'Invalid request'; end if;
 test_case:=lower(trim(entry->>'name'))='test johnson';
 insert into towndollars.openings(package,full_name,email,phone,consent_text,consent_version,is_test)
 values(entry->>'plan',trim(entry->>'name'),lower(trim(entry->>'email')),entry->>'phone','Email me once if an appointment opens for this package within 90 days. I’m not agreeing to calls, texts or other marketing. No purchase is required.','opening-2',test_case)
 on conflict(package,email) do nothing;
 return true;
end $$;
revoke all on function public.td_opening_v2(text,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.td_opening_v2(text,jsonb) to anon;

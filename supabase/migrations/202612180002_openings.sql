create table towndollars.intake_config (
 singleton boolean primary key default true check(singleton),
 token_hash text not null check(length(token_hash)=64)
);
create table towndollars.openings (
 case_id uuid primary key default gen_random_uuid(),
 package text not null check(package in ('evaluation','proposal','consult')),
 full_name text not null check(length(trim(full_name)) between 1 and 100),
 email text not null check(length(email) between 5 and 254),
 phone text check(length(phone) between 7 and 30),
 consent_text text not null,
 requested_at timestamptz not null default now(),
 expires_at timestamptz not null default now()+interval '2160 hours',
 unique(package,email)
);
alter table towndollars.openings enable row level security;
alter table towndollars.intake_config enable row level security;
revoke all on towndollars.openings,towndollars.intake_config from public,anon,authenticated,service_role;

-- Provision the SHA256 digest separately. No caller can read contacts.
create function public.td_opening_v1(token text, entry jsonb) returns boolean
language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from towndollars.intake_config where token_hash=encode(sha256(convert_to(token,'UTF8')),'hex')) then
   raise exception 'Unauthorized';
 end if;
 delete from towndollars.openings where expires_at<=now();
 if entry is null then return true; end if;
 if (entry->'consent') is distinct from 'true'::jsonb or entry->>'version' is distinct from 'opening-1' then raise exception 'Consent required'; end if;
 insert into towndollars.openings(package,full_name,email,phone,consent_text)
 values(entry->>'plan',trim(entry->>'name'),lower(trim(entry->>'email')),nullif(trim(entry->>'phone'),''),
 'Email me once when an appointment opens for this package.')
 on conflict(package,email) do nothing;
 return true;
end $$;
revoke all on function public.td_opening_v1(text,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.td_opening_v1(text,jsonb) to anon;

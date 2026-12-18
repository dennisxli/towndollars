create table towndollars.board_reminders(
 receipt uuid primary key default gen_random_uuid(),
 email text not null unique check(length(email) between 5 and 254),
 requested_at timestamptz not null default now(),
 expires_at timestamptz not null default least(now()+interval '90 days',timestamptz '2027-02-23 05:00Z'),
 consent_version text not null default 'board-1',
 consent_text text not null default 'Email me once about the West Hartford filing deadline. No marketing or appointment emails.'
);
alter table towndollars.board_reminders enable row level security;
revoke all on towndollars.board_reminders from public,anon,authenticated,service_role;
create function public.td_board_v1(token text,entry jsonb) returns boolean
language plpgsql security definer set search_path='' as $$
declare address text;
begin
 if not exists(select 1 from towndollars.intake_config where token_hash=encode(sha256(convert_to(token,'UTF8')),'hex')) then raise exception 'Unauthorized'; end if;
 delete from towndollars.board_reminders where expires_at<=now();
 if entry is null then return true; end if;
 address:=lower(trim(entry->>'email'));
 if entry->>'version' is distinct from 'board-1' or address is null or address !~ '^[^[:space:]@]+@[^[:space:]@]+[.][a-z]{2,63}$' then raise exception 'Invalid'; end if;
 if entry->'consent'='false'::jsonb then
  delete from towndollars.board_reminders where email=address;
 elsif entry->'consent'='true'::jsonb and now()<timestamptz '2027-02-22 05:00Z' then
  insert into towndollars.board_reminders(email) values(address) on conflict(email) do nothing;
 else raise exception 'Invalid'; end if;
 return true;
end $$;
revoke all on function public.td_board_v1(text,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.td_board_v1(text,jsonb) to anon;

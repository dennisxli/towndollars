create table towndollars.feedback (
 receipt uuid primary key,
 received_at timestamptz not null default now(),
 category text not null check (category in ('Feedback','Suggestion','Correction')),
 topic text not null check (topic in ('General','Tax calculation','Spending breakdown','Property record','Official links and appeals','Accessibility')),
 contact_name text check (length(trim(contact_name)) between 1 and 100),
 email text check (length(email) between 5 and 254),
 message text check (length(trim(message)) between 3 and 1200),
 consent_version text not null default 'feedback-1',
 consent_text text not null default 'TownDollars may store my feedback and contact details in its private Notion workspace and email me about this message only.',
 synced_at timestamptz,
 check ((synced_at is null and contact_name is not null and email is not null and message is not null) or
        (synced_at is not null and contact_name is null and email is null and message is null))
);
alter table towndollars.feedback enable row level security;
revoke all on towndollars.feedback from public,anon,authenticated,service_role;
create function public.td_feedback_v1(token text,entry jsonb) returns boolean
language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from towndollars.intake_config where token_hash=encode(sha256(convert_to(token,'UTF8')),'hex')) then raise exception 'Unauthorized'; end if;
 delete from towndollars.feedback where synced_at<now()-interval '90 days';
 if entry is null then return true; end if;
 if entry->'consent' is distinct from 'true'::jsonb or entry->>'version' is distinct from 'feedback-1' then raise exception 'Invalid'; end if;
 insert into towndollars.feedback(receipt,category,topic,contact_name,email,message)
 values((entry->>'receipt')::uuid,entry->>'category',entry->>'topic',trim(entry->>'name'),lower(trim(entry->>'email')),trim(entry->>'message'))
 on conflict(receipt) do nothing;
 return true;
end $$;
revoke all on function public.td_feedback_v1(text,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.td_feedback_v1(text,jsonb) to anon;

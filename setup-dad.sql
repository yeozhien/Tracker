-- Father's mini app (dad.html). Run once in Supabase: SQL Editor -> New query -> paste -> Run
-- First create his login: Authentication -> Users -> Add user (tick Auto Confirm User).
-- Then put his email in the "insert into public.dad_access" line near the bottom.
create table if not exists public.dad_access (
  dad_uid  uuid primary key references auth.users(id) on delete cascade,
  owner_id uuid not null    references auth.users(id) on delete cascade
);
create table if not exists public.dad_entries (
  id        text primary key,
  owner_id  uuid not null references auth.users(id) on delete cascade,
  date      date not null,
  note      text not null,
  amt       numeric(10,2) not null check (amt > 0),
  st        text not null check (st in ('c','old','p')),
  ts        bigint not null default (extract(epoch from now()) * 1000)::bigint,
  confirmed boolean not null default false,
  hidden    boolean default false
);
alter table public.dad_access  enable row level security;
alter table public.dad_entries enable row level security;
drop policy if exists "see own access" on public.dad_access;
drop policy if exists "owner full control" on public.dad_entries;
drop policy if exists "dad reads his ledger" on public.dad_entries;
drop policy if exists "dad adds repayments only" on public.dad_entries;
create policy "see own access" on public.dad_access
  for select using (auth.uid() in (dad_uid, owner_id));
create policy "owner full control" on public.dad_entries
  for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "dad reads his ledger" on public.dad_entries
  for select using (exists (
    select 1 from public.dad_access a
    where a.dad_uid = auth.uid() and a.owner_id = dad_entries.owner_id));
create policy "dad adds repayments only" on public.dad_entries
  for insert with check (st = 'p' and confirmed = false and exists (
    select 1 from public.dad_access a
    where a.dad_uid = auth.uid() and a.owner_id = dad_entries.owner_id));
grant usage on schema public to authenticated;
grant select on public.dad_access to authenticated;
grant select, insert, update, delete on public.dad_entries to authenticated;
do $$ begin
  alter publication supabase_realtime add table public.dad_entries;
exception when duplicate_object then null; end $$;

-- links his login to the same owner as Mum's page
insert into public.dad_access (dad_uid, owner_id)
select d.id, m.owner_id
from auth.users d, (select owner_id from public.mom_access limit 1) m
where lower(d.email) = lower(trim('DAD_EMAIL_HERE'))
on conflict (dad_uid) do nothing;

select case when count(*) = 1 then 'All set' else 'Father''s login not found: check the email and run again' end as result
from public.dad_access;

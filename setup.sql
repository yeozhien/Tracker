-- Run once in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists public.kv (
  user_id uuid not null references auth.users(id) on delete cascade,
  k text not null,
  t bigint not null default 0,
  del boolean not null default false,
  v text not null default '',
  primary key (user_id, k)
);
alter table public.kv enable row level security;
create policy "own rows read"   on public.kv for select using (auth.uid() = user_id);
create policy "own rows insert" on public.kv for insert with check (auth.uid() = user_id);
create policy "own rows update" on public.kv for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own rows delete" on public.kv for delete using (auth.uid() = user_id);
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.kv to authenticated;
alter publication supabase_realtime add table public.kv;

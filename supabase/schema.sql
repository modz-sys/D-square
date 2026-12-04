-- First Step sync table. Run once in Supabase > SQL Editor.
create table if not exists public.app_state (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null,
  value jsonb,
  ts bigint not null default 0,
  primary key (user_id, key)
);
alter table public.app_state enable row level security;
drop policy if exists "own rows select" on public.app_state;
drop policy if exists "own rows insert" on public.app_state;
drop policy if exists "own rows update" on public.app_state;
drop policy if exists "own rows delete" on public.app_state;
create policy "own rows select" on public.app_state for select using (user_id = auth.uid());
create policy "own rows insert" on public.app_state for insert with check (user_id = auth.uid());
create policy "own rows update" on public.app_state for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own rows delete" on public.app_state for delete using (user_id = auth.uid());
alter table public.app_state replica identity full;
alter publication supabase_realtime add table public.app_state;

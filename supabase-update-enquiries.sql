-- Run once after supabase.sql
create table public.enquiries(id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),data jsonb not null check(length(data::text)<2000));
alter table public.enquiries enable row level security;
grant insert on public.enquiries to anon,authenticated;
grant select,delete on public.enquiries to authenticated;
create policy "anyone can send" on public.enquiries for insert with check(true);
create policy "admins read" on public.enquiries for select to authenticated using(public.is_admin());
create policy "admins delete" on public.enquiries for delete to authenticated using(public.is_admin());

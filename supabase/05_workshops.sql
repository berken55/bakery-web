-- Atölye takvimi
-- SQL Editor'da bir kez çalıştırın (01_schema.sql'den sonra). Tekrar çalıştırmak güvenli.

create table if not exists public.workshops (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  day         date not null,
  start_time  time,
  end_time    time,
  description text not null default '',
  capacity    text not null default '',   -- ör. '8 kişi'
  price       text not null default '',   -- ör. '1.500 ₺'
  status      text not null default 'open' check (status in ('open', 'few', 'full')),
  sort        int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint workshops_time_order check (end_time is null or start_time is null or end_time > start_time)
);

create index if not exists workshops_day_idx on public.workshops (day);

alter table public.workshops enable row level security;

drop policy if exists "herkes yayındakini okur" on public.workshops;
create policy "herkes yayındakini okur" on public.workshops
  for select to anon, authenticated using (published or public.is_admin());

drop policy if exists "admin ekler" on public.workshops;
create policy "admin ekler" on public.workshops
  for insert to authenticated with check (public.is_admin());

drop policy if exists "admin günceller" on public.workshops;
create policy "admin günceller" on public.workshops
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin siler" on public.workshops;
create policy "admin siler" on public.workshops
  for delete to authenticated using (public.is_admin());

drop trigger if exists touch on public.workshops;
create trigger touch before update on public.workshops
  for each row execute function public.touch_updated_at();

grant select on public.workshops to anon, authenticated;
grant insert, update, delete on public.workshops to authenticated;

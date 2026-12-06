-- Geliştirme istekleri (adminlerin yapay zekaya / geliştiriciye yazdığı istekler)
-- SQL Editor'da bir kez çalıştırın (01_schema.sql'den sonra). Tekrar çalıştırmak güvenli.
-- Bu tablo HERKESE KAPALIDIR: sadece adminler okuyup yazabilir.

create table if not exists public.feedback (
  id           uuid primary key default gen_random_uuid(),
  body         text not null check (length(trim(body)) > 0),
  area         text not null default 'genel'
               check (area in ('genel', 'ana-sayfa', 'atolyeler', 'urunler', 'tarifler', 'arsiv', 'instagram', 'iletisim', 'yonetim', 'diger')),
  priority     text not null default 'normal' check (priority in ('low', 'normal', 'high')),
  status       text not null default 'new' check (status in ('new', 'planned', 'done', 'declined')),
  dev_note     text not null default '',
  img          text,
  created_by   uuid default auth.uid() references auth.users (id) on delete set null,
  author_email text default (auth.jwt() ->> 'email'),
  sort         int not null default 0,
  published    boolean not null default true,   -- panel kodu için; sitede kullanılmaz
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists feedback_status_idx on public.feedback (status, created_at desc);

alter table public.feedback enable row level security;

drop policy if exists "admin okur" on public.feedback;
create policy "admin okur" on public.feedback
  for select to authenticated using (public.is_admin());

drop policy if exists "admin ekler" on public.feedback;
create policy "admin ekler" on public.feedback
  for insert to authenticated with check (public.is_admin() and created_by = auth.uid());

drop policy if exists "admin günceller" on public.feedback;
create policy "admin günceller" on public.feedback
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin siler" on public.feedback;
create policy "admin siler" on public.feedback
  for delete to authenticated using (public.is_admin());

drop trigger if exists touch on public.feedback;
create trigger touch before update on public.feedback
  for each row execute function public.touch_updated_at();

revoke all on public.feedback from anon;
grant select, insert, update, delete on public.feedback to authenticated;

-- Bir sonraki geliştirme turu için açık istekleri listelemek:
-- select created_at::date, author_email, area, priority, status, body, dev_note, img
-- from public.feedback where status in ('new', 'planned')
-- order by (priority = 'high') desc, created_at;

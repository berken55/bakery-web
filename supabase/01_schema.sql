-- Rustik Bakery — Supabase şeması
-- Supabase Dashboard → SQL Editor'a yapıştırıp bir kez çalıştırın.
-- Herkes okuyabilir; sadece `admins` tablosundaki kullanıcılar yazabilir.

-- ---------------------------------------------------------------- Admin listesi
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

drop policy if exists "admin kendini görür" on public.admins;
create policy "admin kendini görür" on public.admins
  for select to authenticated using (user_id = auth.uid());

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------------------------------------------------------------- Ortak: updated_at
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

-- ---------------------------------------------------------------- Tarifler (ürün kartları + tarif defteri + Instagram ızgarası)
create table if not exists public.recipes (
  id          text primary key check (id ~ '^[a-z0-9-]+$'),
  name        text not null,
  short       text not null,
  cat         text not null check (cat in ('kek', 'serbetli', 'hamur', 'saglikli')),
  img         text not null,            -- 'hd/brownie.jpg' (sitedeki dosya) ya da tam URL (Storage)
  pos         text not null default '50% 50%',
  reel        text,                     -- Instagram reel kodu, ör. DJuVCgUCtfL
  date_label  text,                     -- ör. 'Mayıs 2025'
  intro       text not null default '',
  oven        text not null default '',
  time        text not null default '',
  note        text not null default '',
  groups      jsonb not null default '[]'::jsonb,  -- [{ "t": "Malzemeler", "items": ["..."] }]
  steps       jsonb not null default '[]'::jsonb,  -- ["...", "..."]
  sort        int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------- Tarif arşivi (yatay galeri)
create table if not exists public.archive (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  origin      text not null default '',
  grp         text not null check (grp in ('dunya', 'anadolu')),
  post_id     text not null,            -- Instagram gönderi kodu, ör. DA22tm5Cka1
  img         text not null,
  line        text not null default '',
  sort        int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------- Ek Instagram kareleri (tarif olmayan gönderiler)
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  img         text not null,
  reel        text not null,
  date_label  text,
  sort        int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------- RLS + tetikleyiciler
do $$
declare t text;
begin
  foreach t in array array['recipes', 'archive', 'posts'] loop
    execute format('alter table public.%I enable row level security', t);

    execute format('drop policy if exists "herkes yayındakini okur" on public.%I', t);
    execute format('create policy "herkes yayındakini okur" on public.%I for select to anon, authenticated using (published or public.is_admin())', t);

    execute format('drop policy if exists "admin ekler" on public.%I', t);
    execute format('create policy "admin ekler" on public.%I for insert to authenticated with check (public.is_admin())', t);

    execute format('drop policy if exists "admin günceller" on public.%I', t);
    execute format('create policy "admin günceller" on public.%I for update to authenticated using (public.is_admin()) with check (public.is_admin())', t);

    execute format('drop policy if exists "admin siler" on public.%I', t);
    execute format('create policy "admin siler" on public.%I for delete to authenticated using (public.is_admin())', t);

    execute format('drop trigger if exists touch on public.%I', t);
    execute format('create trigger touch before update on public.%I for each row execute function public.touch_updated_at()', t);

    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

grant select on public.admins to authenticated;

-- ---------------------------------------------------------------- Görseller (Storage)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('images', 'images', true, 6291456, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Silme/güncelleme için Storage önce dosyayı okuyabilmeli
drop policy if exists "admin görselleri görür" on storage.objects;
create policy "admin görselleri görür" on storage.objects
  for select to authenticated using (bucket_id = 'images' and public.is_admin());

drop policy if exists "admin görsel yükler" on storage.objects;
create policy "admin görsel yükler" on storage.objects
  for insert to authenticated with check (bucket_id = 'images' and public.is_admin());

drop policy if exists "admin görsel günceller" on storage.objects;
create policy "admin görsel günceller" on storage.objects
  for update to authenticated using (bucket_id = 'images' and public.is_admin());

drop policy if exists "admin görsel siler" on storage.objects;
create policy "admin görsel siler" on storage.objects
  for delete to authenticated using (bucket_id = 'images' and public.is_admin());

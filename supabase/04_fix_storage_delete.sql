-- Düzeltme: admin'in yüklediği fotoğrafları silebilmesi için okuma izni
drop policy if exists "admin görselleri görür" on storage.objects;
create policy "admin görselleri görür" on storage.objects
  for select to authenticated using (bucket_id = 'images' and public.is_admin());

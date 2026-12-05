# Supabase kurulumu (bir kez)

1. **SQL Editor** → `01_schema.sql` dosyasını yapıştırıp **Run**. Bu adım tabloları, RLS kurallarını ve `images` bucket'ını oluşturur.
2. **SQL Editor** → `02_seed.sql` → **Run**. Sitedeki mevcut 8 tarif, 22 arşiv kartı ve 4 gönderi veritabanına aktarılır.
3. **Authentication → Users → Add user → Create new user**. Sahibinin e-postasını ve bir şifre girin, *Auto Confirm User* işaretli olsun.
4. **SQL Editor** → `03_admin.sql` içindeki e-postayı değiştirip **Run**.
5. **Authentication → Sign In / Providers → "Allow new users to sign up"** seçeneğini **kapatın**. Kimse kendi kendine hesap açamaz. Açsa bile `admins` tablosunda olmadığı için hiçbir şey yazamaz.
6. **SQL Editor** → `04_fix_storage_delete.sql` ve `05_workshops.sql` → **Run**. Bu adım fotoğraf silme iznini ve atölye takvimi tablosunu ekler.
7. **Authentication → URL Configuration**: *Site URL* alanına sitenin adresini yazın, *Redirect URLs* listesine de `https://SITE-ADRESI/admin.html` ekleyin. Bu adım "Şifremi unuttum" bağlantısının doğru sayfaya dönmesi için gerekli.

Panel: `https://SITE-ADRESI/admin.html`

## Güvenlik
- `assets/js/supabase-config.js` içindeki **publishable key** herkese açık olabilir. Sadece okuma yapabilir.
- Yazma, güncelleme, silme ve görsel yükleme işlemlerine RLS yalnızca `admins` tablosundaki kullanıcılar için izin verir.
- **secret / service_role key hiçbir dosyaya yazılmaz.**

## Yeni yönetici eklemek / çıkarmak
- Eklemek için: kullanıcıyı oluşturun ve `03_admin.sql` dosyasını onun e-postasıyla çalıştırın.
- Çıkarmak için: `delete from public.admins where user_id = (select id from auth.users where email = '...');`

-- Yönetici ekleme
-- Önce Dashboard → Authentication → Users → "Add user" ile kullanıcıyı oluşturun
-- ("Auto Confirm User" işaretli olsun). Sonra e-postayı aşağıya yazıp çalıştırın.

insert into public.admins (user_id)
select id from auth.users where email = 'BURAYA-ADMIN-EPOSTASI@ornek.com'
on conflict do nothing;

-- Kontrol: yöneticileri listele
select a.user_id, u.email, a.created_at
from public.admins a join auth.users u on u.id = a.user_id;

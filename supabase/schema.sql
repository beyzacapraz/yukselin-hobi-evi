-- Yüksel'in Hobi Evi — Supabase şeması
-- Supabase Dashboard > SQL Editor'a yapıştırıp bir kez çalıştırın.

-- Ürünler ---------------------------------------------------------------
create table if not exists public.products (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text not null default '',
  category    text not null,
  images      text[] not null default '{}',   -- storage yolları (products bucket)
  featured    boolean not null default false,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

create index if not exists products_order_idx on public.products (sort_order desc, created_at desc);

-- Admin listesi: sadece bu tablodaki kullanıcılar ürün ekleyip silebilir
create table if not exists public.admins (
  user_id uuid primary key references auth.users on delete cascade
);

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

-- Yeni Supabase projeleri tablolara otomatik erişim izni vermiyor; satır kuralları (RLS) bu izinlerin üstüne uygulanır
grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

alter table public.products enable row level security;
alter table public.admins   enable row level security;

drop policy if exists "Herkes ürünleri görebilir" on public.products;
create policy "Herkes ürünleri görebilir" on public.products
  for select using (true);

drop policy if exists "Admin ürünleri yönetir" on public.products;
create policy "Admin ürünleri yönetir" on public.products
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin kendini görür" on public.admins;
create policy "Admin kendini görür" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- Fotoğraf deposu ---------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('products', 'products', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;

drop policy if exists "Admin fotoğraf yükler" on storage.objects;
create policy "Admin fotoğraf yükler" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'products' and public.is_admin());

drop policy if exists "Admin fotoğraf siler" on storage.objects;
create policy "Admin fotoğraf siler" on storage.objects
  for delete to authenticated
  using (bucket_id = 'products' and public.is_admin());

-- Admin kullanıcısını ekleme -------------------------------------------------
-- 1) Authentication > Users > "Add user" ile e-posta + şifre oluşturun
--    ("Auto Confirm User" işaretli olsun).
-- 2) Aşağıdaki satırdaki e-postayı değiştirip çalıştırın:
--
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'ornek@mail.com';

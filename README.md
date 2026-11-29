# Yüksel'in Hobi Evi

Yüksel'in bu zamana kadar yaptığı el emeği işleri gösteren portfolyo sitesi. Satış yapılmaz; ziyaretçi beğendiği
modelin benzerini istemek için Instagram DM'e yönlendirilir. `/admin` adresinden telefonla fotoğraf yüklenip ürün eklenebilir.

**Teknoloji:** React + Vite, Framer Motion (animasyonlar), Lenis (yumuşak kaydırma), Supabase (veritabanı, giriş,
fotoğraf deposu), Vercel (yayın). Hepsi ücretsiz planlarla çalışır.

## Geliştirme

```bash
npm install
npm run dev        # http://localhost:5173
```

`.env` yoksa site **demo modunda** çalışır: `src/lib/seed.js` içindeki örnek ürünler gösterilir, admin paneli
kurulum adımlarını gösterir.

## Kurulum (bir kerelik)

### 1. Supabase
1. [supabase.com](https://supabase.com) → New project (bölge: Frankfurt / `eu-central-1`).
2. **SQL Editor** → `supabase/schema.sql` içeriğini yapıştırıp çalıştırın.
3. **Authentication → Users → Add user**: Yüksel'in e-postası + şifre, "Auto Confirm User" işaretli.
4. SQL Editor'da: `insert into public.admins (user_id) select id from auth.users where email = 'E-POSTA';`
5. **Authentication → Sign In / Providers**: "Allow new users to sign up" kapalı olsun.
6. **Project Settings → API**: URL ve `anon` anahtarını `.env` dosyasına yazın (`.env.example`'a bakın).

### 2. Vercel
1. Projeyi GitHub'a gönderin, [vercel.com](https://vercel.com) → Add New Project → repoyu seçin.
2. Environment Variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
3. Deploy. Sonra `/admin` adresine girip "Örnek ürünleri aktar" ile eski fotoğrafları veritabanına taşıyın.

### 3. Uyanık tutma
Supabase ücretsiz projeler 7 gün hareketsiz kalınca duraklar. `.github/workflows/keepalive.yml` bunu önler;
GitHub repo ayarlarında `SUPABASE_URL` ve `SUPABASE_ANON_KEY` secret'larını eklemek yeterli.

## Ayarlar
`src/config.js`: Instagram linkleri ve kategoriler.

## Görseller
`npm run images` — `raw/` klasöründeki logo/Instagram görsellerinden ve eski projedeki fotoğraflardan
`public/brand` ve `public/seed` altına optimize WebP üretir (tek seferlik).

`node scripts/import-products.mjs` — kök dizindeki `products/` klasöründeki telefon fotoğraflarını
`public/products` altına WebP olarak yazar ve ürünleri ekleyen `supabase/urunler-ekle.sql` dosyasını üretir
(tek seferlik toplu ekleme; SQL Editor'da çalıştırılır).

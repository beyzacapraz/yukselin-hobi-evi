// Tek seferlik: products/ klasöründeki telefon fotoğraflarını web için küçültür (public/products/*.webp)
// ve ürünleri veritabanına ekleyen SQL dosyasını üretir (supabase/urunler-ekle.sql).
// Kullanım: node scripts/import-products.mjs
// Aynı ürünün birden fazla fotoğrafı varsa ilki kapak, diğerleri 2., 3. görsel olur.
import sharp from 'sharp'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const SRC = 'products'
const OUT = 'public/products'
const WA = (t) => `WhatsApp Image 2026-${t}.jpeg`

// [slug, başlık, kategori, [fotoğraflar], açıklama]
const ITEMS = [
  // Çanta
  ['ahsap-kasnak-pudra-canta', 'Ahşap Burslu Pudra Çanta', 'canta', ['burslu-canta.jpeg'],
    'Pudra tonlu rafya ipten balıksırtı örgü; ahşap burslu ağız ve renkli zincir askı.'],
  ['ahsap-boncuk-kasnak-canta', 'Ahşap Boncuk Saplı Burslu Çanta', 'canta', ['burslu-canta2.jpeg'],
    'Kahve ve bej tonlarında yelpaze desenli örgü; ahşap burslu ağız ve iri ahşap boncuk sap.'],
  ['tuylu-kasnak-canta', 'Peluş Burslu Çanta', 'canta', ['burslu-canta3.jpeg', 'burslu-canta3.1.jpeg'],
    'Vizon rengi uzun tüylü peluştan, ahşap burslu ağızlı; krem zincir askı ve yıldız süs.'],
  ['zincir-askili-kasnak-canta', 'Zincir Askılı Burslu Çanta', 'canta', ['burslu-canta5.jpeg', 'burslu-canta5.1.jpeg'],
    'Bej rafya ipten kabartma örgü, ahşap burslu ağız ve kalın krem zincir askı.'],
  ['krem-kasnak-canta', 'Krem Burslu Çanta', 'canta', ['bursluı-canta4.jpeg'],
    'Krem deri rafyadan kabartma örgü, ahşap burslu ağız; desenli kısa zincir ve geniş bez askı.'],
  ['krem-orgu-el-cantasi', 'Krem Örgü El Çantası', 'canta', ['canta.jpeg'],
    'Krem makreme ipinden kabartma örgü, deri kaplı burslu zarif el çantası.'],
  ['bordo-dalgali-canta', 'Su Dalgası Bordo Çanta', 'canta', ['canta-8.jpeg'],
    'Bordo ve krem makreme ipinden su dalgası desenli örgü; zincir ve boncuk süslü askı.'],
  ['lacivert-dalgali-canta', 'Su Dalgası Lacivert Çanta', 'canta', ['canta8.jpeg'],
    'Lacivert ve beyaz makreme ipinden su dalgası desenli örgü; zincir askılı geniş çanta.'],
  ['kahverengi-file-canta', 'Kiremit File Çanta', 'canta', ['canta-9.jpeg'],
    'Kiremit rengi rafya ipten file örgü, dalgalı ağız ve kalın altın rengi zincir sap.'],
  ['deri-tabanli-file-canta', 'Deniz Çantası', 'canta', ['canta1.jpeg', 'canta1.1.jpeg', 'canta1.2.jpeg'],
    'Taba renkli rafya ipten file örgü, perçinli deri taban ve deri saplar. İçi geniş, denize de her güne de uygun.'],
  ['kahverengi-kapakli-canta', 'Kahverengi Kapaklı Çanta', 'canta', ['canta4.jpeg'],
    'Kahverengi rafya ipten örgü gövde, deri kapak ve uzun askı; yanında küçük deri kılıfı.'],
  ['hardal-yarim-ay-canta', 'Hardal Yarım Ay Çanta', 'canta', ['canta7.jpeg'],
    'Hardal rengi kağıt ip ve kordondan yarım ay çanta; krem kemer tokası ve askısıyla.'],
  ['orgu-telefon-cantasi', 'Örgü Telefon Çantası', 'canta', ['cep-canta.jpeg', 'cep-canta01.jpeg'],
    'Krem deri rafyadan kabartma örgü, kahverengi deri kapak ve çapraz askılı pratik telefon çantası.'],
  ['rafya-cicekli-clutch', 'Çiçek İşlemeli Yarım Ay Clutch', 'canta', ['cep-canTA2.jpeg'],
    'Kağıt ipten yarım ay gövde üzerine çiçek işlemeleri ve boncuklar; örgü bileklikli.'],
  ['cilek-suslu-kabartma-canta', 'Çilek Süslü Kabartma Çanta', 'canta', ['cilekli-canta1.jpeg'],
    'Bej koton ipten kabartma (popcorn) örgü kova çanta; örgü çilek ve çiçek süsleriyle.'],
  ['cilek-desenli-beyaz-canta', 'Çilek Desenli Beyaz Çanta', 'canta', ['çilekli-canta.jpeg'],
    'Beyaz koton ipten örgü; üzerinde minik çilek motifleri ve örgü çilek süs.'],
  ['cicek-motifli-orgu-canta', 'Çiçek Motifli Örgü Çanta', 'canta', ['çiçekli dikdörtgen çanta.jpeg'],
    'Pembe ve kahve çiçek motiflerinin birleştirilmesiyle koton ipten örülmüş, ahşap boncuk zincirli çanta.'],
  ['pelus-omuz-cantasi', 'Peluş Omuz Çantası', 'canta', ['peluş-canta.jpeg', 'peluş-canta01.jpeg'],
    'Krem kıvırcık peluş, taba deri saplar; leopar desenli fiyonk ve inci süs.'],
  ['pelus-bohca-canta', 'Peluş Torba Çanta', 'canta', ['bohça-canta.jpeg', 'bohca-canta01.jpeg'],
    'Pudra pembe peluştan büzgülü torba çanta; deri bağcık ve askılı.'],
  ['dalga-desenli-canta-kahve', 'Valentino Model Rafya Çanta (Kahve)', 'canta', ['valentino-canta.jpeg', 'valentiona-canta01.jpeg'],
    'Kahve ve bej rafya ipten dalga desenli örgü; altın rengi toka, deri saplar ve askı.'],
  ['dalga-desenli-canta-siyah', 'Valentino Model Rafya Çanta (Siyah & Sarı)', 'canta', ['valnetino-canta1.jpeg', 'valentino-canta1.1.jpeg'],
    'Siyah ve sarı rafya ipten dalga desenli örgü; altın rengi toka, püskül süs ve deri saplar.'],
  ['dalga-desenli-canta-gri', 'Valentino Model Rafya Çanta (Gri & Sarı)', 'canta', ['valnetin-canta3.jpeg'],
    'Gri ve sarı rafya ipten dalga desenli örgü; altın rengi toka, deri saplar ve askı.'],
  ['hasir-yuvarlak-canta', 'Bambu Yuvarlak Çanta', 'canta', ['yuvarlak.jpeg'],
    'Krem bambudan yuvarlak gövde, taba deri kapak, askı ve püskül.'],
  ['boncuk-sapli-yuvarlak-canta', 'Ahşap Boncuk Saplı Bambu Çanta', 'canta', ['yuvarlak2.jpeg'],
    'Bal rengi bambudan yuvarlak çanta, iri ahşap boncuklardan sap.'],
  ['buzgulu-orgu-canta', 'Büzgülü Örgü Çanta', 'canta', [WA('11-30 at 00.04.54')],
    'Bej makreme ipinden örgü gövde, lacivert dalga şerit; ahşap boncuk ve püsküllü bağcık.'],
  ['gri-canta-sapka-takimi', 'Gri Çanta & Şapka Takımı', 'canta', [WA('11-30 at 00.04.51')],
    'Gri tonlarında makreme ipinden örgü çanta ve fiyonklu yazlık şapka, takım olarak hazırlandı.'],

  // Örgü işleri
  ['ayicik-cepli-bebek-yelegi', 'Ayıcık Cepli Çizgili Bebek Yeleği', 'orgu', ['bebek-yelegi.jpeg'],
    'Gri ve sarı çizgili, ayıcık cepli, düğme detaylı bebek yeleği.'],
  ['kapusonlu-ayicikli-hirka', 'Kapüşonlu Ayıcıklı Bebek Hırkası', 'orgu', ['bebek-yelegi2.jpeg'],
    'Bej ve mint renkli; ponponlu kapüşon, ahşap düğmeler ve ayıcık aplike.'],
  ['mint-bebek-yelegi', 'Mint Önlük Yelek', 'orgu', ['bebek-yelegi3.jpeg'],
    'Su yeşili, kabartma desenli, fırfır kollu önlük yelek; yanları boncuklu bağcıklı.'],
  ['kapusonlu-uc-renk-hirka', 'Kapüşonlu Degrade Bebek Hırkası', 'orgu', ['bebek-yelegi4.jpeg', 'bebek-yelegi4.2.jpeg'],
    'Sarıdan somona degrade renkler; ponponlu kapüşon ve ahşap düğmeler.'],
  ['firfir-etekli-bebek-yelegi', 'Fırfır Etekli Krem Bebek Yeleği', 'orgu', ['bebek-yelegi5.jpeg'],
    'Krem kabartma desen, fırfırlı etek ucu ve yanları boncuklu bağcık.'],
  ['ayicikli-krem-hirka', 'Ayıcıklı Krem Bebek Hırkası', 'orgu', ['bebek-yelegi7.jpeg'],
    'Benekli krem gövde, kahverengi yaka ve manşetler, ayıcık yüzü aplike.'],
  ['sari-firfirli-bebek-elbisesi', 'Sarı Fırfırlı Bebek Hırkası', 'orgu', ['bebek-yelegi8.jpeg'],
    'Yakalı, düğmeli ve dalga desenli fırfır etekli sarı örgü bebek hırkası.'],
  ['krem-mint-bebek-takimi', 'Krem & Mint Bebek Tulumu', 'orgu', [WA('11-30 at 00.04.55')],
    'Krem fırfırlı üst ve mint alttan oluşan, tek parça örgü bebek tulumu.'],
  ['cicekli-sac-bandanasi', 'Çiçekli Örgü Saç Bandanası', 'orgu', ['SAC-BANDANASI.jpeg'],
    'Bej file örgü üçgen bandana; kenarında lila ve beyaz örgü çiçekler.'],
  ['motif-kenarli-orgu-sal', 'Punch Yastık Seti', 'yastik',
    [{ file: WA('11-29 at 23.46.01'), crop: [0, 0.42, 0.3, 0.5] }, { file: WA('11-29 at 23.46.01'), crop: [0.7, 0.45, 0.3, 0.55] }, WA('11-29 at 23.46.01')],
    'Gökkuşağı, güneş ve yaprak motifli punch yastıklar; yanında çiçek işlemeli yastık ve motif kenarlı örgü şal.'],

  // Punch
  ['punch-kasnak-duvar-seti', 'Punch Kasnak Duvar Seti', 'punch', ['punch.jpeg'],
    'Gökkuşağı, kara kedi, bulutlar ve renkli karolu punch kasnaklar; duvara neşe katan bir set.'],
  ['gokyuzu-punch-kasnaklari', 'Gökyüzü Punch Kasnakları', 'punch', ['punch2.jpeg'],
    'Sıcak hava balonu, kuş, gökkuşağı ve palmiye motifli oval punch kasnaklar.'],

  // Yastık
  ['gokkusagi-punch-yastik', 'Gökkuşağı Punch Yastık', 'yastik', ['yastık.jpeg'],
    'Krem kılıf üzerine punch tekniğiyle gökkuşağı ve kalp motifi.'],
  ['ayicik-punch-yastik', 'Ayıcık Punch Yastık', 'yastik', ['yastık2.jpeg'],
    'Krem zemin üzerine sevimli kahverengi ayıcık; kenarları el dikişli.'],
  ['kedi-punch-yastik', 'Kedi Yüzlü Punch Yastık', 'yastik', [WA('11-29 at 23.50.24')],
    'Krem zemin üzerine tekir kedi yüzü, püsküllü köşe. Kedimiz de çok beğendi.'],

  // Sepet
  ['fiyonk-kapakli-sepet', 'Fiyonk Kapaklı Kordon Sepet', 'sepet', ['sepet.jpeg'],
    'Pudra kordondan, fiyonk tutamaklı kapaklı yuvarlak sepet.'],
  ['asilabilir-halat-sepet', 'Asılabilir Kordon Sepet', 'sepet', ['sepet1.jpeg'],
    'Havlupana ya da kapı koluna asılabilen, ahşap boncuk detaylı krem kordon sepet.'],
  ['gri-hardal-sepet-seti', 'Gri & Hardal Sepet Seti', 'sepet', ['sepet2.jpeg'],
    'Gri kordondan, hardal kenarlı oval sepetler; biri deri saplı kapaklı.'],
  ['burgulu-kulplu-sepet', 'Burgulu Kulplu Kordon Sepet', 'sepet',
    [{ file: WA('11-29 at 23.36.06'), crop: [0, 0, 0.6, 1] }, { file: WA('11-29 at 23.36.06'), crop: [0.4, 0, 0.6, 1] }],
    'Pudra kordondan, burgulu tutma yerli ve deri etiketli oval sepet.'],

  // Ev & Dekor
  ['hasir-avize', 'Bambu Avize', 'dekor', ['avize.jpeg'],
    'Krem bambudan elde örülmüş, kubbe biçimli avize.'],
  ['hasir-duvar-susleri', 'Bambu Ayna & Duvar Süsleri', 'dekor', [WA('11-29 at 23.41.07')],
    'Bambu çerçeveli ayna ve dantel desenli bambu duvar süsleri.'],
  ['sonbahar-masa-susu', 'Sonbahar Masa Süsü', 'dekor', [WA('11-29 at 23.46.35')],
    'Hasır supla üzerinde balkabağı, kozalak ve turuncu çiçeklerle sonbahar aranjmanı.'],
  ['firfirli-ekose-runner', 'Fırfırlı Ekose Runner', 'dekor', ['runner.jpeg'],
    'Gardenya kumaş üzerine pilili ekose fırfırlar ve renkli boncuklarla masa runnerı.'],
  ['dantel-kenarli-runner', 'Dantel Kenarlı Runner', 'dekor', [WA('11-30 at 00.04.48')],
    'Duck kumaştan, geometrik dantel kenarlı uzun masa runnerı.'],
  ['firfirli-makine-ortusu', 'Fırfırlı Dikiş Makinesi Örtüsü', 'dekor', [WA('11-30 at 00.04.47')],
    'Duck kumaştan, zikzak şerit ve pilili fırfır kenarlı dikiş makinesi örtüsü.'],
]

// Sitede zaten olan ürünlere eklenecek fotoğraflar: [mevcut başlık, slug, fotoğraf]
const EXTRA_PHOTOS = [['Lale Desenli Bebek Yeleği', 'bebek-yelegi-lale', 'bebek-yelegi6.jpeg']]

mkdirSync(OUT, { recursive: true })

// Fotoğraf { file, crop: [sol, üst, genişlik, yükseklik] } (oranlar 0–1) olarak verilirse o bölge kırpılır.
// Yatay fotoğraflarda kartın dikey kırpımına girmeyen detayları kapağa almak için.
async function toWebp(entry, name) {
  const { file, crop } = typeof entry === 'string' ? { file: entry } : entry
  const src = join(SRC, file)
  if (!existsSync(src)) throw new Error(`Bulunamadı: ${src}`)
  let img = sharp(await sharp(src).rotate().toBuffer())
  if (crop) {
    const { width: W, height: H } = await img.metadata()
    const [l, t, w, h] = crop
    img = img.extract({ left: Math.round(W * l), top: Math.round(H * t), width: Math.round(W * w), height: Math.round(H * h) })
  }
  await img
    .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(join(OUT, `${name}.webp`))
  return `/products/${name}.webp`
}

const q = (s) => `'${s.replace(/'/g, "''")}'`
const arr = (paths) => `array[${paths.map(q).join(', ')}]`

// "Tümü" görünümünde kategoriler sırayla karışık gelsin
const byCat = Map.groupBy(ITEMS, (it) => it[2])
const ordered = []
for (let i = 0; ordered.length < ITEMS.length; i++) for (const list of byCat.values()) if (list[i]) ordered.push(list[i])

const rows = []
for (const [i, [slug, title, category, files, description]] of ordered.entries()) {
  const images = []
  for (const [n, f] of files.entries()) images.push(await toWebp(f, `${slug}-${n + 1}`))
  rows.push(`  (${q(title)}, ${q(description)}, ${q(category)}, ${arr(images)}, ${ordered.length - i})`)
}

const extras = []
for (const [title, slug, file] of EXTRA_PHOTOS) {
  const path = await toWebp(file, `${slug}-2`)
  extras.push(
    `update public.products set images = images || ${arr([path])}\n` +
      `  where title = ${q(title)} and not (${q(path)} = any(images));`,
  )
}

const sql = `-- Yeni ürünler (${ITEMS.length} adet). Supabase > SQL Editor'a yapıştırıp bir kez çalıştırın.
-- Tekrar çalıştırılırsa aynı başlıklı ürünler ikinci kez eklenmez.
begin;

-- "Bebek Yeleği" kategorisi "Örgü İşleri" oldu
update public.products set category = 'orgu' where category = 'bebek';

-- Mevcut ürünlere ek fotoğraflar
${extras.join('\n')}

-- Yeni ürünler en üstte görünür
with base as (select coalesce(max(sort_order), 0) as m from public.products),
yeni (title, description, category, images, ord) as (values
${rows.join(',\n')}
)
insert into public.products (title, description, category, images, sort_order)
select y.title, y.description, y.category, y.images, base.m + y.ord
from yeni y, base
where not exists (select 1 from public.products p where p.title = y.title);

commit;
`
writeFileSync('supabase/urunler-ekle.sql', sql)
console.log(`${ITEMS.length} ürün, ${EXTRA_PHOTOS.length} ek fotoğraf hazır → supabase/urunler-ekle.sql`)

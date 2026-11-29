-- Yeni ürünler (51 adet). Supabase > SQL Editor'a yapıştırıp bir kez çalıştırın.
-- Tekrar çalıştırılırsa aynı başlıklı ürünler ikinci kez eklenmez.
begin;

-- "Bebek Yeleği" kategorisi "Örgü İşleri" oldu
update public.products set category = 'orgu' where category = 'bebek';

-- Mevcut ürünlere ek fotoğraflar
update public.products set images = images || array['/products/bebek-yelegi-lale-2.webp']
  where title = 'Lale Desenli Bebek Yeleği' and not ('/products/bebek-yelegi-lale-2.webp' = any(images));

-- Yeni ürünler en üstte görünür
with base as (select coalesce(max(sort_order), 0) as m from public.products),
yeni (title, description, category, images, ord) as (values
  ('Ahşap Burslu Pudra Çanta', 'Pudra tonlu rafya ipten balıksırtı örgü; ahşap burslu ağız ve renkli zincir askı.', 'canta', array['/products/ahsap-kasnak-pudra-canta-1.webp'], 51),
  ('Ayıcık Cepli Çizgili Bebek Yeleği', 'Gri ve sarı çizgili, ayıcık cepli, düğme detaylı bebek yeleği.', 'orgu', array['/products/ayicik-cepli-bebek-yelegi-1.webp'], 50),
  ('Punch Yastık Seti', 'Gökkuşağı, güneş ve yaprak motifli punch yastıklar; yanında çiçek işlemeli yastık ve motif kenarlı örgü şal.', 'yastik', array['/products/motif-kenarli-orgu-sal-1.webp', '/products/motif-kenarli-orgu-sal-2.webp', '/products/motif-kenarli-orgu-sal-3.webp'], 49),
  ('Punch Kasnak Duvar Seti', 'Gökkuşağı, kara kedi, bulutlar ve renkli karolu punch kasnaklar; duvara neşe katan bir set.', 'punch', array['/products/punch-kasnak-duvar-seti-1.webp'], 48),
  ('Fiyonk Kapaklı Kordon Sepet', 'Pudra kordondan, fiyonk tutamaklı kapaklı yuvarlak sepet.', 'sepet', array['/products/fiyonk-kapakli-sepet-1.webp'], 47),
  ('Bambu Avize', 'Krem bambudan elde örülmüş, kubbe biçimli avize.', 'dekor', array['/products/hasir-avize-1.webp'], 46),
  ('Ahşap Boncuk Saplı Burslu Çanta', 'Kahve ve bej tonlarında yelpaze desenli örgü; ahşap burslu ağız ve iri ahşap boncuk sap.', 'canta', array['/products/ahsap-boncuk-kasnak-canta-1.webp'], 45),
  ('Kapüşonlu Ayıcıklı Bebek Hırkası', 'Bej ve mint renkli; ponponlu kapüşon, ahşap düğmeler ve ayıcık aplike.', 'orgu', array['/products/kapusonlu-ayicikli-hirka-1.webp'], 44),
  ('Gökkuşağı Punch Yastık', 'Krem kılıf üzerine punch tekniğiyle gökkuşağı ve kalp motifi.', 'yastik', array['/products/gokkusagi-punch-yastik-1.webp'], 43),
  ('Gökyüzü Punch Kasnakları', 'Sıcak hava balonu, kuş, gökkuşağı ve palmiye motifli oval punch kasnaklar.', 'punch', array['/products/gokyuzu-punch-kasnaklari-1.webp'], 42),
  ('Asılabilir Kordon Sepet', 'Havlupana ya da kapı koluna asılabilen, ahşap boncuk detaylı krem kordon sepet.', 'sepet', array['/products/asilabilir-halat-sepet-1.webp'], 41),
  ('Bambu Ayna & Duvar Süsleri', 'Bambu çerçeveli ayna ve dantel desenli bambu duvar süsleri.', 'dekor', array['/products/hasir-duvar-susleri-1.webp'], 40),
  ('Peluş Burslu Çanta', 'Vizon rengi uzun tüylü peluştan, ahşap burslu ağızlı; krem zincir askı ve yıldız süs.', 'canta', array['/products/tuylu-kasnak-canta-1.webp', '/products/tuylu-kasnak-canta-2.webp'], 39),
  ('Mint Önlük Yelek', 'Su yeşili, kabartma desenli, fırfır kollu önlük yelek; yanları boncuklu bağcıklı.', 'orgu', array['/products/mint-bebek-yelegi-1.webp'], 38),
  ('Ayıcık Punch Yastık', 'Krem zemin üzerine sevimli kahverengi ayıcık; kenarları el dikişli.', 'yastik', array['/products/ayicik-punch-yastik-1.webp'], 37),
  ('Gri & Hardal Sepet Seti', 'Gri kordondan, hardal kenarlı oval sepetler; biri deri saplı kapaklı.', 'sepet', array['/products/gri-hardal-sepet-seti-1.webp'], 36),
  ('Sonbahar Masa Süsü', 'Hasır supla üzerinde balkabağı, kozalak ve turuncu çiçeklerle sonbahar aranjmanı.', 'dekor', array['/products/sonbahar-masa-susu-1.webp'], 35),
  ('Zincir Askılı Burslu Çanta', 'Bej rafya ipten kabartma örgü, ahşap burslu ağız ve kalın krem zincir askı.', 'canta', array['/products/zincir-askili-kasnak-canta-1.webp', '/products/zincir-askili-kasnak-canta-2.webp'], 34),
  ('Kapüşonlu Degrade Bebek Hırkası', 'Sarıdan somona degrade renkler; ponponlu kapüşon ve ahşap düğmeler.', 'orgu', array['/products/kapusonlu-uc-renk-hirka-1.webp', '/products/kapusonlu-uc-renk-hirka-2.webp'], 33),
  ('Kedi Yüzlü Punch Yastık', 'Krem zemin üzerine tekir kedi yüzü, püsküllü köşe. Kedimiz de çok beğendi.', 'yastik', array['/products/kedi-punch-yastik-1.webp'], 32),
  ('Burgulu Kulplu Kordon Sepet', 'Pudra kordondan, burgulu tutma yerli ve deri etiketli oval sepet.', 'sepet', array['/products/burgulu-kulplu-sepet-1.webp', '/products/burgulu-kulplu-sepet-2.webp'], 31),
  ('Fırfırlı Ekose Runner', 'Gardenya kumaş üzerine pilili ekose fırfırlar ve renkli boncuklarla masa runnerı.', 'dekor', array['/products/firfirli-ekose-runner-1.webp'], 30),
  ('Krem Burslu Çanta', 'Krem deri rafyadan kabartma örgü, ahşap burslu ağız; desenli kısa zincir ve geniş bez askı.', 'canta', array['/products/krem-kasnak-canta-1.webp'], 29),
  ('Fırfır Etekli Krem Bebek Yeleği', 'Krem kabartma desen, fırfırlı etek ucu ve yanları boncuklu bağcık.', 'orgu', array['/products/firfir-etekli-bebek-yelegi-1.webp'], 28),
  ('Dantel Kenarlı Runner', 'Duck kumaştan, geometrik dantel kenarlı uzun masa runnerı.', 'dekor', array['/products/dantel-kenarli-runner-1.webp'], 27),
  ('Krem Örgü El Çantası', 'Krem makreme ipinden kabartma örgü, deri kaplı burslu zarif el çantası.', 'canta', array['/products/krem-orgu-el-cantasi-1.webp'], 26),
  ('Ayıcıklı Krem Bebek Hırkası', 'Benekli krem gövde, kahverengi yaka ve manşetler, ayıcık yüzü aplike.', 'orgu', array['/products/ayicikli-krem-hirka-1.webp'], 25),
  ('Fırfırlı Dikiş Makinesi Örtüsü', 'Duck kumaştan, zikzak şerit ve pilili fırfır kenarlı dikiş makinesi örtüsü.', 'dekor', array['/products/firfirli-makine-ortusu-1.webp'], 24),
  ('Su Dalgası Bordo Çanta', 'Bordo ve krem makreme ipinden su dalgası desenli örgü; zincir ve boncuk süslü askı.', 'canta', array['/products/bordo-dalgali-canta-1.webp'], 23),
  ('Sarı Fırfırlı Bebek Hırkası', 'Yakalı, düğmeli ve dalga desenli fırfır etekli sarı örgü bebek hırkası.', 'orgu', array['/products/sari-firfirli-bebek-elbisesi-1.webp'], 22),
  ('Su Dalgası Lacivert Çanta', 'Lacivert ve beyaz makreme ipinden su dalgası desenli örgü; zincir askılı geniş çanta.', 'canta', array['/products/lacivert-dalgali-canta-1.webp'], 21),
  ('Krem & Mint Bebek Tulumu', 'Krem fırfırlı üst ve mint alttan oluşan, tek parça örgü bebek tulumu.', 'orgu', array['/products/krem-mint-bebek-takimi-1.webp'], 20),
  ('Kiremit File Çanta', 'Kiremit rengi rafya ipten file örgü, dalgalı ağız ve kalın altın rengi zincir sap.', 'canta', array['/products/kahverengi-file-canta-1.webp'], 19),
  ('Çiçekli Örgü Saç Bandanası', 'Bej file örgü üçgen bandana; kenarında lila ve beyaz örgü çiçekler.', 'orgu', array['/products/cicekli-sac-bandanasi-1.webp'], 18),
  ('Deniz Çantası', 'Taba renkli rafya ipten file örgü, perçinli deri taban ve deri saplar. İçi geniş, denize de her güne de uygun.', 'canta', array['/products/deri-tabanli-file-canta-1.webp', '/products/deri-tabanli-file-canta-2.webp', '/products/deri-tabanli-file-canta-3.webp'], 17),
  ('Kahverengi Kapaklı Çanta', 'Kahverengi rafya ipten örgü gövde, deri kapak ve uzun askı; yanında küçük deri kılıfı.', 'canta', array['/products/kahverengi-kapakli-canta-1.webp'], 16),
  ('Hardal Yarım Ay Çanta', 'Hardal rengi kağıt ip ve kordondan yarım ay çanta; krem kemer tokası ve askısıyla.', 'canta', array['/products/hardal-yarim-ay-canta-1.webp'], 15),
  ('Örgü Telefon Çantası', 'Krem deri rafyadan kabartma örgü, kahverengi deri kapak ve çapraz askılı pratik telefon çantası.', 'canta', array['/products/orgu-telefon-cantasi-1.webp', '/products/orgu-telefon-cantasi-2.webp'], 14),
  ('Çiçek İşlemeli Yarım Ay Clutch', 'Kağıt ipten yarım ay gövde üzerine çiçek işlemeleri ve boncuklar; örgü bileklikli.', 'canta', array['/products/rafya-cicekli-clutch-1.webp'], 13),
  ('Çilek Süslü Kabartma Çanta', 'Bej koton ipten kabartma (popcorn) örgü kova çanta; örgü çilek ve çiçek süsleriyle.', 'canta', array['/products/cilek-suslu-kabartma-canta-1.webp'], 12),
  ('Çilek Desenli Beyaz Çanta', 'Beyaz koton ipten örgü; üzerinde minik çilek motifleri ve örgü çilek süs.', 'canta', array['/products/cilek-desenli-beyaz-canta-1.webp'], 11),
  ('Çiçek Motifli Örgü Çanta', 'Pembe ve kahve çiçek motiflerinin birleştirilmesiyle koton ipten örülmüş, ahşap boncuk zincirli çanta.', 'canta', array['/products/cicek-motifli-orgu-canta-1.webp'], 10),
  ('Peluş Omuz Çantası', 'Krem kıvırcık peluş, taba deri saplar; leopar desenli fiyonk ve inci süs.', 'canta', array['/products/pelus-omuz-cantasi-1.webp', '/products/pelus-omuz-cantasi-2.webp'], 9),
  ('Peluş Torba Çanta', 'Pudra pembe peluştan büzgülü torba çanta; deri bağcık ve askılı.', 'canta', array['/products/pelus-bohca-canta-1.webp', '/products/pelus-bohca-canta-2.webp'], 8),
  ('Valentino Model Rafya Çanta (Kahve)', 'Kahve ve bej rafya ipten dalga desenli örgü; altın rengi toka, deri saplar ve askı.', 'canta', array['/products/dalga-desenli-canta-kahve-1.webp', '/products/dalga-desenli-canta-kahve-2.webp'], 7),
  ('Valentino Model Rafya Çanta (Siyah & Sarı)', 'Siyah ve sarı rafya ipten dalga desenli örgü; altın rengi toka, püskül süs ve deri saplar.', 'canta', array['/products/dalga-desenli-canta-siyah-1.webp', '/products/dalga-desenli-canta-siyah-2.webp'], 6),
  ('Valentino Model Rafya Çanta (Gri & Sarı)', 'Gri ve sarı rafya ipten dalga desenli örgü; altın rengi toka, deri saplar ve askı.', 'canta', array['/products/dalga-desenli-canta-gri-1.webp'], 5),
  ('Bambu Yuvarlak Çanta', 'Krem bambudan yuvarlak gövde, taba deri kapak, askı ve püskül.', 'canta', array['/products/hasir-yuvarlak-canta-1.webp'], 4),
  ('Ahşap Boncuk Saplı Bambu Çanta', 'Bal rengi bambudan yuvarlak çanta, iri ahşap boncuklardan sap.', 'canta', array['/products/boncuk-sapli-yuvarlak-canta-1.webp'], 3),
  ('Büzgülü Örgü Çanta', 'Bej makreme ipinden örgü gövde, lacivert dalga şerit; ahşap boncuk ve püsküllü bağcık.', 'canta', array['/products/buzgulu-orgu-canta-1.webp'], 2),
  ('Gri Çanta & Şapka Takımı', 'Gri tonlarında makreme ipinden örgü çanta ve fiyonklu yazlık şapka, takım olarak hazırlandı.', 'canta', array['/products/gri-canta-sapka-takimi-1.webp'], 1)
)
insert into public.products (title, description, category, images, sort_order)
select y.title, y.description, y.category, y.images, base.m + y.ord
from yeni y, base
where not exists (select 1 from public.products p where p.title = y.title);

commit;

# FormCoach yol haritası

İsteklerin geliş sırasıyla. ✅ tamam · 🔜 sırada · ⏳ seni bekliyor · ⏸ dış engel

| # | İstek | Durum | Not |
|---|---|---|---|
| 1 | Uygulamayı yazılım + antrenörlük gözüyle kontrol et, eksikleri söyle | ✅ | |
| 2 | Gerekli kodlamaları yap, önizleme / sabit link ver | ✅ | |
| 3 | Profesyonel görünüm, büyük banner ve footer'lar | ✅ | |
| 4 | Çubuk adam yerine gerçek branş görselleri | ✅ | Tenis ve bisiklet fotoğrafı ⏳ |
| 5 | 3D form analizini gerçek videoyla test et | ⏳ | Sen squat / sıçrama videosu çekince |
| 6 | Cloudflare Workers'a taşı: hesap, senkron, telefona kurulum | ✅ | |
| 7 | GitHub deposu + otomatik yayın | ✅ | |
| 8 | D1 veritabanı | ✅ | |
| 9 | Free: sınırsız 3D analiz | ✅ | |
| 10 | Pro: analize göre eksikleri kapatan program + online koçluk | 🔜 | Koç paneli Strava verisi göstermeyecek (Strava kuralı) |
| 11 | Akıllı saat: Strava ve Polar bağlantısı | ✅ kod / ⏳ anahtar | Strava/Polar uygulaması + Cloudflare secret'ları. Garmin API ⏸ (başvurular kapalı) |
| 12 | Saati Bluetooth ile bağla, canlı nabız, seans kaydı | ✅ | Garmin + Bluefy ile test ⏳ |
| 13 | Girişte saat bağlama ekranı | ✅ | |
| 14 | Adım adım kurulum soruları + tanıtım | ✅ | |
| 15 | Koşu: hedef mesafeyle uyumlu sorular | ✅ | |
| 16 | Tüm branşları tek tek kontrol et, mantıksız hesapları düzelt | ✅ | Ayrıntı aşağıda |
| 17 | Her harekete kilo ve zorluk (koç gibi) | ✅ | Sonraki adım: set sonrası geri bildirimle otomatik kilo ayarı 🔜 |
| 18 | Sadece sporla ilgilenen AI koç paneli | 🔜 | Bir AI API anahtarı gerekecek; saat/Strava verisi AI'a verilmez |
| 19 | Önerilen hareketlerin videoyla gösterilmesi (Nike Training gibi) | 🔜 | Video içerik kaynağı gerekli |
| 20 | Eldeki malzemelerle günlük beslenme planı | 🔜 | |
| 21 | Rızayla ilerleme kaydı / hata videosu saklama | 🔜 | |
| 22 | Mağaza uygulaması (Apple Health, Health Connect, iPhone'da Bluetooth) | 🔜 | |
| 23 | Aydınlatma metni / gizlilik politikası uzman kontrolü | ⏳ | Taslak hazır: /gizlilik.html |
| 24 | Maç / meşgul günlere göre antrenmanı yeniden düzenle; sıkıştırma; kaçırınca rahatlat (koç gibi) | ✅ | Plan → "Bu haftan", Bugün → "Yapamayacağım", kurulumda sabit haftalık program. Yazarak anlatma ("Salı maçım var") AI koç paneliyle gelecek 🔜 |

## 18 Aralık 2026 branş kontrolünde düzeltilenler
- Koşu: düşük hacimde koşular eşit dağılıyor; uzun koşu oranı mesafeye göre (5K %25 → maraton %33); haftada ayrı kuvvet günü yoksa kuvvet kolay koşunun sonuna ekleniyor; başlangıçta 3 günün 3'ü de koşu.
- Basketbol/voleybol: sıçrama seanslarında yazan "toplam yer teması" artık gerçekten hareketlerin toplamı ve bütçeyi aşmıyor; depth jump orta seviyeden itibaren; aynı hareket iki kez yazılmıyor; başlangıçta "kontrast" açıklaması düzeltildi.
- Voleybol libero: smaç ve blok sıçraması yerine savunma, ilk adım ve plonjon çalışması.
- Futbol: maç yoksa "maçtan 3 gün önce" yazısı yerine doğru açıklama.
- Tenis: 4 günlük programda kondisyon seansı eksikti, eklendi; omuz/dirsek koruma güç seansına da eklendi; servis-vole stiline özel drill.
- Fitness: gövde ve yardımcı hareketler artık ana kaldırışlarla aynı set/tekrarı almıyor (ör. dead bug 3×5 yerine 3×8/yön); alt/üst gövde günleri sırayla.
- Genel: "başlangıç seviyesi" notu yalnızca gerçekten hareket değiştiğinde görünüyor.


## 18 Aralık — 2. tur
- ✅ **#10 Pro düzeltici program:** son 6 haftadaki 3D test bulguları (diz içe kaçışı, sert iniş, squat mekaniği, pelvis düşüşü, tek bacak dengesi, baş pozisyonu, omuz/kalça seviye farkı) hedefli bloklara çevrilir; haftada 3 gün ısınmada 10–12 dk. Ağrı varsa hareketler güvenli alternatife döner. 3 hafta sonra yeniden test hatırlatması ve önceki teste göre ilerleme tablosu. Ücretsiz kullanıcı bulguları görür, blok eklenmesi Pro.
- ✅ **#17 Otomatik kilo ayarı:** "Tamamladım" sonrası Kolay (+%2,5) / Tam (aynı) / Zor (−%5); ana kaldırış bazında birikir (%60–150 sınırlı).
- ✅ **Dosyadan antrenman yükleme:** Strava (Export GPX/Original) ve Garmin Connect (Export to TCX) dosyaları cihazda okunur; süre, mesafe, nabız, bölgeler, TRIMP, RPE ile yük hesabına girer. Aynı antrenman iki kez kaydedilmez. FIT desteği 🔜.
- ⏸ **#18 AI koç:** kullanıcı isteğiyle sona bırakıldı. Kararlar: sadece branş/antrenman verisi/beslenme konuşur, sohbete girmez; günlük mesaj sınırı (ör. ücretsiz 3, Pro 20); kullanıcı başı mesaj ve maliyet veritabanında tutulur ve admin panelinden izlenir.

## 18 Aralık — Tasarım v2
- ✅ Açık, ferah tema: açık gri zemin, beyaz kartlar, kobalt mavi vurgu; fotoğraflı alanlar koyu ve tam ekran.
- ✅ Yeni yazı tipleri (uygulama içinde, internetten yüklenmiyor): Archivo (geniş başlıklar) + Inter.
- ✅ Açılış animasyonu: logo daralıp genişler, nabız çizgisi çizilir, ekran yukarı kayar (oturum başına bir kez, dokununca geçilir, "hareketi azalt" ayarında kapalı).
- ✅ Hap şeklinde butonlar, sekmeler arası yumuşak geçiş, sade alt menü.
- ⏸ Bluetooth (web) iPhone'da Garmin'i göstermiyor (iOS, telefona bağlı saati web aramasında gizliyor). Mağaza uygulamasında Apple Health + yerel Bluetooth ile çözülecek.

## 18 Aralık — Kolay kullanım (1. tur)
- ✅ **Rehberli antrenman modu:** tek hareket / tek ekran; büyük kilo ve tekrar, set göstergesi, "Seti tamamladım", otomatik dinlenme sayacı (+15 sn / geç, bitince titreşim), ekran kapanmaz, sonunda zorluk sorusu → kayıt + kilo geri bildirimi. Dinlenme süreleri hareketten çıkarılıyor (ağır ana kaldırış 2–3 dk).
- ✅ **Sade Bugün ekranı:** ortada tek kart (bugünün antrenmanı + büyük Başlat), hareket listesi isteğe bağlı açılıyor; canlı kayıt, dosya yükleme ve saat bağlantısı "Diğer" altında.
- ✅ **Hızlı check-in:** her ekranda tek soru, emojili seçenekler, ~20 sn; HRV/nabız sadece saati olana soruluyor; dünkü antrenman kayıtlıysa sorulmuyor.
- ✅ Uyarlama mesajları sade dilde ("her hareketten 1 set çıkardık…"); HRV/nabız girmeyene teknik etiketler gösterilmiyor.
- 🔜 Sıradakiler: terimler (RIR, TRIMP, eşik…) sade dil + dokun-açıkla, plan günü menüsü, profil bölümlere ayrılması, form testi rehberi.

## 18 Aralık — Canlı sesli koç
- ✅ Form testi sekmesinde "Canlı sesli koç": telefon karşıda, kulaklıktan Türkçe sesli yönlendirme (tarayıcının kendi sesi, internet/ücret yok).
- ✅ Squat (önden/yandan): tekrar sayma, "Biraz daha derine in", "Dizlerini dışarı it", "Göğsünü kaldır, sırtını dik tut", "Topuklarını yere bas".
- ✅ Deadlift (yandan/önden): tekrar sayma, "Barı bacaklarına yakın tut", "Kalçan önden kalkıyor…", "Sırtını düz tut…" (dolaylı işaret), "Üstte kalçanı tam kilitle", tutuş genişliği.
- ✅ Set sonu: tekrar sayısı + hangi tekrarda ne bozuldu + ağırlık önerisi (son tekrarlarda form bozulduysa / belirgin yavaşladıysa azalt; temiz ve sabit tempoysa artır). 12 sn hareketsizlikte set kendiliğinden biter.
- ⚠️ Tek kamerayla bel yuvarlanması kesin ölçülemez; dolaylı işaretler kullanılıyor. Gerçek videolarla eşik ayarı yapılacak.
- 🔜 Sıradaki hareketler: lunge, şınav, hip thrust, overhead press, bench (yandan); rehberli antrenman ile birleştirme (o anki harekete göre koç otomatik açılsın).

## 18 Aralık — Kurulum sadeleştirme
- ✅ Kurulumdan ağrı/sakatlık ve sağlık ön kontrol soruları kaldırıldı (13 → 11 adım). Profilde "Ağrı ve sağlık (isteğe bağlı)" altında kapalı duruyor.
- ✅ Ağırlık sorusu: kg + set + tekrar (ör. 100 kg, 3 set, 5 tekrar). 3+ set yapılabildiyse 1RM hesabına 1 tekrar yedek eklenir.
- ✅ Ekipman seçeneklerine görseller: salon (deadlift fotoğrafı), ev (dambıl/kettlebell çizimi), ekipmansız (yoga fotoğrafı).
- ✅ Bisiklet ve tenis için uygulama tarzında çizilmiş görseller (img/cycling.jpg, img/tennis.jpg).

## 18 Aralık — İlk gün düzeltmesi
- ✅ Kurulum sonunda "İlk antrenmanın ne zaman olsun? Bugün / Yarın" sorusu. İlk seans seçilen güne konuyor.
- ✅ Kurulumdan önceki günler "yapıldı" ya da "kaçırıldı" sayılmıyor. İlk (yarım) hafta kalan güne oranla planlanıyor (ör. cuma başlangıç, 4 günlük program → bu hafta 2 seans), tam program pazartesi başlıyor.
- ✅ İlk hafta yumuşak giriş (kuvvet branşı hariç): kolay seanslar önce, en fazla 1 zorlu seans.
- ✅ Dinlenme gününde "Bugün antrenman yapmak istiyorum": haftadaki sıradaki seans bugüne alınır, yoksa ek seans eklenir. Yarın başlayacak kullanıcıya "Bugün başlamak istiyorum".
- ✅ Eski profiller için tek seferlik geçiş: antrenman geçmişi yoksa program bugün başlar.
- 🔜 Doğal dille yönetim ("bu hafta salı maçım var", "bugün yorgunum") AI koç ile gelecek.

## 18 Aralık — AI koç (yazılı sohbet) ✅ #18
- ✅ "Koç" sekmesi: kullanıcı yazıyla konuşur ("pazartesi işim var", "deadliftte arka bacağımda ağrı var", "yorgunum", başka uygulamadaki planı yapıştırma). Model: Claude Haiku 5.5 (Cloudflare değişkeni AI_MODEL ile değiştirilebilir).
- ✅ Koç planı araçlarla gerçekten değiştirir: gün durumu (meşgul/maç/müsait/kaçırıldı/yapıldı, istenirse her hafta), bugünü hafiflet/toparlanma/dinlen, seansı bugüne al, ağrı bölgesi, set kaydı, kaldırış kilosu, yapılan antrenmanı kaydet, gün sayısı/seviye/ekipman/branş.
- ✅ Kapsam: sadece antrenman/toparlanma/beslenme; konu dışına tek cümle ret; teşhis yok, ağrıda yönlendirme.
- ✅ Bağlam: profil, hafta planı, check-in (14 gün), kaydedilen antrenmanlar ve set geri bildirimleri, sesli koç setleri, form testi. Strava verisi asla gönderilmez.
- ✅ Sınır ve maliyet: günlük mesaj sınırı (ücretsiz 10, Pro 60; değişkenlerle ayarlanır), ai_usage tablosunda kullanıcı başı mesaj/token; yönetici (ADMIN_EMAIL) Profil'den maliyet raporunu görür.
- ✅ KVKK: koç ilk açılışta ayrı açık rıza; Profil'den geri alınabilir; gizlilik politikasına AI bölümü eklendi; hesap silinince kullanım kayıtları da silinir.
- ✅ Rehberli antrenmanda her setten sonra "Son set nasıldı?" (çok kolay / tam / çok zor / tamamlayamadım): sonraki setin kilosu anında ayarlanır, set kayıtları antrenmana ve koça gider, kilolar otomatik güncellenir.
- ⏳ Kullanıcının yapacağı: Anthropic Console'dan API anahtarı → Cloudflare'de ANTHROPIC_API_KEY (Secret) ve ADMIN_EMAIL (Text) değişkenleri.

## 18 Aralık — Tasarım v3 (sadeleştirme)
- ✅ Yazı ölçeği küçültüldü: sayfa başlığı 26 px, kart başlıkları 17 px, gövde 15 px; geniş/esnetilmiş başlık fontu uygulama içinden kaldırıldı (sadece logoda ve büyük sayaçlarda).
- ✅ Sekmelerdeki dev fotoğraflı başlıklar yerine kompakt sayfa başlığı + küçük bilgi etiketleri.
- ✅ Sekme altlarındaki "Bu program sana ne kazandırır?" paneli ve site footer'ı uygulama içinden kaldırıldı (footer sadece karşılama sayfasında).
- ✅ Plan: önce hafta şeridi ve günler; hafta düzenleme ve "Programın ayrıntıları" (tempolar, nabız bölgeleri) katlanır bölümlerde; dinlenme günleri ince satır.
- ✅ Form testi kartları sade liste; butonlar ve kartlar daha kompakt.

## 18 Aralık — Bilimsel program revizyonu + analiz
- ✅ Kontrast antrenman (ağır set → 3–4 dk → sıçrama) futbol, basketbol, voleybolda gerçek eşleşme; rehberli antrenmanda setler sırayla. Basketboldaki "30–60 sn" hatası düzeltildi (meta-analiz: 0–1 dk sıçramayı düşürür, ~3–7 dk en iyi).
- ✅ Dayanıklılık sporcuları: ilk 6 hafta orta yük (8–10), sonra ağır (4–6, ≥%80–85 1RM), yarışa ≤2 hafta bakım dozu. Koşu/triatlon: tek bacak ağırlıklı (Bulgarian split squat ana kaldırış, tek bacak RDL, step-up, ayak bileği ve kalça stabilitesi, pogo). Bisiklet: yarım squat 4×4–6.
- ✅ Futbol: Nordic düşük hacim (1–2 set × 3–5) — araştırmada yüksek hacimle benzer kazanım. Yüzme kara: durarak uzun atlama (çıkış), sağlık topu göğüs pası.
- ✅ Yeni branş: Triatlon (mesafe, haftalık saat, zayıf branş; yüzme CSS, uzun bisiklet, brick, eşik koşu, uzun koşu, triatlet kuvvet).
- ✅ Kettlebell kuvvet-kondisyon devresi (snatch+push press, front squat, tek kol row, farmer walk, swing; 3–5 tur) ve snatch 15:15 intervali; rehberli modda tur tur.
- ✅ Düzeltici programlar kanıta dayalı açıklamalarla (diz içe kaçışı: kalça + ayak bileği + iniş tekniği; baş pozisyonu: derin boyun fleksörü + kürek kemiği, ≥8 hafta; kısa ayak egzersizi).
- ✅ Ücretsiz analiz: günde 3 (video raporu + canlı koç), Pro sınırsız. Sunucu: FREE_ANALYSES_PER_DAY.
- ✅ Canlı sesli koçta "Otomatik": hareket (squat/deadlift) ve çekim açısı (önden/yandan) ilk tekrarda kendiliğinden tanınıyor.
- 🔜 Koşucu ayak basışı (pronasyon) analizi için arkadan çekim testi; lunge/şınav için sesli koç.

## Koşu ve iniş analizi (arkadan çekim)
- ✅ Yeni test: **Koşu adımı (arkadan)**: koşu bandında arkadan çekim. Ayağın içe basması (topuk–baldır açısı, yaklaşık 2D), basışta diz içe kaçışı, pelvis düşüşü, çapraz basış, kadans (adım/dk).
- ✅ Sıçrama testine **arkadan** görünüm: inişte diz içe kaçışı + ayağın içe basması. Sıçrama yüksekliği uçuş süresinden (cm, ±hata payı) zaten var.
- ✅ Yeni düzeltici blok: **Ayak kontrolü** (short foot, calf raise, tek bacak denge, yan yürüyüş).
- 🔜 Program hareketlerinin canlı analizi (row, curl, lateral raise, şınav, lunge), canlı ekranda form puanı.

## Vücut analizi ve beslenme
- ✅ Form testi sekmesinde **Vücut analizi ve beslenme** kartı. Boy, kilo, bel, boyun (kadında kalça), adım ve hedef girilir.
- ✅ Yağ oranı: mezura varsa Navy formülü (±3,5). Yoksa **kamerayla otomatik tarama**: önden durunca kendiliğinden çeker, sesle yan döndürür, siluetten çevre tahmini yapar (±5). Boy-kilo tahmini yalnızca makullük kontrolü.
- ✅ Beslenme: Mifflin-St Jeor / Katch-McArdle + adım + plandaki antrenman günleri. Antrenman ve dinlenme günü için ayrı kalori ve makrolar. Güvenli alt sınırlar; yağ oranı düşükse açık verilmez.
- ✅ AI koç bağlamına vücut ve beslenme hedefleri eklendi. Boy kurulumda soruluyor.
- 🔜 360° döndürerek tarama (şimdilik önden + yandan), 2 haftalık tartıya göre otomatik ayar.

## Soldan açılan menü
- ✅ Üst barda ☰ düğmesi (masaüstünde yan menüde "Tüm araçlar"). Gruplar: Analiz, Antrenman, Bağlantılar. Vücut analizi ayrı sayfaya taşındı; Form testi sekmesinde ona giden kısa bir kart var.

## Seti tekrar izle
- ✅ Canlı sesli koçta her set cihaz belleğine kaydedilir (MediaRecorder; hiçbir yere gönderilmez). Set sonunda "Tekrar izle": video + kayıtlı iskelet, uyarı anı çipleri ("3. tekrar: Barı vücuduna yakın tut") ile o ana 1 sn önceden yavaş çekimde atlama, hatalı bölüm kırmızı, ileri-geri kaydırma.
- ✅ Deadlift kamera talimatı: hafif çapraz (30–45°), plaka kapatmasın.
- 🔜 İsteyen kullanıcı için videoyu telefona kaydetme.

## Bench press canlı koç
- ✅ Yandan çekim. Dirsek açısıyla tekrar sayımı; göğse inmeme, dirseklerin fazla açılması (3D gövde–üst kol açısı >82°), bilek dirseğin üstünden kayması, kalça kalkması, göğüste sektirme, üstte kilitlememe. Otomatik modda yatar pozisyon görülünce kendiliğinden bench press'e geçer. Tekrar izle'de hatalı bölge kırmızı.

## Yüzdelik form puanı ve kamera güveni
- ✅ Her tekrara 0–100 form puanı (bileşenler kademeli: kabul edilebilir aralıkta ceza yok, belirgin hatada tam ceza). Set sonunda ortalama puan + bant (çok iyi / iyi / kabul edilebilir / geliştirilmeli); yalnızca belirgin hatalar sayılır, küçükler "hafif" diye geçer.
- ✅ Takip güveni (vücudun karedeki büyüklüğü + eklem görünürlüğü). Düşükse ince uyarılar susar, cezalar yarıya iner, bir kez "telefonu yaklaştır" denir, özet "ölçümler yaklaşık" der.
- ✅ Bench eşikleri gevşetildi (bilek 36°, dirsek 88°, derinlik 110°).

## Barbell / Pendlay row canlı koç
- ✅ Yandan. Dirsek açısıyla tekrar; başlangıç gövde açısı (3D, yataydan; row ≤60°, Pendlay ≤30°), tekrar içi gövde salınımı (body english), barın karna gelmesi, kontrolsüz iniş; yüzdelik puan. İlk iki tekrarda gövde yere paralel ve bar yere iniyorsa Pendlay row'a geçer. Otomatik modda öne eğikken dirsek çekişi görülünce row algılanır.

## Diz dışa açılması (varus)
- ✅ Sıçrama inişi (önden/arkadan), koşu basışı ve tek bacak squat'ta dizin dışa açılması ölçülüyor (>10° hafif, >15° belirgin). Yeni düzeltici blok "Diz hizası": Copenhagen adduktor plank, split squat (diz 2. parmak hizasında), tek bacak denge, kısa ayak.

## Sadeleştirme (21 Aralık)
- ✅ 10 branş yerine 4 hedef: Kuvvet ve kas, Koşu, Genel fitness, Duruş. (Eski branş programları kodda duruyor; menüden kalktı, eski kullanıcıların planı bozulmaz.)
- ✅ Kurulum 8 adım: hedef, 2–3 kısa soru, seviye, gün, ekipman, ağırlıklar (yalnız ekipmanlıysa), yaş-kilo, saat. Branş ve takvim ve yarış hedefi adımları kalktı. Hedef önceden seçili gelmez.
- ✅ Alt menü 4 sekme: Bugün, Plan, Form testi, Profil. AI koç sekmesi ve vücut analizi menüden kaldırıldı (kod duruyor). Saat bağlantısı + hazırlık skoru ve video form testleri kaldı. Açılış ekranı Bugün.

## Branş-önce yapı (21 Aralık, ikinci tur)
- ✅ İlk açılış: "Branşını seç" fotoğraflı branş kartları (10 branş). Karta dokununca o branşın kısa soruları başlar (branş adımı atlanır).
- ✅ Bugün ekranı branş merkezi: üstte "<Branş> analizleri" (branşa uygun testler: koşu/triatlon → koşu adımı; takım sporları → sıçrama ve iniş; kuvvet → canlı sesli koç…), altında bugünün antrenmanı, yanında saat verisi ve hazırlık. "Branşı değiştir" Profil'e götürür.
- ✅ Profil yeniden branş kartlarıyla. 4 hedef yapısı kaldırıldı.

## Koç sesi (21 Aralık)
- ✅ Voice yeniden yazıldı: önce kayıtlı ses klibi (uygulamayla gelen voice/manifest.json ya da kullanıcının cihazda kaydettiği), yoksa cihaz sesi. Cümleler parça parça çalınır; sayılar "Bir, İki…" klibiyle.
- ✅ Cihaz sesi seçimi: en kaliteli Türkçe ses otomatik seçilir (Gelişmiş/Premium/Yelda), elle seçilebilir, hız ayarı; hız 1,08 → 1,0.
- ✅ Menüde "Koç sesi" sayfası: 66 sabit cümle (sayılar, kurulum, squat, deadlift, bench, row, set sonu) tek tek kaydedilir, dinlenir, silinir. "Kayıtları indir" tek .zip verir (m4a + manifest.json). Zip voice/ klasörüne konunca tüm kullanıcılar bu sesi duyar.
- ✅ Set sonu konuşması parçalı: "Set bitti. Beş tekrar. Formun iyi. <öneri>" (puan ekranda).
- 🔜 Kullanıcının kayıtlarını voice/ klasörüne ekle.

## Kullanıcı geri bildirimi düzeltmeleri (21 Aralık gece)
- ✅ Koşu: her planda kuvvet var. Ayrı kuvvet günü yoksa (3 gün) kuvvet bloğu kolay koşuya, yoksa kalite gününe eklenir ("+ kuvvet"); 5+ günde ikinci doz kolay koşuya.
- ✅ Ekipman adımı: yapay görünen ev illüstrasyonu yerine renkli ikonlu kartlar (salon mavi, ev yeşil, ekipmansız turuncu).
- ✅ Renk: sayfa başlıkları branş renginde degrade bant, kart başlıkları koyu mavi, bugünün antrenmanı kartı mavi tonlu, analiz satırlarında renkli ikonlar.
- ✅ Geri tuşu: üst barda ‹ (uygulama içi geçmiş) + iPhone kaydırarak geri / tarayıcı geri.

## Bilimsel dayanak bildirimi
- ✅ Plan sekmesinde "Bilimsel dayanak" kartı: "hakemli bilimsel çalışmalarda test edilmiş antrenman yöntemlerinden derlenmiştir…" + branşa göre kaynak çalışmalar (yazar, yıl, dergi). Kurulum sonu ve branş seçimi ekranında da kısa ifade.
- ⚠️ İfade bilinçli olarak "yöntemler test edildi" diyor; FormCoach programının kendisi klinik çalışmada test edilmedi. Uzman onayı alınınca "uzman onaylı" ibaresi eklenecek.

## Ağırlık verisi ve kuvvet–dayanıklılık koordinasyonu
- ✅ Kurulumda ağırlık sorusu kaldırıldı. İlk antrenmanda deneme ağırlığı (vücut ağırlığına göre) verilir; rehberli antrenmanda her setten sonra "Bu sette ne yaptın? kg / tekrar" girilir. Girilen veriyle aynı seansın sonraki seti ve sonraki antrenmanların yükleri (Epley tahmini maksimum) güncellenir.
- ✅ Tüm branşlar: ağır kuvvet gününün ertesi gün interval/eşik/uzun seans planlanmaz; kuvvet bloğu yalnız kolay seansa eklenir (aynı gün zorlu seans + kuvvet yok). 3 günlük koşuda interval yerine "kolay koşu + kuvvet". 450 kombinasyonda ihlal 0.

- 2026-12-21: Pro teklif ekranı (249 TL/ay, 1.790 TL/yıl, 7 gün deneme); AI limitleri ücretsiz 3, Pro 15 mesaj/gün. Satın alma App Store sürümünde (StoreKit) bağlanacak.
- 2026-12-22: Kademeli açılış: yalnızca Koşu açık (LIVE_BR). Diğer branşlar "Yakında" + "Açılınca haber ver". Kodlar duruyor; açmak için id LIVE_BR listesine eklenir.
- 2026-12-24: Koş-yürü modu (başlangıç / son 2 ayda düzenli koşmayan / haftalık <10 km): nabız kuralı, haftalık ilerleyen koşu bölümleri, ilk 4 hafta eşik/interval yok.
- 2026-12-24: Isınma/soğuma blokları (her hareket nasıl yapılır, dinamik/statik açıklaması); analiz sonucunda "Önerilen çalışmalar" (adımlar, ne zaman, video arama); ayak basışı içe/dışa tutarsızlığı düzeltildi.
- 2026-12-24: Kanıta dayalı koşu ısınması (RAMP): kolay koşuda 8 dk, kaliteli seansta ~20 dk (kolay koşu, dinamik hareketlilik, aktivasyon, pogo, açılma). Kaynaklar: McGowan 2015, Jeffreys RAMP, Kay ve Blazevich 2012, Panascì 2024, pliometrik ısınma 2020, Goulding 2023.
- 2026-12-24: Koşu rehberi sayfası (yoğunluk dağılımı, yük artışı, sık hatalar, soğuma gerçekleri, hedefe göre beslenme), hedef gerçekçiliği kartı (3 ay/6 ay/1-3 yıl tahmin, ara hedefler), yeni kurulum soruları (koşu geçmişi, amaç), 7 yeni kaynak.
- 2026-12-24: Gemini Bölüm 1 görselleri (5 test fotoğrafı) Form testi kartlarına ve Bugün analiz kartına eklendi; işleyiş değişmedi.
- 2026-12-24: Gemini Bölüm 2 (ekipman fotoğrafları) kurulumdaki ekipman kartlarına eklendi.
- 2026-12-24: Gemini Bölüm 3 (sinematik koşucu) açılış ekranına eklendi.
- 2026-12-24: Gemini Bölüm 4 ikon seti (15 SVG) menü, bilimsel dayanak, canlı koç, ısınma/soğuma ve beslenme başlıklarında kullanılıyor; dosyalar public/img/icons altında.
- 2026-12-24: Gemini Bölüm 5 (theme-premium.css) incelendi; sadece gölge/odak halkası kısmı uyarlandı. Köşe, renk, arka plan ve kart kaydırma kuralları alınmadı (hap butonları, koyu branş kartları, kamera sahnesi ve mavi ana renk bozuluyordu). Orijinal dosya kaynak/ altında.
- 2026-12-24: Canlı form testinde ön kamerada yazılar ters görünüyordu; ayna efekti artık sadece görüntüye ve iskelete uygulanıyor, yazılara değil.
- 2026-12-24: Sadeleştirme: Bugün kartında hareketler açık görünür (Hareketleri gör butonu kalktı); 'Ertele: Yarın / gün' çipleri eklendi (seçilen güne taşır, motor zorlu-zorlu yan yana gelirse en yakın uygun güne koyar); 'Bugün yapamayacağım' -> 'Bu hafta yapamayacağım'. Analiz kartı Bugün'den kaldırıldı; Form testi sekmesi '3D analiz' oldu ve iki net yol var: Hareketi seç / Hareketimi tanısın.
- 2026-12-24: Koşu seviye testi: koşu bandında kademeli test (5 dk ısınma, 3 dk kademe, +1 km/s, %1 eğim), telefon bant ekranında, sesli komutlar, her kademe sonunda konuşma testi + Borg CR10 zorluk; saat varsa tur sonu nabzı. Sonuç: VT1/LT2 hızları, test tabanlı tempolar ve nabız bölgeleri, 5K/10K/yarı tahmini; 8 haftada bir yenileme kartı. Koşu sonrası geri bildirim: nasıldı + neresi zorlandı (nefes/bacak/ağrı/hiçbiri) -> hacim ayarı; ağrıda anatomik çizimden bölge seçimi -> 28 gün destekleyici kas bloğu + hareket değişimi (kaval, aşil, diz önü, diz dışı, topuk, arka uyluk, kalça, bel). 8 yeni kaynak.
- 2026-12-24: Seviye testinde koşarken hiçbir şey işaretlenmiyor; her kademe test bitince puanlanıyor (konuşma + 1–10 zorluk). Saat tuşuna basma gerekmiyor: nabız yayını varsa otomatik, yoksa kademe bitiş saatleri gösteriliyor. Yaklaşan yarışlar sayfası (6 yarış, teyitli/tahmini etiketli, elle doğrulanmış) + kendi yarışını ekle; seçilen yarışa göre temel/gelişim/zirve/taper evreleri; maratonda 3 haftalık taper. Kolay ve uzun koşularda 'mümkünse dışarıda' notu. 2 yeni kaynak.
- 2026-12-24: Seviye testi sonrası saat kaydı (TCX/GPX) yüklenince her kademenin son 30 sn nabız ortalaması otomatik dolduruluyor; dosyadaki en yüksek nabız maks nabız olarak alınıyor.
- 2026-12-24: Yarış listesi public/races.json dosyasına taşındı (uygulama açılışta çeker, yoksa gömülü listeyi kullanır). Haftalık otomatik görev bu dosyayı günceller.
- 2026-12-24: Telefonla GPS koşu kaydı (mesafe, süre, anlık/ortalama tempo, km dilimleri sesli, rota yalnızca cihazda; bugünün koşusunu tamamlar ve geri bildirim sorar). Yasal metin taslakları public/yasal/: gizlilik, KVKK aydınlatma, açık rıza, kullanım şartları, abonelik/mesafeli satış, hesap silme. [KÖŞELİ PARANTEZ] alanları doldurulmalı, hukukçu kontrolü gerekli.
- 2026-12-24: Tipografi ve metin düzeni v2: koyu sakin üst alan, tek ölçek (28/22/18/15.5/14/12.5), gün adları başlık, tam gün adlı haftalık şerit, RPE yerine 'zorluk x/10', düzgün cümleler. Alt menü 'Bugün' -> 'Giriş'; Giriş'te önce seviye testi (neden, nasıl, kaynaklar), test sonrası 'Seviyen' ve 'Hedefin' kartları. Hazırlık rozeti veri yoksa gizli.
- 2026-12-24: Renk paleti siyah-beyaz-kırmızı: vurgu #E10A23 (butonlar, seçili durum, ikonlar), metinler siyah/gri, üst alan siyah. Önceki mavi tema: git geçmişinde 8a9b31c.
- 2026-12-24: Kolay/uzun/tepe sprintli koşularda hız (bantta km/s) + nabız aralığı + 'nabız X üstüne çıkarsa hızı düşür' kuralı; test öncesi nabız tahmini olarak etiketli. Tepe sprintinde test sonrası kesin bant hızı. GPS kaydında sesli koç: hedef tempodan hızlı/yavaşsa ve canlı nabız zone 2 üstündeyse uyarır.
- 2026-12-24: İlk (yarım) hafta netleşti: başlamadan önceki günler 'Program başlamadan önce' olarak sade satır, üstte 'İlk haftan' açıklaması (kalan günde kaç antrenman, tam program pazartesi), plan altında 'Gelecek hafta (önizleme)'.
- 2026-12-24: Geçmiş günlerde planlanıp 'yapıldı' işaretlenmeyen (ve o gün kayıt olmayan) seanslar artık yapılmış sayılmıyor: 'Yapılmadı' görünür, yer varsa haftanın kalanına taşınır; 'Bu antrenmanı yaptım' ile düzeltilebilir.
- 2026-12-24: Art arda antrenman sınırı: yeni başlayan en fazla 2, diğerleri 3 gün üst üste. Hafta ortasında yeniden planlamada kesin kural (sığmayan seans haftaya kalır, sıkıştırılmaz); tam haftada 5 güne kadar tercih, 6 günde serbest.
- 2026-12-24: 'Başka antrenman yaptım' (kolay / zorlu koşu / ağır kuvvet + süre): bugün, geçmiş günler ve programdan önceki günler için. Plan gerçekte yapılana göre yeniden kurulur (ağır kuvvetin ertesine zorlu yok, art arda sınırı). Haftalık gün seçiminde seviyeye göre öneri: başlangıç 3 (en çok 4), orta 3–5, ileri 4–6; 48–72 saat toparlanma notu.
- 2026-12-24: Tepe sprintli kolay koşu adım adım: 1) kolay koşu km + yaklaşık süre, 2) sprintler (kaç kez, süre, eğim, kesin hız, aradaki yürüyüş), 3) soğuma; bant güvenlik notu; zorluk gösterimi düzeltildi. Kolay ve uzun koşuya yaklaşık süre eklendi; test öncesi hızın kaynağı yazıyor.
- 2026-12-24: Sadece koşu olan kolay günlerde, ertesi gün zorlu antrenman ya da kuvvet yoksa 'İsteğe bağlı: 15 dk kuvvet' (baldır, split squat, yan plank, köprü; ekipman ve sakatlığa göre). Plana sayılmaz.
- 2026-12-24: Her koşu gününde 'Nerede koşacaksın? Dışarıda / Koşu bandında' seçimi. Metin o güne göre: dışarıda sadece dk/km, bantta sadece km/s + eğim; ısınma da buna göre. Seçilmemişse öneri: kolay/uzun dışarıda, eşik/interval/fartlek bantta.
- 2026-12-24: Kuvvet içeren günlerde 'Kuvveti nerede yapacaksın? Spor salonu / Evde (dambıl) / Ekipmansız-dış alan' seçimi; hareketler ve ağırlıklar o güne göre değişir.
- 2026-12-24: Koşucu kuvvet seansına kontrast (kompleks) eşleşme: orta/ileri seviyede 6. haftadan sonra ağır split squat seti → 3–4 dk → pogo sıçraması; yeni başlayanda ve yarışa ≤2 hafta kala ayrı. Kaynak: Li ve ark. 2019, Seitz ve Haff 2016.
- 2026-12-25: Proje hafızası repoya taşındı: CLAUDE.md (kurallar, dokunulmazlar, dürüst ifade, teknik tuzaklar), docs/ (urun, mimari, tasarim, kaynaklar), tests/plan_testleri.js (540 kombinasyon + koordinasyon, node ile), tools/build.sh (kaynak → public/index.html), .claude/commands (yayinla, test).
- 2026-12-25: Menünün altında sürüm etiketi (derleme tarihi + commit); public/_headers ile index.html ve races.json için Cache-Control: no-cache.
- 25.12.2026: Tıklamada sayfa üste kaymıyor (kayıt ve plan); seviye verisi yoksa plan yok (seviye testi veya son koşu süresi istenir); başlangıç öncesi günler tek satıra toplandı.
- 25.12.2026: Alt menü MAC+ tarzı (Giriş, Plan, ortada Koş, Koç, Menü); sol çekmece kaldırıldı, araçlar Menü sayfasında. Koyu premium tema. Escape tuşu hatası düzeltildi.
- 25.12.2026: Seviye testi koşu ekranı: net talimat (bandı bu hıza ayarla), tempo, sonraki hız, 10 sn kala kırmızı uyarı ve sesli komut, testin tüm kademe listesi.
- 25.12.2026: Seviye testi: tarayıcı nabzı canlı alamıyorsa testten önce 'test bitince nabızları soracağız' bilgisi.
- 25.12.2026: Seviye testi kalıcı: puanlama ekranı her girişte kaydedilir, sayfa yenilense de (Garmin Connect'e gidip dönme) kaybolmaz; uygulanan testler profile.ztHist geçmişine yazılır.
- 25.12.2026: Sürüm etiketi yalnızca derleme saatini gösterir (kayıt kodu yanıltıcıydı).
- 25.12.2026: Dosya yükleme: iPhone .tcx'i soluk gösterip seçtirmiyordu; accept filtresi kaldırıldı (seviye testi ve antrenman dosyası).
- 25.12.2026: Seviye testi sonucu hesaplanınca otomatik kaydedilir (Planıma uygula gerekmez); uygulanmamış eski sonuç açılışta kurtarılır; 'Son test sonucunu gör' düğmesi.
- 25.12.2026: Seviye testi: "analiz ediliyor" adım ekranı, sonuçta "kaydedildi" bandı, "Bu ne demek?" açıklaması ve kademe tablosu. Bugün yapılan test bugünün antrenmanı (X_TEST, zorlu) olarak işlenir; test Antrenmanlarım'a kaydedilir.
- 25.12.2026: Antrenmanlarım (Menü'de ilk kutu): tüm kayıtlar aylara göre, detayda süre/mesafe/tempo/nabız/zorluk, adımlar, km'ler, nabız bölgeleri, setler, rota, test sonucu; kayıt silme.
- 25.12.2026: Bant koşusu yönlendirmesi: koşu günlerinde "Antrenmanı başlat" adım adım hız/eğim gösterir ve sesli söyler (ısınma, eşik/interval/fartlek, soğuma); bitince "kaydediliyor" ekranı, otomatik kayıt, bugünü tamamlandı yapar; zorluk isteğe bağlı. Dışarı seçiliyse GPS açılır. ?trfast test modu.
- 25.12.2026: Plan: haftada 4 ve altı antrenmanda en fazla 2 gün art arda; tepe sprintli kolay koşu zorlu günün yanına konmaz.
- 25.12.2026: Eski sürümde bugün kaydedilen seviye testi açılışta bugünün antrenmanı olarak işlenir ve Antrenmanlarım'a eklenir.
- 25.12.2026: Seviye testi: hareketlilik (bacak sallama, ayak bileği) testten önceye alındı (0. adım); ısınma yürüyüşünde yalnızca "tempolu yürü, bandı durdurma". Maksimal olmayan testte en yüksek nabız maksimum sayılmaz (yaş formülü ya da girilen maks. nabız ile büyüğü).
- 25.12.2026: Canlı nabız kutusu (bant koşusu ve seviye testi ekranı): saat bağlıyken büyük nabız ve hedef aralık uyarısı (yeşil/kırmızı); bağlı değilken "saat bağlandığında burada görünür".
- 25.12.2026: Seviye testi: koşu düzeyi seçilince testin akışı (başlangıç hızı, kademeler, kime uygun) açıkça gösterilir; 'Ara sıra' önerilen.
- 25.12.2026: Seviye testi: 'Testi bitir' sonrası 4 sn 'Test bitiriliyor' adım ekranı, saat kaydı yüklenince 'Saat kaydın okunuyor' ekranı; puanlama ve sonuç ekranı kayarak gelir.
- 25.12.2026: Beslenme ve sıvı: koşu seanslarında türe ve süreye göre blok (kolay: karbonhidrat gerekmez; eşik/interval/fartlek: önce karbonhidrat, 60 dk üstünde ~40. dk jel; uzun: önce karbonhidrat, 60 dk üstünde saatte 30–60 g; sıvı; kafein önerilmez; sonrası karbonhidrat + protein). Eski "her 45 dk su" cümlesi kaldırıldı.
- 25.12.2026: Giriş: "Yarın · hazırlık" kartı (yarınki antrenmana göre karbonhidrat, su, kafein uyarısı).
- 25.12.2026: Sesli komut hatası: test kademelerinde "kademe bitiyor" ile "on saniye sonra" birbirini tetikleyip tekrarlıyordu; her uyarı kademede bir kez. Son 3 saniyede sesli geri sayım (üç, iki, bir) test ve bant koşusunda. ?ztmid test modu.
- 25.12.2026: Plan: şiddete göre toparlanma (recPen). Haftada ≤3 antrenmanda zorlu koşudan (interval, eşik, uzun, tepe sprinti) sonraki gün boş, mümkünse 2 gün; zorlu günün arifesi de boş tercih edilir. 4 günde hafif ceza.
- 25.12.2026: Seviye testi girişinde "Testten önce beslenme" (karbonhidrat, kafein yok, su, dinlenik gel).
- 25.12.2026: Kolay koşu: asıl hedef nabız aralığı en üstte, hız 'referans' olarak; nabız yükselirse hıza değil nabza odaklan uyarısı (seans metni, test sonucu, bant koşusu ekranı ve sesli komut).
- 25.12.2026: GPS koşusu öncesi kontrol: konum izni ("Her zaman" önerilen), arka planda kayıt, GPS sinyali, nabız bağlantısı; sorun varsa başlarken sesli "Dikkat". "Her zaman izni 7/24 izleme değildir; konum yalnızca kayıt sürerken alınır" notu. Mobil uygulama için window.FC_NATIVE köprüsü (docs/mimari.md).
- 25.12.2026: Gemini v4 görsel seti (public/img/v4, 29 görsel, 8,5 MB → 330 KB WebP): menü kutularında 3B ikonlar; Antrenmanlarım üst görseli, kaynak ikonları, boş durum görseli; Giriş ve Plan'da antrenman türü ikonları; Yarışlar üst görseli, şehir görselli yarış kartları, dönem ikonları; seviye testi üst görseli. Tasarımdan seçilenler: kart parıltısı, kırmızı alt vurgu, kulvar dokusu (docs/gemini-v4/kurallar.txt).
- 25.12.2026: 'Kaçırdın' hatası: planı görmeden önceki günler ve program başlamadan önceki günler kaçırılmış sayılmaz (w.snapDay); eski sürümden gelen haftada önceki günler 'program başlamadan önce' (w.legacyFrom).
- 25.12.2026: Plan okunurluğu: üstte tarihli gün şeridi (tür rengi noktası, bugün kırmızı), gün kartlarında tür rengi sol şerit (zorlu kırmızı, orta turuncu, kolay yeşil), dinlenme ve geçmiş günler sade, geçmiş gün ayrıntısı katlı.
- 25.12.2026: Hedef kartı: bugünkü tahmini süre (testten); hedef daha hızlıysa "şu an ulaşamazsın", hedef tarihindeki tahmini süre, 3/6/12 ay beklenen gelişim ve ara hedef.
- 25.12.2026: Menü satırlarına Gemini ikinci set 17 adet 3B ikon (satir-*.webp); menünün tamamı aynı görsel setten.
- 25.12.2026: Koşu dışındaki branşlar arayüzden kaldırıldı (giriş sayfası, kayıt, profil, alt bilgi); kayıtta branş adımı yok; giriş metinleri koşuya özel. Kodlar duruyor (SHOW_SOON, LIVE_BR).
- 25.12.2026: Yaklaşan yarışlar öne çıktı: Giriş'te (hedef kartının altında) ve Plan'da büyük görselli kart. Yarış seçilmediyse en yakın 3 yarış (şehir görseli, tarih, kalan hafta) + "Tüm yarışları gör"; seçildiyse şehir görselli hedef yarış kartı, büyük "X hafta kaldı" ve şu anki dönem. Eski küçük şerit kaldırıldı.
- 25.12.2026: Yarış seçince mesafe değişirse son süre ve hedef süre yeni mesafeye çevrilir (Riegel); "maraton hedefi 50:00" gibi tutarsızlık giderildi.
- 25.12.2026: Yarış sayacı: 'Seninle birlikte N kişi daha bu yarışa hazırlanıyor!' (anonim cihaz kimliği, D1 race_goals, /api/races/goal ve /api/races/counts; sahte sayı yok)
- 26.12.2026: Hazır koşular (20 koşu, testten kişisel hız, bantta sesli, plan dışı kayıt); hedef kartında 'Hedefe yaklaşmak için' (gün sayısına göre tahmini süre, önerilen gün, tek dokunuşla geçiş, yapılacaklar); yarış parkuru (düz/inişli çıkışlı/tepeli) ve tepeli yarışta yokuş intervali + tepeli uzun koşu; ≤5 günde en fazla 3 zorlu seans (yan yana zorlu gün hatası düzeltildi); kuvvet 'olmazsa olmaz', 2 günlük planda da kuvvet; parkur testi eklendi
- 26.12.2026: Test adı 'VO₂max ve eşik testi' (seviye testi · bantta kademeli); 'Bu terimler ne demek?' açıklaması (VO₂max, eşik, kademeli test, Cooper testi); sonuçta tahmini VO₂max (Daniels VDOT, laboratuvar ölçümü değil)
- 26.12.2026: Koşu drilleri (A-skip, B-skip, high knees, butt kicks, karyoka) kolay koşu ısınmasında, zorlu seans ısınmasında A/B-skip; 'Koşuda kuvvet · yapabilirsen' kolay günlerde zemine göre (dışarı: vücut ağırlığı + pliometri, bant: salonda ağırlık); zorunlu kolay koşu + kuvvet bloğu da zemine göre
- 26.12.2026: Gemini v5 görselleri (24): driller, vücut ağırlığı ve salon hareketleri, parkur ikonları, yarış temposu; hareket satırlarında, ısınmadaki drillerde ve 'Koşuda kuvvet' listesinde küçük resim, dokununca büyük görünüm; yarış kartında parkur ikonu
- 27.12.2026: .claude/skills: web-design-guidelines (Vercel, MIT) ve workers-best-practices (Cloudflare, Apache-2.0) eklendi, içerikleri kontrol edildi (KAYNAKLAR.md); denetimden hızlı düzeltmeler: touch-action, katmanlarda overscroll-behavior, odak halkası, hareket görsellerine alt/boyut/klavye
- 27.12.2026: Worker uyumluluk tarihi 2025-06-01 → 2026-12-27 (yerel API testleriyle doğrulandı), Workers Logs açıldı; tests/api_testleri.sh eklendi (14 kontrol: sayfa, görsel, yarış sayacı, CSRF, kayıt/giriş/çıkış, boyut sınırı)
- 27.12.2026: Açılış ekranı sloganı 'Seviyeni ölç. Koşunu planla.' (branş ifadesi kaldı­rıldı)
- 27.12.2026: Yarınki antrenmanın ayrıntısı Giriş'teki 'Yarın' kartında (ısınma, adımlar, tempo/nabız, hareketler; pazar günü de); Plan'da 'Gelecek hafta' günlerine dokununca ayrıntı açılır, pazar günü liste açık gelir
- 28.12.2026: Bantta anlık antrenör: 'Zor geldi / Kolay geldi / Ağrım var' düğmeleri (kurallı hız ve dinlenme ayarı), bant hızını − / + ile düzeltme (mesafe gerçek hızdan), sesli nabız uyarısı, set arası ve set ortası yorumlar, 3. zorlanmada ya da ağrıda soğumaya geçiş, bitişte antrenör notu. Kuvvetli koşu günlerinde önce bant koşusu, sonra kuvvet hareketleri. Yapay zekâ kullanmaz
- 28.12.2026: Koş-yürü günlerinde bant antrenörü çalışmıyordu (yalnızca süre sayıyordu); koş/yürü adımları, hız ve sesli geçişler eklendi. 'Koş' sayfasının üstünde 'Bantta antrenörle başlat'; ileri seviye eşik koşusunda (2 × 15 dk) da adımlar açılmıyordu, düzeltildi
- 31.12.2026: Yarış listesi güncellendi (+9 yeni, -0 geçmiş, 1 tarih teyit edildi)

# FormCoach: proje kuralları (Claude için)

Türk sporcular için antrenman koçu uygulaması. Hedef kitle yalnızca Türkiye; arayüz dili Türkçe.
Şu an **yalnızca Koşu branşı açık**; diğer branşlar arayüzde hiç görünmez (`SHOW_SOON=false`, app.js). Kodları duruyor: açmak için id'yi `LIVE_BR`'ye ekle; "Yakında" olarak göstermek için `SHOW_SOON=true`. Tek branş açıkken kayıtta branş adımı atlanır.

## Dokunulmazlar
- **merapusula** reposuna ve **merapusula** Cloudflare worker'ına hiçbir işlem yapma. Yalnızca bu repo (fitness-ai-test).
- Şifre, API anahtarı ve token'ı sohbete yazdırma, koda yazma, commit etme. Gizli değerler Cloudflare → Variables & Secrets (Secret) üzerinden, kullanıcı tarafından eklenir. `.dev.vars` git'e girmez.
- Kamera görüntüsü ve video **asla** sunucuya gönderilmez; analiz cihazda yapılır.
- Strava verisi yapay zekâya gönderilmez ve başka kullanıcılara gösterilmez.
- GPS rotası yalnızca cihazda kalır.
- Çalışan uygulamayı bozma. Büyük değişiklikten önce mevcut davranışı koru; her şey git geçmişinde, gerekirse geri dön.
- Commit/push yalnızca `main` dalına, yalnızca bu repoya.

## Dürüst ifade kuralları
- Plan "hakemli bilimsel çalışmalarda test edilmiş antrenman yöntemlerinden **derlendi**" denir. "FormCoach programı klinik olarak test edildi" **denmez**.
- "Hiç yapay zekâ yok" denmez: hareket algılama ve "Koça sor" yapay zekâ kullanır; **plan kural tabanlı motorla** kurulur.
- Tahmini değerler (yaşa göre nabız, girilen yarış süresinden tempo) "tahmini" diye etiketlenir; seviye testinden sonra kesinleşir.
- Ağrı/sakatlık önerileri teşhis değildir; "sürerse uzmana görün" uyarısı kalır.
- Yasal metinler taslaktır; hukukçu kontrolü gerekir.

## Yapı
- `kaynak/` asıl kaynak kodu (vanilla JS, tek sayfa). Sıra: figures, sync, live, data, engine, analysis, body, coach, app. `theme.css` ayrı.
- `public/` yayınlanan dosyalar. `public/index.html` **elle düzenlenmez**, `tools/build.sh` üretir.
- `public/races.json` yaklaşan yarışlar (haftalık otomatik görev günceller). `public/yasal/` yasal metinler.
- `src/worker.js` Cloudflare Worker (API, D1). `wrangler.toml` limitler: AI_FREE_PER_DAY=3, AI_PRO_PER_DAY=15.
- `.claude/skills/` dış kaynaklı, kontrol edilmiş yetenekler: web-design-guidelines (arayüz denetimi), workers-best-practices (Worker denetimi). Kaynak ve lisans: `KAYNAKLAR.md`.
- `docs/` ürün, mimari, tasarım ve kaynak notları. `YOL_HARITASI.md` değişiklik kaydı: her değişiklikte bir satır ekle.

## Önemli teknik tuzaklar
- `app.js` büyük bir `{ ... }` bloğu içinde. Bloktaki `const`'lar (`$`, `esc`, `profile`, `branch`, `TODAY`, `plan` …) **global değil**. Bunları kullanan yeni kod bloğun kapanışından (`enter(last || 'today');` sonrası `}`) **önce** eklenmeli. Fonksiyon bildirimleri globale sızar.
- Plan motoru (`engine.js` → `buildPlan`) kurallar: ağır kuvvetin ertesi günü yoğun dayanıklılık yok; iki zorlu gün yan yana yok; art arda gün sınırı (yeni başlayan ve haftada ≤4 gün: 2, diğer 3; hafta ortası yeniden planlamada kesin); ilk (yarım) hafta kalan güne oranlı ve en çok 1 zorlu seans; geçmişte yapılmadı işaretlenmeyen seans yapılmış sayılmaz; şiddete göre toparlanma (`recPen`): haftada ≤3 günde zorlu koşudan sonraki gün boş.
- Kayıtlar `Store('sessions')`: source = bant | gps | test | dosya | rehber | manual | koç. Bant koşusu adımları `trSteps()` (app.js) seans metninden üretir; seviye testi sonucu `ztSaveResult()` ile otomatik kaydolur. Hata ayıklama: `window.__fcPlan()`.
- Gün bazında kullanıcı seçimleri `week` durumunda: `surf` (dışarı/bant), `equip` (salon/ev/ekipmansız), `actual` (gerçekte yapılan), `done`, `missed`, `prefer` (erteleme).

## Her değişiklikten sonra
1. `sh tools/build.sh`
2. `node tests/plan_testleri.js` → "TÜM TESTLER GEÇTİ" görülmeli (540 kombinasyon + koordinasyon).
   `src/worker.js` ya da `wrangler.toml` değiştiyse: `sh tests/api_testleri.sh` → "API TESTLERİ GEÇTİ" (yerel D1, canlıya dokunmaz).
3. Ekranı tarayıcıda kontrol et (mobil genişlik 390 px).
4. `YOL_HARITASI.md`'ye bir satır, sonra commit ve push.

## Tasarım
Koyu premium tema: saf siyah zemin, grafit yüzeyler (#111113 / #1A1A1D), beyaz metin, kırmızı vurgu `#E10A23` (theme.css sonundaki v3 bloğu). Alt menü: Giriş · Plan · Koş (ortada, GPS) · Koç · Menü; sol çekmece yok, araçlar Menü sayfasında. Menü altındaki sürüm satırı derleme saatidir (İstanbul saati). Kırmızı yalnızca vurgu: ana buton, seçili durum, ikon. Metin siyah/gri. Yazı: başlık Archivo, metin Inter; ölçek 28 / 22 / 18 / 15.5 / 14 / 12.5. Cümleler düz ve kısa; "RPE" yerine "zorluk x/10". Ayrıntı: `docs/tasarim.md`.

# Mimari

## Ön yüz (kaynak/ → public/index.html)
| Dosya | Görev |
|---|---|
| figures.js | Çizim yardımcıları |
| sync.js | Hesap, eşitleme, Strava |
| live.js | Canlı nabız (BLE), dosya içe aktarma (TCX/GPX) |
| data.js | Branşlar, seanslar, hareketler (EX), kaynaklar (EVIDENCE_SRC), yarışlar (RACES yedeği), ağrı bölgeleri (PAIN_AREAS) |
| engine.js | `buildPlan` plan motoru, `runPaces`, `hrZones`, hareket kontrolü ve yük hesabı |
| analysis.js | MediaPipe ile hareket analizi, iskelet çizimi |
| body.js, coach.js | Vücut taraması, canlı sesli koç |
| app.js | Arayüz: Giriş, Plan, 3D analiz, Koça sor, Profil; seviye testi, GPS kaydı, yarışlar |
| theme.css | Tema (index.html içine gömülür) |

Veri cihazda `Store` (localStorage) ile tutulur; hesap açılırsa `src/worker.js` üzerinden D1'e eşitlenir.

## Plan motoru kuralları (engine.js)
- Hafta: 7 gün; `today`'den önceki günler kilitli. Kilitli gün `done`/`actual` ise yapılmış, değilse yapılmadı → havuza döner.
- Skor fonksiyonu gün seçer: ağır kuvvet ertesi yoğun dayanıklılık yok (koordinasyon cezası), zorlu-zorlu komşuluk cezası, art arda gün sınırı (`maxRun`), maç günü kuralları, erteleme tercihi.
- İlk (yarım) hafta: hedef = gün × kalan/7, en çok 1 zorlu seans.
- Seviye testi varsa tempolar `p.zt` (v1: 1. eşik km/s, v2: 2. eşik km/s, hr1/hr2) üzerinden; yoksa son yarış süresinden (VDOT); o da yoksa his/konuşma tarifi.
- Gün bazında `daySurf` (dışarı/bant) ve `equip` (salon/ev/ekipmansız) seans metnini ve hareketleri değiştirir.

## Sunucu (src/worker.js, Cloudflare Workers + D1)
- /api/auth, /api/me (DELETE = hesap silme), /api/sync, /api/coach (Anthropic, model claude-haiku-5-5), /api/strava.
- Limitler wrangler.toml'da. `ANTHROPIC_API_KEY` Cloudflare Secret.
- GitHub `main` → Cloudflare otomatik yayın.

## Testler
`node tests/plan_testleri.js`: 540 branş/seviye/gün/sakatlık/maç kombinasyonu + kuvvet–koşu koordinasyonu (450).

## Mobil uygulama (Capacitor) için yerel köprü
- `window.FC_NATIVE = {bgLocation, locAlways, hrSource}`: yerel katman koşu öncesi kontrol (`grChecks`) için verir. `bgLocation`: arka planda konum eklentisi var; `locAlways`: kullanıcı "Her zaman" izni verdi.
- Konum yalnızca kayıt sürerken alınır; "Her zaman" izni arka planda kaydın kesilmemesi içindir (izin metninde ve koşu öncesi kontrolde bu yazılı).
- Canlı nabız `HR.bpm` / `HR.status` üzerinden gelir; bant koşusu, seviye testi ve GPS ekranları bunu kendiliğinden gösterir.

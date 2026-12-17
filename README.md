# FormCoach — Cloudflare Workers kurulumu

Bu klasör uygulamanın tamamını içerir: arayüz (`public/`), API (`src/worker.js`) ve veritabanı şeması (`schema.sql`).

## Gerekenler
- Node.js 18 veya üzeri (https://nodejs.org)
- Cloudflare hesabı (zaten var: `merapusula-destek.workers.dev`)

## Kurulum (bir kez)
Terminalde bu klasöre gir ve sırayla çalıştır:

```bash
npm install
npx wrangler login
npx wrangler d1 create formcoach
```

Son komut bir `database_id` verir. `wrangler.toml` dosyasında `BURAYA-D1-ID-YAPISTIR` yazan yere yapıştır. Sonra:

```bash
npm run db:init
npm run deploy
```

Uygulama `https://formcoach.merapusula-destek.workers.dev` adresinde açılır.
Eski `fitness-ai-test` adresini kullanmak istersen `wrangler.toml` içinde `name = "fitness-ai-test"` yap. Bu, o adresteki eski sürümün yerine geçer.

## Güncelleme
Dosyaları değiştirdikten sonra yalnızca:

```bash
npm run deploy
```

## Yerelde deneme
```bash
npm run db:init:local
npm run dev
```
Tarayıcıda `http://localhost:8787` aç.

## Bir kullanıcıyı Pro yapmak (ödeme sistemi gelene kadar)
```bash
npx wrangler d1 execute formcoach --remote --command "UPDATE users SET plan='pro' WHERE email='ornek@mail.com'"
```
Planlar: `free`, `pro`, `coach`. Ücretsiz plandaki aylık analiz kaydı sınırı `wrangler.toml` içindeki `FREE_ANALYSES_PER_MONTH` değeridir.

## Ne nerede saklanır
- E-posta, şifrenin geri çevrilemez özeti (PBKDF2), profil, check-in geçmişi, test sonuçlarının sayıları: D1 veritabanında.
- Video ve fotoğraflar: hiçbir yerde. Analiz kullanıcının cihazında yapılır.
- Kullanıcı Profil → Hesap bölümünden verilerini indirebilir ve hesabını kalıcı olarak silebilir.

## Yayına almadan önce
- Uygulamadaki aydınlatma metni bir taslaktır; sağlık verisi (KVKK’da özel nitelikli veri) işlendiği için bir KVKK uzmanına kontrol ettirin.
- Ücretsiz plan sınırı yalnızca buluta kaydı kısıtlar; analiz cihazda çalıştığı için asıl Pro değeri sunucu tarafındaki özelliklerdir (geçmiş, senkron, antrenör paneli).

## Klasörler
- `public/index.html`: yayındaki tek dosyalık uygulama (kaynak dosyaların birleştirilmiş hali).
- `kaynak/`: düzenlemesi kolay ayrı dosyalar (data.js = branşlar ve hareketler, engine.js = program motoru ve hazırlık skoru, analysis.js = form analizi, app.js = arayüz, sync.js = senkron).

## Akıllı saat bağlantıları (Strava, Polar)

Bağlantı kodu hazır. Çalışması için uygulama anahtarlarını Cloudflare’e eklemen gerekir:
Cloudflare → Workers & Pages → fitness-ai-test → Settings → Variables and Secrets → Add (tür: **Secret**).

| Ad | Nereden |
|---|---|
| `STRAVA_CLIENT_ID` | https://www.strava.com/settings/api |
| `STRAVA_CLIENT_SECRET` | aynı sayfa |
| `POLAR_CLIENT_ID` | https://admin.polaraccesslink.com |
| `POLAR_CLIENT_SECRET` | aynı sayfa |
| `TOKEN_KEY` | rastgele uzun bir metin (token’ları şifreler; sonradan değiştirilirse bağlantılar yeniden kurulmalı) |
| `STRAVA_VERIFY_TOKEN` | rastgele bir metin (webhook için, opsiyonel) |

### Strava
1. Strava geliştirici programı (Standard Tier) için **Strava aboneliği** gerekir.
2. https://www.strava.com/settings/api → uygulama oluştur. *Authorization Callback Domain*: `fitness-ai-test.merapusula-destek.workers.dev`. Website: uygulama adresi.
3. Yeni uygulamalar yalnızca 1 sporcu (geliştiricinin kendisi) ile başlar; aynı sayfadan incelemesiz 10 sporcuya yükseltilebilir. Daha fazlası için Strava incelemesi gerekir.
4. İnceleme için: gizlilik politikası (`/gizlilik.html`), Strava marka kurallarına uygun “Connect with Strava” düğmesi ve “Powered by Strava” logosu (resmi dosyalar: https://developers.strava.com/guidelines/ — indirip `public/img/strava/` altına koy), aktivitelerde “View on Strava” bağlantısı (hazır).
5. Kurallar: Strava verisi yapay zekâ modellerine verilmez, yalnızca verinin sahibine gösterilir (antrenöre gösterilmez), uzun süre saklanmaz. Kod bu kurallara göre yazıldı.
6. Webhook (opsiyonel, önerilir): kullanıcı Strava’dan erişimi kaldırınca bağlantı otomatik silinir. Kayıt:
   `curl -X POST https://www.strava.com/api/v3/push_subscriptions -F client_id=ID -F client_secret=SECRET -F callback_url=https://fitness-ai-test.merapusula-destek.workers.dev/api/strava/webhook -F verify_token=STRAVA_VERIFY_TOKEN_DEĞERİ`

### Polar
1. https://admin.polaraccesslink.com → Polar Flow hesabınla giriş → yeni istemci oluştur, lisans sözleşmesini kabul et.
2. *Authorization callback URL*: `https://fitness-ai-test.merapusula-destek.workers.dev/api/callback/polar`
3. Polar; uyku, HRV (gece toparlanma) ve gece nabzını verir. Bunlar check-in’e otomatik dolar.

### Garmin
Garmin Connect Developer Program yeni başvuruları geçici olarak durdurdu. Açıldığında eklenecek.

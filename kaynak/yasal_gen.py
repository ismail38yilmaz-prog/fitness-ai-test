import os
STYLE="""<style>:root{color-scheme:light dark}body{font:16px/1.6 -apple-system,system-ui,'Segoe UI',sans-serif;max-width:760px;margin:0 auto;padding:28px 20px 60px;color:#1b2130;background:#fff}
@media(prefers-color-scheme:dark){body{color:#e6e9f0;background:#0d1016}a{color:#8fa8ff}.box{background:#161b25!important;border-color:#2a3242!important}}
h1{font-size:28px;line-height:1.2;margin:0 0 4px}h2{font-size:19px;margin:28px 0 6px}p,li{margin:6px 0}.mut{color:#6b7385;font-size:14px}
.box{background:#f4f6fb;border:1px solid #e2e6ef;border-radius:12px;padding:12px 14px;margin:14px 0}nav a{margin-right:12px;font-size:14px}table{border-collapse:collapse;width:100%;font-size:15px}td,th{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}</style>"""
SELLER="""<div class="box"><b>Veri sorumlusu / satıcı</b><br>[AD SOYAD veya ŞİRKET UNVANI]<br>Adres: [AÇIK ADRES], Türkiye<br>Vergi dairesi / no: [VERGİ DAİRESİ / NUMARA]<br>E-posta: [destek@alanadi.com]</div>"""
NAV='<nav><a href="index.html">Yasal metinler</a><a href="/">Uygulamaya dön</a></nav>'
DRAFT='<p class="mut">Son güncelleme: [TARİH]. <b>Bu metin taslaktır; yayına alınmadan önce bir hukukçu / KVKK uzmanı tarafından kontrol edilmelidir.</b></p>'
def page(fn,title,body):
    open(fn,'w',encoding='utf-8').write(f'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} · FormCoach</title>{STYLE}</head><body>{NAV}<h1>{title}</h1>{DRAFT}{body}</body></html>')

page('gizlilik.html','Gizlilik politikası',SELLER+"""
<h2>Kısaca</h2><ul>
<li>Kamera görüntüleri ve videolar <b>hiçbir zaman sunucuya gönderilmez</b>. Form analizi tamamen telefonunda yapılır.</li>
<li>Koşu kaydındaki konum (GPS) verisi telefonunda tutulur; hesabınla eşitlemeyi açarsan yalnızca özet (mesafe, süre, tempo, kilometre dilimleri) sunucuya gider, rota gitmez.</li>
<li>Verilerin satılmaz, reklam için kullanılmaz, üçüncü kişilerle pazarlama amacıyla paylaşılmaz.</li>
<li>Verilerini istediğin an indirebilir ve hesabınla birlikte kalıcı olarak silebilirsin.</li></ul>
<h2>Hangi verileri işliyoruz</h2>
<table><tr><th>Veri</th><th>Nerede</th><th>Neden</th></tr>
<tr><td>E-posta, şifre özeti (geri çevrilemez)</td><td>Sunucu (hesap açarsan)</td><td>Giriş ve cihazlar arası eşitleme</td></tr>
<tr><td>Profil: yaş, boy, kilo, cinsiyet, branş, hedef, haftalık gün sayısı</td><td>Telefon; hesap varsa sunucu</td><td>Kişisel program oluşturma</td></tr>
<tr><td>Sağlık verileri: ağrı bölgeleri, sağlık ön kontrol cevapları, nabız, HRV, uyku, check-in</td><td>Telefon; hesap varsa sunucu</td><td>Programı güvenli şekilde uyarlama (özel nitelikli veri, açık rızanla)</td></tr>
<tr><td>Antrenman kayıtları, seviye testi sonuçları, geri bildirimler</td><td>Telefon; hesap varsa sunucu</td><td>İlerlemeyi izleme, planı ayarlama</td></tr>
<tr><td>Kamera görüntüsü, video</td><td>Yalnızca telefon, işlenip bırakılır</td><td>Form analizi</td></tr>
<tr><td>Konum (GPS)</td><td>Yalnızca telefon</td><td>Koşu mesafesi ve temposu</td></tr>
<tr><td>Apple Sağlık / saat verileri (izin verirsen)</td><td>Telefon; özetleri hesap varsa sunucu</td><td>Antrenmanların plana otomatik işlenmesi</td></tr>
<tr><td>"Koça sor" mesajların</td><td>Yapay zekâ sağlayıcısına iletilir, cevap için kullanılır</td><td>Sorularını cevaplamak</td></tr>
<tr><td>Kullanım sayacı (günlük mesaj sayısı)</td><td>Sunucu</td><td>Ücretsiz/Pro limitleri</td></tr></table>
<h2>Hizmet sağlayıcılar ve yurt dışı aktarım</h2>
<ul><li><b>Cloudflare, Inc.</b> (barındırma ve veritabanı). Sunucular yurt dışında olabilir.</li>
<li><b>Anthropic, PBC</b> (yalnızca "Koça sor" kullandığında; mesajın ve cevap için gereken profil özeti). Anthropic bu verileri kendi modellerini eğitmek için kullanmaz [sözleşme koşullarına göre doğrulanmalı].</li>
<li><b>Apple / Google</b> (uygulama mağazası ve abonelik ödemeleri). Kart bilgilerin bize hiç ulaşmaz.</li>
<li><b>Strava</b> (yalnızca bağlarsan). Strava verileri yapay zekâya gönderilmez ve başka kullanıcılara gösterilmez.</li></ul>
<p>Yurt dışına aktarım KVKK md. 9 kapsamında açık rızana ve/veya standart sözleşmelere dayanır. Ayrıntı: <a href="kvkk.html">KVKK aydınlatma metni</a>.</p>
<h2>Saklama süresi</h2><p>Hesabın açık kaldığı sürece. Hesabını silersen sunucudaki tüm verilerin derhal silinir; yedeklerden en geç [30] gün içinde temizlenir. Telefondaki veriler uygulamayı sildiğinde silinir.</p>
<h2>Çocuklar</h2><p>Uygulama 18 yaş altı kullanıcılar için tasarlanmamıştır. 18 yaş altındaysan veli/vasi onayıyla kullanmalısın.</p>
<h2>Haklarınla ilgili</h2><p>Verilerini görme, düzeltme, silme, indirme ve itiraz hakların için: <a href="kvkk.html">KVKK aydınlatma metni</a> · <a href="hesap-silme.html">Hesap silme</a>.</p>""")

page('kvkk.html','KVKK aydınlatma metni',SELLER+"""
<p>6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) md. 10 uyarınca, kişisel verilerinin hangi amaçla ve nasıl işlendiği aşağıda açıklanmıştır.</p>
<h2>1. İşlenen veri kategorileri</h2><ul>
<li><b>Kimlik/iletişim:</b> e-posta adresi.</li>
<li><b>Müşteri işlem:</b> abonelik durumu, kullanım sayaçları.</li>
<li><b>Özel nitelikli (sağlık) veriler:</b> ağrı bölgeleri, sağlık ön kontrol cevapları, nabız, HRV, uyku, kilo, yaralanma geçmişi.</li>
<li><b>Fiziksel performans:</b> antrenman kayıtları, seviye testi, form analizi sonuçları (görüntü değil, sayısal ölçümler).</li>
<li><b>Konum:</b> koşu kaydı sırasında GPS (yalnızca cihazda).</li></ul>
<h2>2. Amaçlar</h2><ul><li>Kişiye özel antrenman programı oluşturmak ve güvenli şekilde uyarlamak,</li><li>hesabı yönetmek ve cihazlar arasında eşitlemek,</li><li>"Koça sor" sorularını cevaplamak,</li><li>abonelik ve kullanım limitlerini yönetmek,</li><li>yasal yükümlülükleri yerine getirmek.</li></ul>
<h2>3. Hukuki sebepler</h2><ul><li>Sözleşmenin kurulması ve ifası (KVKK md. 5/2-c),</li><li>meşru menfaat (md. 5/2-f): güvenlik, hata giderme,</li><li>hukuki yükümlülük (md. 5/2-ç),</li><li><b>sağlık verileri için açık rıza</b> (md. 6/2) — <a href="acik-riza.html">açık rıza metni</a>,</li><li>yurt dışına aktarım için açık rıza (md. 9).</li></ul>
<h2>4. Aktarım</h2><p>Veriler; barındırma hizmeti (Cloudflare), "Koça sor" için yapay zekâ sağlayıcısı (Anthropic), ödeme için uygulama mağazaları (Apple/Google) ve yetkili kamu kurumlarına (talep halinde) aktarılabilir. Bazı sağlayıcıların sunucuları yurt dışındadır.</p>
<h2>5. Toplama yöntemi</h2><p>Uygulamaya girdiğin bilgiler, cihaz sensörleri (kamera — yalnızca cihazda işlenir, GPS), izin verirsen Apple Sağlık ve bağladığın hizmetler (Strava) aracılığıyla, elektronik ortamda.</p>
<h2>6. Hakların (KVKK md. 11)</h2><p>Verilerinin işlenip işlenmediğini öğrenme, bilgi talep etme, amacını öğrenme, aktarıldığı kişileri bilme, eksik/yanlışsa düzeltilmesini, silinmesini veya yok edilmesini isteme, bunların aktarıldığı kişilere bildirilmesini isteme, otomatik analize itiraz ve zararın giderilmesini talep etme haklarına sahipsin.</p>
<p>Uygulama içinden: <b>Profil → Hesap → Verilerimi indir / Hesabı sil</b>. Diğer talepler için yukarıdaki e-posta adresine yazabilirsin; en geç 30 gün içinde cevaplanır.</p>""")

page('acik-riza.html','Açık rıza metni',"""
<p><a href="kvkk.html">KVKK aydınlatma metnini</a> okudum. Aşağıdaki işlemler için özgür irademle açık rıza veriyorum. Rızamı istediğim zaman uygulama ayarlarından geri alabilirim; geri almam, rıza gerektiren özelliklerin (ör. sağlık verisine göre plan uyarlama, "Koça sor") kullanılamaması dışında bir sonuç doğurmaz.</p>
<h2>1. Sağlık verilerinin işlenmesi</h2><p>Ağrı bölgeleri, sağlık ön kontrol cevapları, nabız, HRV, uyku, kilo ve yaralanma geçmişimin, kişiye özel ve güvenli antrenman programı oluşturmak amacıyla işlenmesine.</p>
<h2>2. Yurt dışına aktarım</h2><p>Bu verilerin, hesap eşitlemesi için barındırma sağlayıcısının (Cloudflare) yurt dışındaki sunucularında saklanmasına ve "Koça sor" özelliğini kullandığımda sorumun ve gereken profil özetinin yapay zekâ sağlayıcısına (Anthropic, ABD) iletilmesine.</p>
<h2>3. Saat / Sağlık uygulaması verileri</h2><p>İzin verdiğim veri türlerinin (antrenman, nabız, dinlenik nabız, uyku) Apple Sağlık'tan okunarak programımın uyarlanmasında kullanılmasına.</p>
<p class="mut">Uygulamada her madde ayrı onay kutusuyla alınır; onay vermeden de uygulamanın temel özelliklerini kullanabilirsin.</p>""")

page('kullanim-sartlari.html','Kullanım şartları',SELLER+"""
<h2>1. Hizmet</h2><p>FormCoach; antrenman programı, telefon kamerasıyla hareket analizi, seviye testi ve koşu kaydı sunan bir mobil uygulamadır. Programlar hakemli bilimsel çalışmalarda test edilmiş antrenman yöntemlerinden derlenir; FormCoach programının kendisi klinik olarak test edilmemiştir.</p>
<h2>2. Sağlık uyarısı</h2><div class="box"><b>FormCoach tıbbi teşhis koymaz, tedavi önermez ve sağlık profesyonelinin yerini tutmaz.</b> Egzersize başlamadan önce, özellikle kalp-damar hastalığı, yüksek tansiyon, gebelik, yakın zamanda geçirilmiş ameliyat veya yaralanma varsa doktoruna danış. Göğüs ağrısı, baş dönmesi, nefes darlığı, çarpıntı veya artan ağrı olursa egzersizi hemen bırak ve sağlık kuruluşuna başvur.</div>
<h2>3. Kullanıcının sorumlulukları</h2><ul><li>Doğru bilgi vermek; yanlış bilgiye dayalı programın uygunsuz olabileceğini kabul etmek.</li><li>Koşu bandı ve dış ortamda güvenliği sağlamak; koşarken trafiğe ve çevreye dikkat etmek, ekrana bakmamak.</li><li>Hesap bilgilerini korumak, uygulamayı hukuka aykırı amaçlarla kullanmamak.</li></ul>
<h2>4. Yapay zekâ</h2><p>Antrenman planı kural tabanlı bir motorla kurulur. Hareket algılama ve "Koça sor" yapay zekâ kullanır; yapay zekâ cevapları hatalı olabilir ve tıbbi tavsiye değildir.</p>
<h2>5. Abonelik</h2><p>Pro abonelik ve deneme süresi koşulları için: <a href="mesafeli-satis.html">Abonelik ve ön bilgilendirme</a>.</p>
<h2>6. Fikri mülkiyet</h2><p>Uygulamanın yazılımı, tasarımı ve içerikleri [SAHİBİ]'ne aittir; izinsiz kopyalanamaz.</p>
<h2>7. Sorumluluğun sınırı</h2><p>Hizmet "olduğu gibi" sunulur. Kanunun izin verdiği ölçüde, programın uygulanmasından doğabilecek yaralanma veya zararlardan sorumluluk sınırlıdır; tüketicinin kanundan doğan hakları saklıdır.</p>
<h2>8. Değişiklik ve fesih</h2><p>Şartlar güncellenebilir; önemli değişiklikler uygulama içinde bildirilir. Hesabını istediğin an silebilirsin.</p>
<h2>9. Uygulanacak hukuk</h2><p>Türk hukuku uygulanır. Tüketici uyuşmazlıklarında Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir.</p>""")

page('mesafeli-satis.html','Abonelik, ön bilgilendirme ve mesafeli satış',SELLER+"""
<p>6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca ön bilgilendirme ve sözleşme koşulları.</p>
<h2>1. Ürün</h2><p><b>FormCoach Pro</b> dijital abonelik: kişisel program uyarlamaları, sınırsız form analizi, düzeltici programlar, günlük daha yüksek "Koça sor" limiti ve [diğer Pro özellikleri].</p>
<h2>2. Fiyat ve ödeme</h2><table><tr><th>Paket</th><th>Fiyat (KDV dahil)</th></tr><tr><td>Aylık</td><td>[FİYAT] TL / ay</td></tr><tr><td>Yıllık</td><td>[FİYAT] TL / yıl</td></tr></table>
<p>Ödeme Apple App Store veya Google Play üzerinden, mağaza hesabındaki ödeme yöntemiyle alınır. Kart bilgilerin bize ulaşmaz. Fatura/ödeme makbuzu mağaza tarafından düzenlenir.</p>
<h2>3. Deneme süresi</h2><p>İlk [7] gün ücretsizdir. Deneme bitmeden en az 24 saat önce iptal etmezsen abonelik ücretli olarak başlar.</p>
<h2>4. Otomatik yenileme ve iptal</h2><p>Abonelik, dönem bitiminden en az 24 saat önce iptal edilmezse aynı süre ve güncel fiyatla otomatik yenilenir. İptal: iPhone'da <b>Ayarlar → [adın] → Abonelikler</b>; Android'de <b>Google Play → Ödemeler ve abonelikler</b>. İptal, mevcut dönemin sonunda geçerli olur.</p>
<h2>5. Cayma hakkı</h2><p>Mesafeli Sözleşmeler Yönetmeliği md. 15/1-ğ uyarınca, elektronik ortamda anında ifa edilen hizmetlerde ve tüketiciye anında teslim edilen gayri maddi mallarda, tüketicinin onayıyla ifaya başlanmışsa cayma hakkı kullanılamaz. Satın alma sırasında bu konuda onayın alınır. İade talepleri mağazanın (Apple/Google) iade politikasına göre değerlendirilir.</p>
<h2>6. Şikâyet ve başvuru</h2><p>Talep ve şikâyetler için yukarıdaki e-posta adresi. Tüketici Hakem Heyetleri ve Tüketici Mahkemelerine başvuru hakkın saklıdır.</p>""")

page('hesap-silme.html','Hesap ve veri silme',"""
<h2>Uygulama içinden</h2><ol><li>FormCoach'u aç → <b>Profil</b> sekmesi.</li><li><b>Hesap</b> bölümünde <b>Hesabı sil</b>'e dokun.</li><li>Şifreni girip onayla.</li></ol>
<p>Hesabın ve sunucudaki tüm verilerin (profil, antrenman kayıtları, check-in, bağlı hizmetler, kullanım sayaçları) <b>hemen ve kalıcı olarak</b> silinir. Yedeklerden en geç [30] gün içinde temizlenir. Bu işlem geri alınamaz.</p>
<p>Silmeden önce verilerini indirmek istersen: <b>Profil → Hesap → Verilerimi indir</b>.</p>
<h2>Uygulamaya erişemiyorsan</h2><p>Hesabına kayıtlı e-posta adresinden [destek@alanadi.com] adresine "Hesap silme talebi" konulu bir e-posta gönder. Kimliğini doğruladıktan sonra en geç 30 gün içinde silinir.</p>
<h2>Abonelik</h2><p>Hesabı silmek mağaza aboneliğini otomatik iptal etmez. Ücretlendirilmemek için aboneliği iPhone'da <b>Ayarlar → [adın] → Abonelikler</b>'den iptal et.</p>
<h2>Telefondaki veriler</h2><p>Hesap açmadan kullandıysan verilerin yalnızca telefonundadır; uygulamayı silmek hepsini siler.</p>""")

page('index.html','Yasal metinler',"""<ul>
<li><a href="gizlilik.html">Gizlilik politikası</a></li><li><a href="kvkk.html">KVKK aydınlatma metni</a></li><li><a href="acik-riza.html">Açık rıza metni</a></li>
<li><a href="kullanim-sartlari.html">Kullanım şartları</a></li><li><a href="mesafeli-satis.html">Abonelik, ön bilgilendirme ve mesafeli satış</a></li><li><a href="hesap-silme.html">Hesap ve veri silme</a></li></ul>""")
print(sorted(os.listdir('.')))

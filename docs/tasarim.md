# Tasarım sistemi

## Renk
| Ad | Değer | Kullanım |
|---|---|---|
| Vurgu (kırmızı) | `#E10A23` (basılı `#B80018`) | Ana buton, seçili sekme/gün, ikonlar |
| Mürekkep | `#0E0E10` | Başlıklar, üst karşılama alanı, logo, etiket |
| Metin 2 | `#34363B` | Gövde metni |
| Sessiz | `#6B6E76` | Açıklama, ikincil bilgi |
| Zemin | `#F4F4F5` | Sayfa |
| Kart | `#FFFFFF` | Kart |
| Çizgi | `#E4E4E7` | Kenar |
| Başarı | `#12A150` | Az kullanılır |

Kırmızı metin rengi olarak kullanılmaz (uyarılar hariç).

## Yazı
- Başlık: Archivo (normal genişlik), 800. Metin: Inter.
- Ölçek: 28 (sayfa başlığı) / 22 (kart başlığı) / 18 / 15.5 (gövde) / 14 (küçük) / 12.5 (not).
- Etiketler cümle düzeninde; tamamı büyük harf kullanılmaz.

## Metin kuralları
- Düz, kısa cümle; devrik yok. "RPE" yerine "zorluk 3–4/10".
- Sayılar birimle: "7,8–9,0 km/s", "6:40 /km", "135–150 atım/dk".
- Antrenman adım adım: "1. adım · Kolay koşu: 7 km (yaklaşık 49–54 dk)".
- Kullanıcıya gereksiz bilgi gösterilmez: dışarıda koşacaksa bant hızı yazmaz.

## Bileşenler
- Üst karşılama alanı (`.phead`): siyah, sağ üstte hafif kırmızı ışık.
- Gün kartı: gün adı başlık (20 px), "Bugün" siyah etiket.
- Seçim çipleri (`.surfq`): seçili olan siyah dolgu.
- Bilgi kutusu (`.banner.info`): açık gri.

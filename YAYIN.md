# Panay Peyzaj

Node.js ve npm ile bağımlılıkları `npm ci` komutuyla kurun. Geliştirme için `npm run dev`, kontrol için `npm run lint` ve `npm run build`, üretim önizlemesi için `npm start` çalıştırın.

## Görseller

Normal derleme doğrudan public/media ve app içindeki hazır dosyaları kullanır. Görselleri yeniden üretmek için yerel private/panay-assets dizininde panay-amblem.png, panay-logo.jpeg, masters/*.png ve web/*.webp bulunmalıdır. `npm run assets` Sharp ile fotoğraf varyantlarını, önizlemeyi ve simgeleri üretir. Yeni dosyaları sürüm kontrolüne ekleyin. private dizini Git ve Vercel dışında kalır. Kaynakları ayrıca yedekleyin.

## Onay listesi

- [ ] app/data.js içinde ilçe, tam adres, telefon, e-posta ve çalışma saatlerini doğrulayın. E-posta onayından sonra emailConfirmed değerini true yapın.
- [ ] Dört tahmini göstergeyi, hizmet kapsamını, bölgeleri ve yazıları kontrol edin.
- [ ] YouTube, Instagram ve LinkedIn için doğrulanmış HTTPS bağlantılarını social alanına ekleyin.
- [ ] Temsili görselleri, kırpımları, amblemi ve paylaşım önizlemesini onaylayın.
- [ ] Üretim alan adı kesinleşince Vercel Production ortamında SITE_URL değişkenine https ile başlayan tam site kökünü, yol veya sorgu olmadan girin.
- [ ] Yalnızca yayın onayı alındığında LAUNCH=true ayarlayıp yeniden derleyin. Önizleme dağıtımları indekslemeye kapalıdır. Üretimde robots.txt, sitemap.xml, sayfa adresleri ve paylaşım görselini doğrulayın.

Onay öncesi noindex, paylaşım botlarına izin veren ve diğer botları engelleyen robots.txt ve boş site haritası beklenir. Bunlar erişim kontrolü sağlamaz.


Paylaşım görseli için SITE_URL yayın onayından önce de tanımlanabilir. Vercel üretiminde bu değer boşsa projenin üretim adresi kullanılır. Önizleme bağlantısı ve /media/panay-peyzaj.jpg oturum açmadan erişilebilir olmalıdır.

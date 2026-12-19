export const business = {
  name: "Panay Peyzaj",
  representative: "Ersin Yavaş",
  phone: "+90 530 180 06 96",
  message: "Merhaba, Panay Peyzaj’dan bahçem için bilgi almak istiyorum.",
  coverage:
    "İstanbul merkezli ekibimiz, ağırlıklı olarak Marmara Bölgesi’nde olmak üzere Türkiye genelinde hizmet veriyor.",
  // Yayın öncesinde adres, e-posta, saatler ve tahminleri doğrulayın.
  address: "Maltepe, İstanbul",
  email: "info@panay.com",
  emailConfirmed: false,
  hours: [
    "Pazartesi–Cuma 09.00–18.00",
    "Cumartesi 09.00–14.00",
    "Pazar kapalı",
  ],
  stats: [
    ["50+", "Memnun müşteri"],
    ["10+", "Yıllık deneyim"],
    ["100+", "Tamamlanan proje"],
    ["120+", "Bahçe tasarımı"],
  ],
  social: { YouTube: "", Instagram: "", LinkedIn: "" },
};
const domain = process.env.SITE_URL?.replace(/\/$/, "");
const site = /^https:\/\/[a-z0-9.-]+\.[a-z]+$/i.test(domain) ? domain : null;
const deployment =
  process.env.VERCEL_ENV === "production"
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
    : process.env.VERCEL_URL;
export const shareOrigin =
  (process.env.VERCEL_ENV !== "preview" && site) ||
  (deployment && "https://" + deployment) ||
  site ||
  "http://localhost:" + (process.env.PORT || 3000);
export const origin =
  process.env.LAUNCH === "true" &&
  (!process.env.VERCEL || process.env.VERCEL_ENV === "production") &&
  site
    ? site
    : null;
export const nav = {
  "/": "Ana Sayfa",
  "/hizmetlerimiz": "Hizmetlerimiz",
  "/blog": "Blog",
  "/iletisim": "İletişim",
};
export const services = [
  [
    "kesif",
    "Peyzaj danışmanlığı ve keşif",
    "Alanınızın olanaklarını ve önceliklerinizi belirleyin.",
    "Nereden başlayacağınızı düşünüyorsanız önce günlük kullanımınızı ve bütçenizi konuşuyoruz. Mevcut bitkileri, güneş alan noktaları, toprağı ve sahaya erişim kısıtlarını inceliyoruz. Korunacak öğeleri ve iş sırasını içeren bir yol haritası çıkarıyoruz.",
    2,
    7,
  ],
  [
    "tasarim",
    "Bahçe tasarımı, projelendirme ve 3D görselleştirme",
    "Uygulamadan önce seçenekleri farklı açılardan görün.",
    "Oturma alanı ile geçiş yolları arasında karar vermek zor olabilir. Dolaşım seçeneklerini çizim ve göz hizasından perspektiflerle karşılaştırıyoruz. Yorumlarınıza göre projeyi revize edip bitkilendirme ve malzeme planlarını hazırlıyoruz.",
    8,
    2,
  ],
  [
    "uygulama",
    "Peyzaj uygulaması ve dış mekân düzenleme",
    "Yolları, bitkileri ve yaşam alanlarını bir araya getirin.",
    "Bir villa bahçesi, teras veya ortak alanda kullanım sorunlarını zeminden başlayarak çözüyoruz. Zemin hazırlığı ve drenajın ardından sert yüzeyleri, doğal taş yürüyüş yollarını ve dikimleri tamamlıyoruz. Oturma alanlarını ve dış mekân dekorasyonunu plana göre yerleştirerek alanı kullanıma hazırlıyoruz.",
    6,
    9,
  ],
  [
    "sulama",
    "Otomatik sulama ve bahçe aydınlatması",
    "Suyu ihtiyaca göre dağıtın, akşam yolları görünür kılın.",
    "Çimin ve gölgeli tarhların su ihtiyacına göre ayrı bölgeler kuruyor, damlama ve yağmurlama seçeneklerini değerlendiriyoruz. Karanlık geçişlere yol ışığı, seçilen bitkilere vurgu ışığı ekliyoruz. Sistemi deneyip bölge ayarlarını ve kontrolleri gösteriyoruz.",
    0,
    3,
  ],
  [
    "ic-mekan",
    "İç mekân bitkilendirme",
    "Evinizin veya ofisinizin ışığına uygun bitkiler seçin.",
    "Pencereden uzak bir köşede yapraklar seyrekleşiyorsa ışığı ve hava akımını inceliyoruz. Bakım için ayrılabilen zamana göre bitki ve saksı seçiyor, yerleşimi yapıyor ve sonraki kontroller için bir bakım planı bırakıyoruz.",
    4,
    6,
  ],
  [
    "bakim",
    "Çim uygulaması ve bahçe bakımı",
    "Mevsime ve kullanım yoğunluğuna göre bakımı planlayın.",
    "Seyrek çim alanlarda toprağı ve gölgeyi inceleyerek tohum ekimi ya da rulo çim uygulaması öneriyoruz. Biçim, budama ve mevsimlik bakımı türlere göre düzenliyoruz. Bitki sağlığına ilişkin gözlemlerimizi paylaşarak düzenli bakım takvimi oluşturuyoruz.",
    1,
    5,
  ],
].map(([id, title, benefit, text, first, second]) => ({
  id,
  title,
  benefit,
  text,
  related: [first, second],
}));

export const faq = [
  [
    "Hangi peyzaj hizmetlerini sunuyorsunuz?",
    "Bahçe tasarımı, peyzaj danışmanlığı, projelendirme, 3D görselleştirme ve uygulama hizmetleri sunuyoruz. Otomatik sulama, aydınlatma, çim ekimi, rulo çim, iç mekân bitkilendirme ve düzenli bakım da çalışma alanlarımız arasında.",
  ],
  [
    "Hangi bölgelerde hizmet veriyorsunuz?",
    "İstanbul merkezliyiz. Projelerimizin büyük bölümü Marmara Bölgesi’nde. Türkiye’nin diğer illerindeki talepleri de projenin kapsamına göre planlıyoruz.",
  ],
  [
    "Peyzaj projeleri için nasıl bir süreç izliyorsunuz?",
    "Önce alanı nasıl kullanmak istediğinizi öğreniyoruz. Keşifte güneş, toprak ve mevcut bitkileri değerlendiriyoruz. Tasarım ve teklif üzerinde anlaştıktan sonra uygulama takvimini belirliyor, teslimde bakım ihtiyaçlarını birlikte gözden geçiriyoruz.",
  ],
  [
    "Peyzaj tasarımının fiyatı nasıl belirleniyor?",
    "Alanın büyüklüğü, mevcut durumu, çizimlerin kapsamı ve 3D görselleştirme ihtiyacı tasarım bedelini etkiler. Uygulama da istenirse bitki, malzeme, altyapı ve işçilik kalemlerini ayrıca değerlendiririz.",
  ],
  [
    "Bahçem için düzenli bakım hizmeti alabilir miyim?",
    "Evet. Çim biçme, budama, sulama kontrolü ve mevsimlik bakım işlerini bahçenizdeki bitkilere ve kullanım yoğunluğuna göre planlayabiliriz.",
  ],
  [
    "İlk görüşme için ne hazırlamalıyım?",
    "Bulunduğunuz ilçeyi, alanın yaklaşık büyüklüğünü ve birkaç güncel fotoğrafı paylaşmanız yeterli. Bahçede neleri değiştirmek, neleri korumak istediğinizi de yazabilirsiniz.",
  ],
  [
    "Mevcut ağaçlarımı koruyarak bahçemi yenileyebilir miyim?",
    "Önce ağaçların durumunu, kök çevresini ve gün içinde oluşturdukları gölgeyi inceleriz. Uygun olduğunda oturma alanlarını, yolları ve yeni bitkileri mevcut ağaçlara göre yerleştiririz.",
  ],
];
export const topics = [
  [
    "tuzla-otomatik-sulama",
    "Tuzla’da otomatik bahçe sulama sistemi nasıl planlanır?",
  ],
  ["sariyer-rulo-cim", "Sarıyer’de rulo çim uygulaması öncesi zemin hazırlığı"],
  ["kadikoy-avlu", "Kadıköy’de küçük bir apartman bahçesine nasıl yer açılır?"],
  [
    "beykoz-aydinlatma",
    "Beykoz’da bahçe aydınlatması için ışık nerede kullanılmalı?",
  ],
  [
    "atasehir-ofis",
    "Ataşehir’de ofis bitkileri seçerken ışık ve bakım dengesi",
  ],
  [
    "pendik-bakim",
    "Pendik’te bahçe bakımı için dört mevsimlik kontrol listesi",
  ],
  ["maltepe-teras", "Maltepe’de rüzgâr alan teraslar için bitki seçimi"],
  [
    "uskudar-drenaj",
    "Üsküdar’da yağmur sonrası bahçede su birikiyorsa ne yapılmalı?",
  ],
  [
    "cekmekoy-proje",
    "Çekmeköy’de villa bahçesi tasarımı için plan ve 3D görselleştirme",
  ],
  [
    "basaksehir-site",
    "Başakşehir’de site peyzajı ve ortak alan bakımı nasıl planlanır?",
  ],
];

import Link from "next/link";
import { business as b, services, faq } from "./data";
import { Icon, Label, Whats, Photo, Contact, meta } from "./shared";
import { Cards } from "./posts";
export const metadata = meta(
  "Bahçe Tasarımı, Uygulama ve Bakım",
  "İstanbul merkezli ekibimizle bahçenizi ilk çizimden bitkilendirmeye, otomatik sulamadan mevsimlik bakıma kadar birlikte planlayalım.",
  "/",
);
export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo id="bahce-ana" priority />
        <div className="wrap">
          <Label>İstanbul · Peyzaj tasarımı ve uygulama</Label>
          <h1>
            Bahçeniz, evinizin
            <br />
            <em>bir parçası.</em>
          </h1>
          <p>
            Bahçenizi nasıl kullanacağınızı dinliyor, ilk çizimden mevsimlik
            bakıma kadar her adımı birlikte planlıyoruz.
          </p>
          <div className="flex flex-wrap gap-4">
            <Whats hero />
            <a className="btn" href="#hizmetler">
              Hizmetleri İncele <Icon name="down" />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <Photo id="bitki-dikimi" />
        <div>
          <Label>Hakkımızda</Label>
          <h2>
            Her bahçe, kendi
            <br />
            koşullarında <em>gelişir.</em>
          </h2>
          <p>
            Sabah güneşinin nereye düştüğüne, toprağın suyu nasıl tuttuğuna
            bakıyoruz. Bahçede geçirdiğiniz zamanı ve bakıma ayırabileceğiniz
            saatleri dinliyor, yolları ve bitkileri buna göre seçiyoruz.
          </p>
          <Link className="more" href="/hakkimizda">
            Bizi tanıyın <Icon />
          </Link>
        </div>
      </section>
      <section id="hizmetler" className="tint">
        <div className="wrap section split">
          <div>
            <Label>Hizmetlerimiz</Label>
            <h2>Keşiften bakıma</h2>
            {services.map((s, i) => (
              <Link key={s.id} className="row" href={"/hizmetlerimiz#" + s.id}>
                <small>0{i + 1}</small>
                <div>
                  {s.title}
                  <p>{s.benefit}</p>
                </div>
                <Icon />
              </Link>
            ))}
          </div>
          <Photo id={9} />
        </div>
      </section>
      <Contact>
        Bahçeniz için nereden başlayacağınızı birlikte belirleyelim. Alanın
        birkaç fotoğrafını ve bulunduğunuz ilçeyi WhatsApp’tan
        paylaşabilirsiniz.
      </Contact>
      <section className="wrap section">
        <Label>Çalışmalarımız</Label>
        <div className="stats grid grid-cols-2 md:grid-cols-4">
          {b.stats.map(([n, l]) => (
            <div key={n}>
              <strong>{n}</strong>
              {l}
            </div>
          ))}
        </div>
      </section>
      <section className="wrap section border-t border-black/15">
        <div className="flex justify-between items-baseline flex-wrap mb-8">
          <h2>Bahçe Notları</h2>
          <Link className="more" href="/blog">
            Tüm yazılar <Icon />
          </Link>
        </div>
        <Cards ids={[0, 2, 5]} />
      </section>
      <section className="wrap section border-t border-black/15">
        <h2>Sık Sorulan Sorular</h2>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <Contact dark>
        Aklınızda hâlâ bir soru mu var? Tasarım, uygulama veya bakım için
        ekibimizle görüşün.
      </Contact>
    </>
  );
}

import { business as b } from "../data";
import { Photo, Crumbs, Contact, meta, Label } from "../shared";
export const metadata = meta(
  "Hakkımızda",
  "Panay Peyzaj ekibinin keşif, tasarım, uygulama ve teslim sürecini tanıyın.",
  "/hakkimizda",
);
export default function About() {
  return (
    <>
      <Crumbs title="Hakkımızda" />
      <div className="wrap">
        <div className="split">
          <div>
            <h1>Hakkımızda</h1>
            <p>
              {b.name} olarak {b.stats[1][0]} yıllık deneyimimizi bahçelerin ve
              iç mekânların günlük kullanımına göre şekillenen tasarımlara
              aktarıyoruz. {b.coverage}
            </p>
            <p>
              Çocukların sık sık mutfaktan bahçeye çıktığı bir evde oyun alanını
              görüş mesafesinde tutuyoruz. Hafta sonları kapalı bir ofiste ise
              bitkileri seçerken bakım ekibinin hangi günler orada olduğunu
              soruyoruz.
            </p>
          </div>
          <Photo id={8} priority />
        </div>
        <section className="section">
          <Label>Nasıl çalışıyoruz?</Label>
          {[
            [
              "Tanışma ve keşif",
              "Alanı birlikte geziyor, korunacak bitkileri ve günlük ihtiyaçları belirliyoruz.",
            ],
            [
              "Tasarım ve teklif",
              "Yerleşim seçeneklerini, malzemeleri ve iş kalemlerini karşılaştırıyoruz.",
            ],
            [
              "Uygulama",
              "İş sırasını netleştirip altyapıyı, yolları ve bitkilendirmeyi plana göre tamamlıyoruz.",
            ],
            [
              "Teslim ve bakım",
              "Alanı birlikte kontrol ediyor, sulamayı gösteriyor ve mevsimlik işleri planlıyoruz.",
            ],
          ].map(([t, d]) => (
            <div className="row" key={t}>
              <div>
                <h2>{t}</h2>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
      <Contact>
        Alanınızı anlatın, ilk görüşmede birlikte değerlendirelim.
      </Contact>
    </>
  );
}

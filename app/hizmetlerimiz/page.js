import { services } from "../data";
import { Crumbs, Label, Photo, Whats, meta } from "../shared";
import { Related } from "../posts";
export const metadata = meta(
  "Hizmetlerimiz",
  "Keşiften uygulamaya, bahçe sulamasından ofis bitkilendirmesine kadar hizmetlerimizin kapsamını ve teslim aşamalarını inceleyin.",
  "/hizmetlerimiz",
);
export default function Services() {
  return (
    <>
      <Crumbs title="Hizmetlerimiz" />
      <div className="wrap">
        <h1>Hizmetlerimiz</h1>
        <p>
          Bir alanı baştan tasarlayabilir ya da yalnızca ihtiyaç duyduğunuz
          aşamada size eşlik edebiliriz. Çalışmanın kapsamını ve teslim edilecek
          işleri birlikte belirliyoruz.
        </p>
        {services.map(({ id, title, benefit, text, related }, i) => (
          <section className="service section split" key={id} id={id}>
            <div>
              <Photo id={[2, 8, "bitki-dikimi", 0, 4, 1][i]} priority={!i} />
              {i === 1 && (
                <>
                  <Photo id="peyzaj-3d" />
                  <small>
                    Plan ve perspektif çalışmalarından temsili örnekler
                  </small>
                </>
              )}
            </div>
            <div>
              <Label>Hizmet 0{i + 1}</Label>
              <h2>{title}</h2>
              <p>
                {benefit} {text}
              </p>
              <Whats topic={title} />
              <Related ids={related} />
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

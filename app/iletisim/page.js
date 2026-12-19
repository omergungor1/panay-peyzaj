import { Crumbs, Contact, meta } from "../shared";
export const metadata = meta(
  "İletişim",
  "Projeniz için telefon veya WhatsApp üzerinden ekibimize ulaşın. Çalışma saatlerimizi ve iletişim bilgilerimizi inceleyin.",
  "/iletisim",
);
export default function ContactPage() {
  return (
    <>
      <Crumbs title="İletişim" />
      <Contact expanded>
        İlk görüşme için ilçenizi, alanın yaklaşık büyüklüğünü ve neleri
        değiştirmek istediğinizi yazabilirsiniz. Birkaç güncel fotoğraf da bize
        yardımcı olur.
      </Contact>
    </>
  );
}

import Link from "next/link";
import { business } from "./data";
export const metadata = { title: business.name + " | Sayfa bulunamadı" };
export default function Missing() {
  return (
    <div className="wrap section">
      <h1>Sayfa bulunamadı</h1>
      <p>Aradığınız sayfa taşınmış olabilir.</p>
      <Link className="btn wa" href="/">
        Ana sayfaya dön
      </Link>
    </div>
  );
}

/* eslint-disable @next/next/no-img-element */
import "./globals.css";
import Link from "next/link";
import { business as b, origin, nav, services } from "./data";
import { Actions, Details, Schema } from "./shared";
import { Navigation } from "./interactive";
export const metadata = {
  metadataBase: new URL(
    origin ||
      (process.env.VERCEL_URL
        ? "https://" + process.env.VERCEL_URL
        : "http://localhost:" + (process.env.PORT || 3000)),
  ),
  robots: { index: !!origin, follow: !!origin },
};
async function Year() {
  "use cache";
  return new Date().getFullYear();
}
function Brand({ light }) {
  return (
    <Link href="/" className="brand">
      <img
        src={"/media/" + (light ? "light" : "mark") + ".png"}
        width="113"
        height="156"
        alt=""
      />
      {b.name}
    </Link>
  );
}
export default function Layout({ children }) {
  return (
    <html lang="tr-TR">
      <body>
        <a className="skip" href="#icerik">
          İçeriğe geç
        </a>
        <Schema
          data={{
            "@type": "Organization",
            name: b.name,
            telephone: b.phone,
            ...(origin && { url: origin, logo: origin + "/media/mark.png" }),
          }}
        />
        <header>
          <div className="wrap">
            <Brand />
            <Navigation>
              <Actions />
            </Navigation>
            <Actions variant="top" />
          </div>
        </header>
        <main id="icerik">{children}</main>
        <Actions variant="floating" />
        <footer className="dark">
          <div className="wrap">
            <div className="foot">
              <div>
                <Brand light />
                <p>{b.coverage}</p>
                <Actions />
              </div>
              <div>
                {Object.entries({ ...nav, "/hakkimizda": "Hakkımızda" }).map(
                  ([href, name]) => (
                    <Link key={href} href={href}>
                      {name}
                    </Link>
                  ),
                )}
              </div>
              <div>
                {services.map((s) => (
                  <Link key={s.id} href={"/hizmetlerimiz#" + s.id}>
                    {s.title}
                  </Link>
                ))}
              </div>
              <Details />
            </div>
            <small>
              © {<Year />} {b.name}. Tüm hakları saklıdır.
            </small>
          </div>
        </footer>
      </body>
    </html>
  );
}

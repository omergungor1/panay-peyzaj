import Link from "next/link";
import { business as b, origin, shareOrigin, topics } from "./data";
const paths = {
  call: "M7 3H4Q2 3 3 8Q6 19 17 21Q21 22 21 19V16L16 14L14 16Q10 14 8 10L10 8Z",
  wa: "M3 21L4.4 16.6A9.4 9.4 0 1 1 7.6 20Z M9 7L10.6 10L9.6 11Q10.6 13.4 13.3 14.3L14.4 13.2L17 14.6Q16 18.6 10 14.5Q5.2 10 8 7Z",
  arrow: "M4 12H20M13 5L20 12L13 19",
  down: "M12 4V20M5 13L12 20L19 13",
  YouTube: "M3 6Q12 4 21 6Q23 12 21 18Q12 20 3 18Q1 12 3 6ZM10 9L15 12L10 15Z",
  Instagram:
    "M8 3H16Q21 3 21 8V16Q21 21 16 21H8Q3 21 3 16V8Q3 3 8 3ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12M17 7H17.5",
  LinkedIn: "M3 3H21V21H3ZM7 10V17M7 7V7.4M11 10V17M11 13C11 9 17 9 17 13V17",
};
export function Icon({ name = "arrow" }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Label({ children }) {
  return (
    <div className="label">
      <svg
        aria-hidden="true"
        width="23"
        height="23"
        viewBox="-12 -12 24 24"
        fill="none"
        stroke="currentColor"
      >
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cy="-6"
            rx="3"
            ry="5"
            transform={"rotate(" + a + ")"}
          />
        ))}
        <circle r="2" />
      </svg>
      {children}
    </div>
  );
}
const phone = b.phone.replace(/ /g, "");
const external = { target: "_blank", rel: "noopener noreferrer" };
export function Whats({ topic, hero = false }) {
  const msg = topic
    ? "Merhaba, " + topic + " hakkında bilgi almak istiyorum."
    : b.message;
  return (
    <a
      className="btn wa"
      {...external}
      href={
        "https://wa.me/" + phone.slice(1) + "?text=" + encodeURIComponent(msg)
      }
      aria-label={hero ? "Projenizi Konuşalım, WhatsApp" : "WhatsApp"}
    >
      <Icon name="wa" />
      <span>{hero ? "Projenizi Konuşalım" : "WhatsApp"}</span>
    </a>
  );
}
export function Actions({ variant = "" }) {
  return (
    <div className={"actions " + variant}>
      <a className="btn call" href={"tel:" + phone} aria-label="Hemen Ara">
        <Icon name="call" />
        <span>Hemen Ara</span>
      </a>
      <Whats />
    </div>
  );
}
export function Details({ showRepresentative = false }) {
  return (
    <div className="details">
      {showRepresentative && (
        <div className="mb-4 border-b border-current/20 pb-4">
          <span className="text-sm">Yetkili</span>
          <h2 className="text-3xl">{b.representative}</h2>
        </div>
      )}
      <a href={"tel:" + phone}>{b.phone}</a>
      {b.emailConfirmed ? (
        <a href={"mailto:" + b.email}>{b.email}</a>
      ) : (
        <span>{b.email}</span>
      )}
      <span>{b.address}</span>
      <div className="my-3">
        {b.hours.map((h) => (
          <div key={h}>{h}</div>
        ))}
      </div>
      <div className="flex gap-4">
        {Object.entries(b.social).map(([name, url]) =>
          url ? (
            <a key={name} href={url} {...external} aria-label={name}>
              <Icon name={name} />
            </a>
          ) : (
            <span
              key={name}
              role="img"
              aria-label={name + " bağlantısı etkin değil"}
              className="opacity-55"
            >
              <Icon name={name} />
            </span>
          ),
        )}
      </div>
    </div>
  );
}
export function Contact({ children, dark, expanded }) {
  const Heading = expanded ? "h1" : "h2";
  return (
    <section
      className={expanded ? "wrap split section" : dark ? "dark band" : "band"}
    >
      <div className={expanded ? "" : "wrap contact"}>
        <div>
          <Heading>Bize Ulaşın</Heading>
          <p>{children}</p>
          {expanded && <p>{b.coverage}</p>}
        </div>
        <Actions />
      </div>
      {expanded && <Details showRepresentative />}
    </section>
  );
}
const alts = [
  "Çimleri sulayan yağmurlama başlığı",
  "Hazırlanmış toprak üzerinde rulo çim",
  "Ağaç gölgesinde yuvarlak masalı taş avlu",
  "Bahçe yolunu ve ağacı aydınlatan ışıklar",
  "Ofis penceresi önünde büyük saksı bitkileri",
  "Gül dalını kesen eldivenli bahçıvan",
  "Manzaralı terasta saksılar ve süs otları",
  "Yağmurla ıslanmış taş zeminde drenaj kanalı",
  "Ağaç ve yolları gösteren bahçe planı",
  "Apartmanlar arasında kıvrılan yürüyüş yolu",
];
export function Photo({ id, priority = false, card = false, wide = false }) {
  const hero = id === "bahce-ana",
    file = typeof id === "number" ? topics[id][0] : id;
  const base = "/media/" + file;
  const alt =
    typeof id === "number"
      ? alts[id]
      : hero
        ? "Zeytin ağacına uzanan taş patika ve güneşli bahçe"
        : id === "bitki-dikimi"
          ? "Eldivenli ellerle toprağa dikilen bitki"
          : "Ekranda üç boyutlu bahçe tasarımı";
  return (
    <picture>
      {hero && (
        <source
          media="(max-width: 549px)"
          srcSet="/media/mobile.webp"
          width="768"
          height="680"
        />
      )}
      <img
        src={base + ".webp"}
        alt={card ? "" : alt}
        width={hero ? 1774 : 1080}
        height={hero ? 887 : 714}
        srcSet={(hero ? [768, 1280, 1774] : [480, 768, 1080])
          .map((w, i) => base + (i === 2 ? "" : "-" + w) + ".webp " + w + "w")
          .join(", ")}
        sizes={
          hero
            ? "(max-width: 680px) 100vw, (max-width: 1160px) 1160px, 100vw"
            : wide
              ? "(max-width: 960px) 90vw, 860px"
              : card
                ? "(max-width: 760px) 90vw, (max-width: 1350px) 29vw, 395px"
                : "(max-width: 760px) 90vw, (max-width: 1350px) 44vw, 600px"
        }
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
export function meta(title, description, path, article = false) {
  const full = b.name + " | " + title;
  const image = {
    url: shareOrigin + "/media/panay-peyzaj.jpg",
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: b.name + " logosu ve zeytin ağaçlı bahçe",
  };
  return {
    title: full,
    description,
    ...(origin && { alternates: { canonical: origin + path } }),
    openGraph: {
      siteName: b.name,
      title: full,
      description,
      locale: "tr_TR",
      type: article ? "article" : "website",
      images: [image],
      url: shareOrigin + path,
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [image],
    },
  };
}
export function Schema({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Crumbs({ title, blog = false }) {
  const items = [
    ["Ana Sayfa", "/"],
    ...(blog ? [["Blog", "/blog"]] : []),
    [title],
  ];
  return (
    <nav className="wrap crumbs" aria-label="Sayfa yolu">
      <Schema
        data={{
          "@type": "BreadcrumbList",
          itemListElement: items.map(([name, path], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: path ? (origin || "") + path : undefined,
          })),
        }}
      />
      {items.map(([name, path]) =>
        path ? (
          <span key={path}>
            <Link href={path}>{name}</Link>　/　
          </span>
        ) : (
          name
        ),
      )}
    </nav>
  );
}

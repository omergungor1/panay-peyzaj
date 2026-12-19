import { notFound } from "next/navigation";
import Link from "next/link";
import { posts, Related } from "../../posts";
import { business, services, origin } from "../../data";
import { Crumbs, Schema, meta, Photo, Whats, Icon } from "../../shared";
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
async function find(params) {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }) {
  const p = await find(params);
  return meta(p.title, p.excerpt, p.href, true);
}
export default async function Post({ params }) {
  const p = await find(params),
    s = services[p.service];
  return (
    <>
      <Crumbs title={p.title} blog />
      <article className="wrap">
        <Schema
          data={{
            "@type": "BlogPosting",
            headline: p.title,
            description: p.excerpt,
            inLanguage: "tr-TR",
            articleSection: p.category,
            author: { "@type": "Organization", name: business.name },
            ...(origin && {
              url: origin + p.href,
              image: origin + "/media/" + p.slug + ".webp",
            }),
          }}
        />
        <small>
          {p.category} · {p.minutes} dk okuma
        </small>
        <h1>{p.title}</h1>
        <figure>
          <Photo id={p.id} wide priority />
          <figcaption>Temsili görsel</figcaption>
        </figure>
        <div className="prose">
          {p.body
            .trim()
            .split("\n")
            .map((line) =>
              line.startsWith("#") ? (
                <h2 key={line}>{line.slice(1)}</h2>
              ) : line.startsWith("-") ? (
                <ul key={line}>
                  {line
                    .slice(1)
                    .split("|")
                    .map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                </ul>
              ) : (
                <p key={line}>{line}</p>
              ),
            )}
          <Link className="more" href={"/hizmetlerimiz#" + s.id}>
            {s.title}
            <Icon />
          </Link>
          <Whats topic={"“" + p.title + "” yazınız"} />
          <Related ids={p.related} />
        </div>
      </article>
    </>
  );
}

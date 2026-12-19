import Link from "next/link";
import { Photo } from "./shared";
import { topics } from "./data";
import { articles } from "./articles";
export const posts = topics.map(([slug, title], i) => {
  const [category, service, related, excerpt, body] = articles[i];
  const minutes = Math.ceil(body.trim().split(/\s+/).length / 200);
  return {
    id: i,
    slug,
    title,
    category,
    service,
    related,
    excerpt,
    body,
    minutes,
    href: "/blog/" + slug,
  };
});
export function Card({ post, priority }) {
  return (
    <Link href={post.href}>
      <Photo id={post.id} card priority={priority} />
      <small>
        {post.category} · {post.minutes} dk okuma
      </small>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
    </Link>
  );
}
export function Cards({ ids }) {
  return (
    <div className="cards">
      {ids.map((i) => (
        <Card key={i} post={posts[i]} />
      ))}
    </div>
  );
}
export function Related({ ids }) {
  return (
    <div className="related">
      <h3>İlgili yazılar</h3>
      {ids.map((i) => (
        <Link key={i} href={posts[i].href}>
          {posts[i].title}
        </Link>
      ))}
    </div>
  );
}

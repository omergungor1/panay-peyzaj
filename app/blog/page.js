import { meta, Crumbs } from "../shared";
import { Filter } from "../interactive";
import { posts, Card } from "../posts";
export const metadata = meta(
  "Blog | Bahçe Notları",
  "Bahçe tasarımı, sulama, mevsimlik bakım ve bitki seçimi hakkında örnekler ve pratik kontrol listeleri.",
  "/blog",
);
export default function Blog() {
  return (
    <>
      <Crumbs title="Blog" />
      <div className="wrap pb-24">
        <h1>Bahçe Notları</h1>
        <p>Bahçeniz, terasınız ve iç mekânlarınız için öneriler.</p>
        <Filter categories={posts.map((p) => p.category)}>
          {posts.map((p) => (
            <Card key={p.slug} post={p} priority={!p.id} />
          ))}
        </Filter>
      </div>
    </>
  );
}

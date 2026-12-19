import { nav, topics, origin } from "./data";
export default function sitemap() {
  return origin
    ? [
        ...Object.keys(nav),
        "/hakkimizda",
        ...topics.map(([slug]) => "/blog/" + slug),
      ].map((path) => ({ url: origin + path }))
    : [];
}

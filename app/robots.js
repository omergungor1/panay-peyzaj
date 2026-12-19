import { origin } from "./data";
export default function robots() {
  return origin
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: origin + "/sitemap.xml",
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}

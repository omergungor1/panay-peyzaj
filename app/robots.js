import { origin } from "./data";
export default function robots() {
  return origin
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: origin + "/sitemap.xml",
      }
    : {
        rules: [
          {
            userAgent: [
              "WhatsApp",
              "facebookexternalhit",
              "Twitterbot",
              "LinkedInBot",
              "TelegramBot",
              "Slackbot",
              "Discordbot",
            ],
            allow: "/",
          },
          { userAgent: "*", disallow: "/" },
        ],
      };
}

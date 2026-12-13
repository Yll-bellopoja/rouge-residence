import type { MetadataRoute } from "next";
import { locales } from "./[lang]/dictionaries";

const SITE = "https://rouge-residence.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((lang) => ({
    url: `${SITE}/${lang}`,
    changeFrequency: "monthly",
    priority: lang === "en" ? 1 : 0.9,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `${SITE}/${l}`])),
    },
  }));
}

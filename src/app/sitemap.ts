import type { MetadataRoute } from "next";

const siteUrl = "https://univia.page.gd";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

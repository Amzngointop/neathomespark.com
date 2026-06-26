import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { guides } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://neathomespark.com";

  const staticPages = ["", "/guides", "/about", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const bestPages = articles.map((a) => ({
    url: `${base}/best/${a.categorySlug}`,
    lastModified: new Date(),
  }));

  const guidePages = guides.map((g) => ({
    url: `${base}/guides/${g.slug}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...bestPages, ...guidePages];
}

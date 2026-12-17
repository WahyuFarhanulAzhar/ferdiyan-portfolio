import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories, photos } = await getContent();
  const images = (list: typeof photos) => list.slice(0, 50).map((p) => p.src);

  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1, images: images(photos) },
    ...categories.map((c) => ({
      url: `${siteUrl}/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: images(photos.filter((p) => p.category === c.slug)),
    })),
  ];
}

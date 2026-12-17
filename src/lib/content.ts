import { cache } from "react";
import { createClient, defineQuery } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";
import * as demo from "@/data/demo";
import type { Content, Photo } from "./types";

/** How often (seconds) the site re-checks Sanity for changes. */
export const REVALIDATE = 60;

const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;

/** "/Portrait/ " → "portrait", so a hand-typed URL can't break the menu links. */
const cleanSlug = (s: string) => s.trim().toLowerCase().replace(/^\/+|\/+$/g, "").replace(/[^a-z0-9-]+/g, "-");

const query = defineQuery(`{
  "settings": *[_type == "settings"][0]{ name, email, instagram },
  "categories": *[_type == "category" && defined(slug.current)] | order(orderRank) {
    "slug": slug.current,
    "label": title,
    "photos": photos[defined(asset)]{
      _key,
      title,
      "src": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height,
      "lqip": asset->metadata.lqip
    }
  }
}`);

type Result = {
  settings: { name?: string; email?: string; instagram?: string } | null;
  categories: {
    slug: string;
    label: string;
    photos: { _key: string; title?: string; src: string; width: number; height: number; lqip?: string }[] | null;
  }[];
};

/**
 * "All" mixes the categories: 1st photo of each, then 2nd of each, and so on,
 * so the home page never starts with a long run of one category.
 */
function interleave(groups: Photo[][]): Photo[] {
  const out: Photo[] = [];
  const longest = Math.max(0, ...groups.map((g) => g.length));
  for (let i = 0; i < longest; i++) for (const g of groups) if (g[i]) out.push(g[i]);
  return out;
}

export const getContent = cache(async (): Promise<Content> => {
  if (!client) {
    const groups = demo.categories.map((c) => demo.photos.filter((p) => p.category === c.slug));
    return { site: demo.site, categories: demo.categories, photos: interleave(groups) };
  }

  const data = await client.fetch<Result>(query, {}, { next: { revalidate: REVALIDATE } });

  const categories = data.categories
    .map((c) => ({ ...c, slug: cleanSlug(c.slug) }))
    .filter((c) => c.slug.length > 0);

  const groups = categories.map((c) =>
    (c.photos ?? []).map<Photo>((p) => ({
      id: `${c.slug}-${p._key}`,
      src: p.src,
      width: p.width,
      height: p.height,
      title: p.title || c.label,
      category: c.slug,
      lqip: p.lqip,
    }))
  );

  return {
    site: {
      name: data.settings?.name || demo.site.name,
      email: data.settings?.email,
      instagram: data.settings?.instagram,
    },
    categories: categories.map(({ slug, label }) => ({ slug, label })),
    photos: interleave(groups),
  };
});

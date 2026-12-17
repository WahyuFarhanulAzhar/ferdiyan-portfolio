import type { Photo, Site } from "./types";

/**
 * Public URL of the site, used for canonical links, Open Graph and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL once the custom domain is live; on Vercel it falls back
 * to the project's production domain automatically.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/+$/, "");

/** A 1200×630 share image cropped from a photo (Sanity crops it on its CDN). */
export function ogImage(photo: Photo | undefined) {
  if (!photo) return undefined;
  const sanity = photo.src.startsWith("https://cdn.sanity.io/");
  return {
    url: sanity ? `${photo.src}?w=1200&h=630&fit=crop&auto=format` : photo.src,
    width: sanity ? 1200 : photo.width,
    height: sanity ? 630 : photo.height,
    alt: photo.title,
  };
}

export const describe = (site: Site, label?: string) =>
  label
    ? `${label} photography by ${site.name}.`
    : `Photography portfolio of ${site.name} — portrait, landscape and more.`;

/** schema.org data so search engines know whose portfolio this is. */
export function personJsonLd(site: Site) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: site.name,
        url: siteUrl,
        jobTitle: "Photographer",
        ...(site.email && { email: `mailto:${site.email}` }),
        ...(site.instagram && { sameAs: [site.instagram] }),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };
}

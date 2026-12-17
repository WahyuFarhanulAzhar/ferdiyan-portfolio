import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { getContent } from "@/lib/content";
import { describe, ogImage } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

// New categories added in the Studio appear without a rebuild.
export const revalidate = 60;

async function load(slug: string) {
  const { site, categories, photos } = await getContent();
  const cat = categories.find((c) => c.slug === slug);
  return cat ? { site, cat, photos: photos.filter((p) => p.category === slug) } : null;
}

export async function generateStaticParams() {
  const { categories } = await getContent();
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load((await params).category);
  if (!found) return {};
  const { site, cat, photos } = found;
  const description = describe(site, cat.label);
  const image = ogImage(photos[0]);
  return {
    title: cat.label,
    description,
    alternates: { canonical: `/${cat.slug}` },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${cat.label} — ${site.name}`,
      description,
      url: `/${cat.slug}`,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${cat.label} — ${site.name}`,
      description,
      images: image ? [image.url] : undefined,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const found = await load((await params).category);
  if (!found) notFound();

  return (
    <>
      <h1 className="sr-only">{found.cat.label}</h1>
      <Gallery photos={found.photos} />
    </>
  );
}

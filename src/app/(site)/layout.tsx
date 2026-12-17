import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import { getContent } from "@/lib/content";
import { describe, ogImage, personJsonLd, siteUrl } from "@/lib/seo";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { site, photos } = await getContent();
  const description = describe(site);
  const image = ogImage(photos[0]);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: site.name, template: `%s — ${site.name}` },
    description,
    applicationName: site.name,
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: site.name,
      description,
      url: "/",
      locale: "en_US",
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: site.name,
      description,
      images: image ? [image.url] : undefined,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

export const viewport: Viewport = {
  themeColor: "#121110",
  colorScheme: "dark",
};

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { site, categories, photos } = await getContent();

  const links = [
    { href: "/", label: "All", count: photos.length },
    ...categories.map((c) => ({
      href: `/${c.slug}`,
      label: c.label,
      count: photos.filter((p) => p.category === c.slug).length,
    })),
  ];

  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        {/* Lets CSS pre-hide tiles for the reveal only when JS is available. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(site)).replace(/</g, "\\u003c") }}
        />
        <Header site={site} links={links} />
        <main>{children}</main>
        <footer className="footer label">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        </footer>
      </body>
    </html>
  );
}

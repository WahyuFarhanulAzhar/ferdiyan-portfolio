import type { ImageLoader } from "next/image";

/** Let Sanity's image CDN do the resizing and format conversion (WebP/AVIF). */
const sanityLoader: ImageLoader = ({ src, width, quality }) =>
  `${src}?w=${width}&q=${quality ?? 75}&fit=max&auto=format`;

export const loaderFor = (src: string) => (src.startsWith("https://cdn.sanity.io/") ? sanityLoader : undefined);

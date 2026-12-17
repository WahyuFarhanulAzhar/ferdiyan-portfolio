// Demo content, used only until a Sanity project is connected (see .env.example).
// Once Sanity is set up, all photos, categories and settings are managed at /studio.
import type { Category, Photo, Site } from "@/lib/types";

export const site: Site = {
  name: "Ferdiyan Aditya",
  email: "hello@ferdiyan.com",
  instagram: "https://instagram.com/",
};

export const categories: Category[] = [
  { slug: "portrait", label: "Portrait" },
  { slug: "landscape", label: "Landscape" },
  { slug: "street", label: "Street" },
  { slug: "editorial", label: "Editorial" },
];

// Placeholder helper — swaps in a picsum.photos image at the given size.
const p = (id: number, w: number, h: number) => `https://picsum.photos/id/${id}/${w}/${h}`;

export const photos: Photo[] = [
  { id: "01", src: p(64, 1200, 1600), width: 1200, height: 1600, title: "Ana, morning light", category: "portrait" },
  { id: "02", src: p(1015, 1600, 1067), width: 1600, height: 1067, title: "River bend", category: "landscape" },
  { id: "03", src: p(1067, 1200, 1500), width: 1200, height: 1500, title: "Crosswalk", category: "street" },
  { id: "04", src: p(342, 1200, 1600), width: 1200, height: 1600, title: "Linen", category: "editorial" },
  { id: "05", src: p(1005, 1400, 1400), width: 1400, height: 1400, title: "The hat", category: "portrait" },
  { id: "06", src: p(1018, 1200, 1600), width: 1200, height: 1600, title: "North ridge", category: "landscape" },
  { id: "07", src: p(1047, 1600, 1067), width: 1600, height: 1067, title: "Rooftops", category: "street" },
  { id: "08", src: p(338, 1600, 1200), width: 1600, height: 1200, title: "Studio no. 4", category: "editorial" },
  { id: "09", src: p(91, 1200, 1500), width: 1200, height: 1500, title: "Window seat", category: "portrait" },
  { id: "10", src: p(1036, 1600, 1067), width: 1600, height: 1067, title: "First snow", category: "landscape" },
  { id: "11", src: p(1044, 1200, 1600), width: 1200, height: 1600, title: "Late bus", category: "street" },
  { id: "12", src: p(325, 1200, 1500), width: 1200, height: 1500, title: "Monochrome", category: "editorial" },
  { id: "13", src: p(177, 1600, 1067), width: 1600, height: 1067, title: "Outskirts", category: "portrait" },
  { id: "14", src: p(1016, 1400, 1400), width: 1400, height: 1400, title: "Red canyon", category: "landscape" },
  { id: "15", src: p(1050, 1200, 1500), width: 1200, height: 1500, title: "Corner store", category: "street" },
  { id: "16", src: p(399, 1200, 1600), width: 1200, height: 1600, title: "Fold", category: "editorial" },
  { id: "17", src: p(1011, 1600, 1200), width: 1600, height: 1200, title: "Paddle", category: "portrait" },
  { id: "18", src: p(1039, 1200, 1500), width: 1200, height: 1500, title: "Falls", category: "landscape" },
  { id: "19", src: p(1084, 1600, 1067), width: 1600, height: 1067, title: "Tides", category: "street" },
  { id: "20", src: p(447, 1400, 1400), width: 1400, height: 1400, title: "Still", category: "editorial" },
  { id: "21", src: p(1027, 1200, 1600), width: 1200, height: 1600, title: "Mira", category: "portrait" },
  { id: "22", src: p(1043, 1600, 1067), width: 1600, height: 1067, title: "Fog line", category: "landscape" },
  { id: "23", src: p(1078, 1200, 1500), width: 1200, height: 1500, title: "Platform 2", category: "street" },
  { id: "24", src: p(1062, 1600, 1200), width: 1600, height: 1200, title: "Soft goods", category: "editorial" },
];


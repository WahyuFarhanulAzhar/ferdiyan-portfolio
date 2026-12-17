export type Site = {
  name: string;
  email?: string;
  instagram?: string;
};

export type Category = { slug: string; label: string };

export type Photo = {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  category: string; // category slug
  lqip?: string; // tiny blurred preview from Sanity
};

export type Content = {
  site: Site;
  categories: Category[];
  photos: Photo[]; // the "All" feed
};

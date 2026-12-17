import Gallery from "@/components/Gallery";
import { getContent } from "@/lib/content";

export const revalidate = 60;

export default async function Home() {
  const { photos } = await getContent();
  return (
    <>
      <h1 className="sr-only">Selected work</h1>
      <Gallery photos={photos} />
    </>
  );
}

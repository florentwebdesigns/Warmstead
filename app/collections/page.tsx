import type { Metadata } from "next";
import { CollectionTile } from "@/components/home/CollectionTile";
import { PageHero } from "@/components/ui/PageHero";
import { getCollections } from "@/lib/shopify";
import { collectionArt, fallbackArt, photos, retiredCollectionHandles } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Collections",
  description: "Blankets and throws, candles, cozy lighting, home decor and thoughtful gifts from Warmstead.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const collections = await getCollections();
  return (
    <>
      <PageHero kicker="Collections" title="Every kind of comfort." intro="Browse by feeling: soft things, glowing things, and the small gifts that say you thought of someone." photo={photos.lampGlow} />
      <section className="wrap py-20 md:py-28">
        <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {collections.filter((c) => !retiredCollectionHandles.includes(c.handle)).map((c, i) => {
            const art = collectionArt[c.handle] ?? fallbackArt;
            return (
              <li key={c.handle} className={i % 3 === 1 ? "lg:mt-20" : ""}>
                <CollectionTile
                  handle={c.handle}
                  title={c.title}
                  line={c.description || art.line}
                  photo={art.photo}
                  imageUrl={c.image?.url}
                  imageAlt={c.image?.altText}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

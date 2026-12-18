import Link from "next/link";
import { CollectionTile } from "./CollectionTile";
import { Reveal } from "@/components/motion/Reveal";
import { collectionArt, fallbackArt } from "@/lib/site";
import type { Collection } from "@/lib/shopify/types";

export function FeaturedCollections({ collections }: { collections: Collection[] }) {
  if (collections.length === 0) return null;
  const tiles = collections.map((c) => {
    const art = collectionArt[c.handle] ?? fallbackArt;
    return { ...c, photo: art.photo, line: c.description || art.line };
  });
  const [a, b, c, ...rest] = tiles;

  return (
    <section aria-labelledby="collections-heading" className="py-[clamp(5rem,10vw,9rem)]">
      <div className="wrap">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 id="collections-heading" className="display max-w-[14ch] text-[clamp(2.6rem,1.6rem+3.6vw,5.25rem)]">
              Find your corner of cozy.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm md:pb-3">
            <p className="text-walnut">Each collection is built around a different kind of comfort, from the first coffee to the last candle.</p>
            <Link href="/collections" className="link-draw mt-5 inline-block text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
              All collections
            </Link>
          </Reveal>
        </div>

        {/* Desktop: an editorial spread. Mobile: one swipeable row. */}
        <div className="hidden gap-x-8 gap-y-16 lg:grid lg:grid-cols-12">
          {a && (
            <CollectionTile {...a} overlay className="lg:col-span-7 lg:row-span-2" ratio="aspect-[4/5] h-full" sizes="(min-width: 1024px) 58vw, 100vw" imageUrl={a.image?.url} imageAlt={a.image?.altText} />
          )}
          {b && <CollectionTile {...b} overlay className="lg:col-span-5" ratio="aspect-[5/4]" sizes="42vw" imageUrl={b.image?.url} imageAlt={b.image?.altText} />}
          {c && <CollectionTile {...c} overlay className="lg:col-span-5" ratio="aspect-[5/4]" sizes="42vw" imageUrl={c.image?.url} imageAlt={c.image?.altText} />}
          {rest.slice(0, 3).map((t, i) => (
            <CollectionTile
              key={t.handle}
              {...t}
              className={`lg:col-span-4 ${i === 1 ? "lg:mt-20" : ""}`}
              ratio="aspect-[4/5]"
              sizes="33vw"
              imageUrl={t.image?.url}
              imageAlt={t.image?.altText}
            />
          ))}
        </div>

        <div className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] lg:hidden">
          {tiles.map((t, i) => (
            <CollectionTile
              key={t.handle}
              {...t}
              overlay
              className={`shrink-0 snap-start ${i === 0 ? "w-[86%] md:w-[56%]" : "w-[72%] md:w-[44%]"}`}
              ratio="aspect-[3/4]"
              sizes="(min-width: 768px) 56vw, 86vw"
              imageUrl={t.image?.url}
              imageAlt={t.image?.altText}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

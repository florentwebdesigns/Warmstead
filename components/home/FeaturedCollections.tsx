import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { collectionCover } from "@/lib/ambience";
import type { Collection } from "@/lib/shopify/types";

/**
 * "Find your corner of cozy": every collection in one row of small portrait
 * tiles, each showing the same image its collection page opens on.
 */
export function FeaturedCollections({ collections }: { collections: Collection[] }) {
  if (collections.length === 0) return null;

  return (
    <section aria-labelledby="collections-heading" className="py-[clamp(3.5rem,6vw,5.5rem)]">
      <div className="wrap">
        <div className="mb-8 flex items-end justify-between gap-6 md:mb-10">
          <Reveal>
            <h2 id="collections-heading" className="display text-[clamp(2.1rem,1.5rem+2.2vw,3.5rem)]">
              Find your corner of cozy.
            </h2>
          </Reveal>
          <Link href="/collections" className="link-draw shrink-0 text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
            All collections
          </Link>
        </div>

        <ul className="no-scrollbar -mx-[var(--gutter)] grid snap-x snap-mandatory auto-cols-[42%] grid-flow-col gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] sm:auto-cols-[28%] md:auto-cols-[22%] lg:mx-0 lg:auto-cols-[minmax(0,1fr)] lg:gap-4 lg:px-0">
          {collections.map((c) => {
            const cover = collectionCover(c.handle);
            return (
              <li key={c.handle} className="snap-start">
                <Link href={`/collections/${c.handle}`} className="group relative block aspect-[3/4] overflow-hidden bg-hearth">
                  <Image
                    src={cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 15vw, (min-width: 640px) 28vw, 42vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-hearth)] group-hover:scale-[1.05]"
                    style={{ objectPosition: cover.position }}
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-hearth/85 via-hearth/15 to-transparent" />
                  <span className="title absolute inset-x-3 bottom-3 text-[1.05rem] leading-tight text-ivory lg:text-[1.15rem]">{c.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

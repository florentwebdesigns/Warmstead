import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { photos } from "@/lib/site";
import type { ProductCard as Card } from "@/lib/shopify/types";

/** The gift edit: a short intro next to real gift products you can add to the bag. */
export function Gifting({ products }: { products: Card[] }) {
  return (
    <section aria-labelledby="gifting-heading" className="py-[clamp(3.5rem,6vw,5.5rem)] text-ivory" style={{ ["--flame" as string]: "var(--color-oat)" }}>
      <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        <Reveal className="relative overflow-hidden lg:col-span-4">
          <div className="relative flex h-full min-h-[16rem] flex-col justify-end p-6 sm:p-8">
            <Image src={photos.tyingTwine.src} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-hearth/90 via-hearth/45 to-hearth/10" />
            <div className="relative">
              <p className="marker mb-3 text-oat">The gift edit</p>
              <h2 id="gifting-heading" className="display text-[clamp(1.9rem,1.4rem+1.6vw,2.75rem)] leading-[1.05]">
                Give the feeling of coming home.
              </h2>
              <Link href="/collections/gifts" className="btn btn-caramel mt-6">
                Shop gifts
              </Link>
            </div>
          </div>
        </Reveal>

        {products.length > 0 && (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:col-span-8 lg:gap-x-6">
            {products.slice(0, 4).map((p) => (
              <li key={p.id}>
                <ProductCard product={p} sizes="(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

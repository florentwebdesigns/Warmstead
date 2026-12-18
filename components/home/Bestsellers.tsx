import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import type { ProductCard as Card } from "@/lib/shopify/types";

/**
 * Only rendered when the merchant has curated the "Best Sellers" collection in
 * Shopify from their real sales, so nothing is labelled a bestseller by default.
 */
export function Bestsellers({ products }: { products: Card[] }) {
  if (products.length === 0) return null;
  const [first, ...others] = products;
  return (
    <section aria-labelledby="bestsellers-heading" className="py-[clamp(5rem,9vw,8rem)]">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <Reveal>
              <h2 id="bestsellers-heading" className="display text-[clamp(2.4rem,1.6rem+2.8vw,4.25rem)]">
                Most loved
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xs text-walnut">The pieces our customers reach for again, and buy a second time to give away.</p>
              <Link href="/collections/best-sellers" className="link-draw mt-7 inline-block text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
                Shop best sellers
              </Link>
            </Reveal>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:col-span-8 lg:gap-x-8">
          <div className="col-span-2 sm:col-span-1 sm:row-span-2">
            <ProductCard product={first} sizes="(min-width: 1024px) 33vw, 100vw" />
          </div>
          {others.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} sizes="(min-width: 1024px) 16vw, 50vw" />
          ))}
        </div>
      </div>
    </section>
  );
}

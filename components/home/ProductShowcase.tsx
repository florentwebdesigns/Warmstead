import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { NewsletterForm } from "@/components/NewsletterForm";
import type { ProductCard as Card } from "@/lib/shopify/types";

/** "Just arrived": real products from Shopify, or an honest empty state. */
export function ProductShowcase({ products, href }: { products: Card[]; href: string }) {
  return (
    <section aria-labelledby="arrivals-heading" className="bg-linen py-[clamp(5rem,9vw,8rem)]">
      <div className="wrap">
        <div className="mb-12 flex items-end justify-between gap-6">
          <Reveal>
            <h2 id="arrivals-heading" className="display text-[clamp(2.4rem,1.6rem+2.8vw,4.25rem)]">
              Just arrived
            </h2>
          </Reveal>
          {products.length > 0 && (
            <Link href={href} className="link-draw shrink-0 text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
              Shop new arrivals
            </Link>
          )}
        </div>

        {products.length > 0 ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {products.slice(0, 8).map((p, i) => (
              <li key={p.id} className={i % 4 === 1 || i % 4 === 3 ? "lg:mt-16" : ""}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid items-end gap-10 border-t border-espresso/15 pt-10 md:grid-cols-[1.3fr_1fr] md:gap-20">
            <div>
              <p className="title max-w-[22ch] text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)]">
                The first pieces are being chosen with care, and they&rsquo;ll appear here the moment they&rsquo;re ready.
              </p>
              <p className="mt-4 max-w-md text-walnut">Leave your email and we&rsquo;ll let you know when the collection opens.</p>
            </div>
            <NewsletterForm id="arrivals-newsletter" />
          </div>
        )}
      </div>
    </section>
  );
}

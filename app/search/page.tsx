import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { SearchIcon } from "@/components/Icons";
import { getProducts } from "@/lib/shopify";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim().slice(0, 100);
  const { products } = query ? await getProducts({ first: 48, query, sort: "relevance" }) : { products: [] };

  return (
    <div className="wrap pt-[calc(var(--header-h)+3.5rem)] pb-24">
      <form role="search" action="/search" className="flex items-center gap-4 border-b border-espresso/30 pb-4 focus-within:border-espresso">
        <SearchIcon className="size-7 shrink-0 text-walnut" />
        <label htmlFor="q" className="sr-only">
          Search
        </label>
        <input id="q" name="q" type="search" defaultValue={query} placeholder="What are you looking for?" className="display w-full bg-transparent text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] outline-none placeholder:text-espresso/30" />
        <button type="submit" className="btn btn-solid hidden sm:inline-flex">
          Search
        </button>
      </form>

      {query && (
        <p className="mt-6 text-walnut" aria-live="polite">
          {products.length === 0 ? `Nothing matches “${query}” yet.` : `${products.length} ${products.length === 1 ? "result" : "results"} for “${query}”`}
        </p>
      )}

      {products.length > 0 ? (
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {products.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-14">
          <p className="mb-5 text-sm">Try a collection instead</p>
          <ul className="flex flex-wrap gap-3">
            {[
              ["Blankets & throws", "blankets-throws"],
              ["Candles & fragrance", "candles-fragrance"],
              ["Cozy lighting", "cozy-lighting"],
              ["Gifts", "gifts"],
            ].map(([label, handle]) => (
              <li key={handle}>
                <Link href={`/collections/${handle}`} className="btn btn-line">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { PageHero } from "@/components/ui/PageHero";
import { SortSelect } from "@/components/ui/SortSelect";
import { NewsletterForm } from "@/components/NewsletterForm";
import {
  getCollectionProducts,
  getCollections,
  getProducts,
  isShopifyConfigured,
  type CollectionSort,
  type ProductCard as Card,
} from "@/lib/shopify";
import { collectionArt, fallbackArt } from "@/lib/site";

type Props = { params: Promise<{ handle: string }>; searchParams: Promise<{ sort?: string; after?: string }> };

const sorts: { value: CollectionSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "title", label: "Alphabetical" },
];

const ALL = { handle: "all", title: "Shop all", description: "Everything we carry, from soft throws to slow-burning candles." };

async function resolve(handle: string) {
  if (handle === "all") return { ...ALL, image: null };
  const collections = await getCollections();
  return collections.find((c) => c.handle === handle) ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const c = await resolve(handle);
  if (!c) return { title: "Collection not found" };
  const seo = "seo" in c ? c.seo : null;
  return {
    title: seo?.title || c.title,
    description: seo?.description || c.description || collectionArt[handle]?.line,
    alternates: { canonical: `/collections/${handle}` },
  };
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { handle } = await params;
  const { sort: rawSort, after } = await searchParams;
  const sort = (sorts.find((s) => s.value === rawSort)?.value ?? (handle === "all" ? "newest" : "featured")) as CollectionSort;

  const meta = await resolve(handle);
  if (!meta && isShopifyConfigured) notFound();

  let products: Card[] = [];
  let pageInfo = { hasNextPage: false, endCursor: null as string | null };

  if (handle === "all") {
    const res = await getProducts({ first: 24, after, sort: sort === "featured" ? "newest" : sort });
    products = res.products;
    pageInfo = res.pageInfo;
  } else {
    const res = await getCollectionProducts(handle, { first: 24, after, sort });
    if (!res && !meta) notFound();
    products = res?.products ?? [];
    pageInfo = res?.pageInfo ?? pageInfo;
  }

  const art = collectionArt[handle] ?? fallbackArt;
  const title = meta?.title ?? handle;
  const description = meta?.description || art.line;

  return (
    <>
      <PageHero kicker="Collection" title={title} intro={description} photo={art.photo} imageUrl={meta?.image?.url} />

      <section className="wrap py-14 md:py-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-espresso/10 pb-5">
          <p className="text-sm text-walnut tabular-nums">
            {products.length === 0 ? "No pieces yet" : `${products.length}${pageInfo.hasNextPage ? "+" : ""} ${products.length === 1 ? "piece" : "pieces"}`}
          </p>
          {products.length > 1 && (
            <Suspense>
              <SortSelect options={handle === "all" ? sorts.filter((s) => s.value !== "featured") : sorts} value={sort} />
            </Suspense>
          )}
        </div>

        {products.length > 0 ? (
          <>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 xl:grid-cols-4">
              {products.map((p, i) => (
                <li key={p.id}>
                  <ProductCard product={p} priority={i < 4} sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw" />
                </li>
              ))}
            </ul>
            {pageInfo.hasNextPage && pageInfo.endCursor && (
              <div className="mt-16 flex justify-center gap-4">
                {after && (
                  <Link href={`/collections/${handle}?sort=${sort}`} className="btn btn-line">
                    Back to start
                  </Link>
                )}
                <Link href={`/collections/${handle}?sort=${sort}&after=${encodeURIComponent(pageInfo.endCursor)}`} className="btn btn-solid">
                  Show more
                </Link>
              </div>
            )}
          </>
        ) : (
          <div className="grid gap-12 py-8 md:grid-cols-[1.2fr_1fr] md:gap-20">
            <div>
              <p className="title max-w-[20ch] text-[clamp(1.75rem,1.3rem+1.4vw,2.6rem)]">
                This collection is being gathered. The first pieces will appear here soon.
              </p>
              <Link href="/collections" className="link-draw mt-8 inline-block text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
                Browse other collections
              </Link>
            </div>
            <div>
              <p className="mb-6 text-walnut">Get a note the day it opens.</p>
              <NewsletterForm id="collection-newsletter" />
            </div>
          </div>
        )}
      </section>
    </>
  );
}

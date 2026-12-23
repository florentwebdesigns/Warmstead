import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { CollectionAmbience } from "@/components/ambient/CollectionAmbience";
import { collectionAmbience, type Ambience } from "@/lib/ambience";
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
import { collectionArt, fallbackArt, saleActive, site } from "@/lib/site";

type Props = { params: Promise<{ handle: string }>; searchParams: Promise<{ sort?: string; after?: string; max?: string }> };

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
  const { sort: rawSort, after, max: rawMax } = await searchParams;
  // Shop by budget: only on "Shop all", only whole-dollar ceilings.
  const max = handle === "all" && /^\d{1,4}$/.test(rawMax ?? "") ? Number(rawMax) : undefined;
  const keep = max ? `&max=${max}` : "";
  const sort = (sorts.find((s) => s.value === rawSort)?.value ?? (handle === "all" ? "newest" : "featured")) as CollectionSort;

  const meta = await resolve(handle);
  if (!meta && isShopifyConfigured) notFound();

  let products: Card[] = [];
  let pageInfo = { hasNextPage: false, endCursor: null as string | null };

  if (handle === "all") {
    const res = await getProducts({ first: 24, after, sort: sort === "featured" ? "newest" : sort, maxPrice: max });
    products = res.products;
    pageInfo = res.pageInfo;
  } else {
    const res = await getCollectionProducts(handle, { first: 24, after, sort });
    if (!res && !meta) notFound();
    products = res?.products ?? [];
    pageInfo = res?.pageInfo ?? pageInfo;
  }

  const art = collectionArt[handle] ?? fallbackArt;
  const title = max ? `Under $${max}` : (meta?.title ?? handle);
  const description = max ? `Everything we carry for $${max} or less${saleActive() ? `, before your ${site.sale.percent}% holiday discount` : ""}.` : meta?.description || art.line;
  const fallbackSrc = meta?.image?.url ?? art.photo.src;
  const media: Ambience = collectionAmbience[handle] ?? {
    kind: "image",
    src: withWidth(fallbackSrc, 1920),
    srcSmall: withWidth(fallbackSrc, 768),
    position: meta?.image?.url ? undefined : art.photo.position,
  };

  return (
    <>
      <CollectionAmbience media={media} />

      <div className="on-dark relative z-10">
      <section className="flex min-h-[clamp(26rem,74svh,46rem)] items-end pt-[var(--header-h)]">
        <div className="wrap pt-16 pb-14 md:pb-20">
          <p className="marker mb-5 flex items-center gap-4 text-oat">
            <span aria-hidden="true" className="h-px w-10 bg-caramel" />
            {handle === "all" ? "Everything Warmstead" : "Collection"}
          </p>
          <h1 className="display max-w-[16ch] text-[clamp(2.8rem,1.6rem+4.6vw,6.5rem)] text-ivory [text-shadow:0_2px_30px_rgba(30,20,13,0.35)]">{title}</h1>
          {description && <p className="lede mt-5 max-w-xl text-oat">{description}</p>}
        </div>
      </section>

      <section className="wrap pt-6 pb-24 md:pb-32">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-espresso/15 pb-5">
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
                  <Link href={`/collections/${handle}?sort=${sort}${keep}`} className="btn btn-line">
                    Back to start
                  </Link>
                )}
                <Link href={`/collections/${handle}?sort=${sort}${keep}&after=${encodeURIComponent(pageInfo.endCursor)}`} className="btn btn-solid">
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
      </div>
    </>
  );
}

/** Ask Shopify's CDN for a sized rendition; other URLs are returned unchanged. */
function withWidth(src: string, width: number) {
  if (!src.startsWith("https://cdn.shopify.com")) return src;
  const url = new URL(src);
  url.searchParams.set("width", String(width));
  return url.toString();
}

import "server-only";
import {
  cartCreateMutation,
  cartLinesAddMutation,
  cartLinesRemoveMutation,
  cartLinesUpdateMutation,
  getCartQuery,
  getCollectionProductsQuery,
  getCollectionsQuery,
  getProductQuery,
  getProductRecommendationsQuery,
  getProductsQuery,
  getShopQuery,
} from "./queries";
import type {
  Cart,
  Collection,
  CollectionWithProducts,
  Image,
  Policy,
  Product,
  ProductCard,
  ProductVideo,
  ShopInfo,
} from "./types";

export * from "./types";
import { collectionSnapshot } from "./snapshot";

const domain = process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "");
const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION || "2026-10";

/** True once the Storefront API credentials are present. */
export const isShopifyConfigured = Boolean(domain && token);

export const TAGS = { collections: "collections", products: "products", shop: "shop" } as const;

export class ShopifyError extends Error {}

type FetchOptions = {
  query: string;
  variables?: Record<string, unknown>;
  tags?: string[];
  /** Cart reads and writes must never be cached. */
  cache?: "no-store";
};

async function shopifyFetch<T>({ query, variables, tags, cache }: FetchOptions): Promise<T> {
  if (!isShopifyConfigured) throw new ShopifyError("Shopify Storefront API is not configured.");

  const res = await fetch(`https://${domain}/api/${apiVersion}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // The public Storefront token is still only ever sent from the server.
      "X-Shopify-Storefront-Access-Token": token!,
    },
    body: JSON.stringify({ query, variables }),
    ...(cache === "no-store"
      ? { cache: "no-store" as const }
      : { cache: "force-cache" as const, next: { tags, revalidate: 300 } }),
  });

  if (!res.ok) throw new ShopifyError(`Shopify responded with ${res.status} ${res.statusText}`);
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) throw new ShopifyError(json.errors.map((e) => e.message).join("; "));
  if (!json.data) throw new ShopifyError("Shopify returned no data.");
  return json.data;
}

/**
 * Wraps a read so the storefront keeps rendering (with empty states) when the
 * API is unreachable or not configured yet, instead of throwing a 500.
 */
async function safe<T>(fn: () => Promise<T>, fallback: T, label: string): Promise<T> {
  if (!isShopifyConfigured) return fallback;
  try {
    return await fn();
  } catch (error) {
    console.error(`[shopify] ${label} failed:`, error);
    return fallback;
  }
}

/* ---------------------------------- shaping --------------------------------- */

type Nodes<T> = { nodes: T[] };

type RawCard = Omit<ProductCard, "secondaryImage" | "singleVariantId" | "rating"> & {
  cardImages: Nodes<Image>;
  ratingField?: { value: string } | null;
  ratingCountField?: { value: string } | null;
  cardVariants: Nodes<{ id: string; availableForSale: boolean }>;
};

type RawProduct = RawCard &
  Omit<Product, keyof ProductCard | "images" | "variants"> & {
    gallery: Nodes<Image>;
    videoMedia?: Nodes<{
      mediaContentType: string;
      alt: string | null;
      sources?: ProductVideo["sources"];
      previewImage?: Image | null;
    }>;
    variants: Nodes<Product["variants"][number]>;
  };

/** Reads the standard reviews.rating (JSON) and reviews.rating_count metafields. */
function toRating(rating?: { value: string } | null, count?: { value: string } | null): ProductCard["rating"] {
  if (!rating?.value || !count?.value) return null;
  try {
    const parsed = JSON.parse(rating.value) as { value?: string; scale_max?: string };
    const value = Number(parsed.value);
    const max = Number(parsed.scale_max ?? 5) || 5;
    const n = Number(count.value);
    return Number.isFinite(value) && n > 0 ? { value, max, count: n } : null;
  } catch {
    return null;
  }
}

function toCard(raw: RawCard): ProductCard {
  const { cardImages, cardVariants, ratingField, ratingCountField, ...rest } = raw;
  const secondary = cardImages.nodes.find((img) => img.url !== raw.featuredImage?.url) ?? null;
  const only = cardVariants.nodes.length === 1 ? cardVariants.nodes[0] : null;
  return {
    ...rest,
    secondaryImage: secondary,
    singleVariantId: only && only.availableForSale ? only.id : null,
    rating: toRating(ratingField, ratingCountField),
  };
}

function toProduct(raw: RawProduct): Product {
  const card = toCard(raw);
  return {
    ...raw,
    ...card,
    images: raw.gallery.nodes,
    videos: (raw.videoMedia?.nodes ?? [])
      .filter((m) => m.mediaContentType === "VIDEO" && m.sources?.length)
      .map((m) => ({ alt: m.alt, sources: m.sources!, poster: m.previewImage ?? null })),
    variants: raw.variants.nodes.map((v) => ({ ...v, quantityAvailable: v.quantityAvailable ?? null })),
  };
}

type RawCart = Omit<Cart, "lines"> & { lines: Nodes<Cart["lines"][number]> };

function toCart(raw: RawCart): Cart {
  return { ...raw, lines: raw.lines.nodes.filter((line) => Boolean(line.merchandise?.id)) };
}

/* ---------------------------------- catalog --------------------------------- */

export async function getCollections(): Promise<Collection[]> {
  if (!isShopifyConfigured) return collectionSnapshot;
  return safe(
    async () => {
      const data = await shopifyFetch<{ collections: Nodes<Collection & { products: Nodes<{ id: string }> }> }>({
        query: getCollectionsQuery,
        tags: [TAGS.collections],
      });
      // "frontpage" is Shopify's internal home-page collection, not a real category.
      return data.collections.nodes
        .filter((c) => c.handle !== "frontpage")
        .map(({ products, ...c }) => ({ ...c, hasProducts: products.nodes.length > 0 }));
    },
    [],
    "getCollections",
  );
}

export type CollectionSort = "featured" | "newest" | "price-asc" | "price-desc" | "title";

const collectionSortKeys: Record<CollectionSort, { sortKey: string; reverse: boolean }> = {
  featured: { sortKey: "COLLECTION_DEFAULT", reverse: false },
  newest: { sortKey: "CREATED", reverse: true },
  "price-asc": { sortKey: "PRICE", reverse: false },
  "price-desc": { sortKey: "PRICE", reverse: true },
  title: { sortKey: "TITLE", reverse: false },
};

export async function getCollectionProducts(
  handle: string,
  { first = 24, after, sort = "featured" }: { first?: number; after?: string; sort?: CollectionSort } = {},
): Promise<CollectionWithProducts | null> {
  return safe(
    async () => {
      const data = await shopifyFetch<{
        collection: (Collection & { products: Nodes<RawCard> & { pageInfo: CollectionWithProducts["pageInfo"] } }) | null;
      }>({
        query: getCollectionProductsQuery,
        variables: { handle, first, after, ...collectionSortKeys[sort] },
        tags: [TAGS.collections, TAGS.products],
      });
      if (!data.collection) return null;
      const { products, ...collection } = data.collection;
      return { ...collection, products: products.nodes.map(toCard), pageInfo: products.pageInfo };
    },
    null,
    `getCollectionProducts(${handle})`,
  );
}

export type ProductSort = "newest" | "price-asc" | "price-desc" | "title" | "relevance";

const productSortKeys: Record<ProductSort, { sortKey: string; reverse: boolean }> = {
  newest: { sortKey: "CREATED_AT", reverse: true },
  "price-asc": { sortKey: "PRICE", reverse: false },
  "price-desc": { sortKey: "PRICE", reverse: true },
  title: { sortKey: "TITLE", reverse: false },
  relevance: { sortKey: "RELEVANCE", reverse: false },
};

export async function getProducts({
  first = 24,
  after,
  query,
  sort = "newest",
  maxPrice,
}: { first?: number; after?: string; query?: string; sort?: ProductSort; maxPrice?: number } = {}) {
  if (maxPrice) query = [query, `variants.price:<=${maxPrice}`].filter(Boolean).join(" AND ");
  const fallback = { products: [] as ProductCard[], pageInfo: { hasNextPage: false, endCursor: null as string | null } };
  return safe(
    async () => {
      const data = await shopifyFetch<{
        products: Nodes<RawCard> & { pageInfo: { hasNextPage: boolean; endCursor: string | null } };
      }>({
        query: getProductsQuery,
        variables: {
          first,
          after,
          query,
          ...productSortKeys[sort === "relevance" && !query ? "newest" : sort],
        },
        tags: [TAGS.products],
      });
      return { products: data.products.nodes.map(toCard), pageInfo: data.products.pageInfo };
    },
    fallback,
    "getProducts",
  );
}

export async function getProduct(handle: string): Promise<Product | null> {
  return safe(
    async () => {
      const data = await shopifyFetch<{ product: RawProduct | null }>({
        query: getProductQuery,
        variables: { handle },
        tags: [TAGS.products],
      });
      return data.product ? toProduct(data.product) : null;
    },
    null,
    `getProduct(${handle})`,
  );
}

/**
 * Shopify keeps a redirect when a product's handle changes; look it up so old
 * links (ads, bookmarks, search results) still land on the product.
 */
export async function getRedirect(path: string): Promise<string | null> {
  return safe(
    async () => {
      const data = await shopifyFetch<{ urlRedirects: Nodes<{ path: string; target: string }> }>({
        query: `query UrlRedirect($query: String!) { urlRedirects(first: 1, query: $query) { nodes { path target } } }`,
        variables: { query: `path:${JSON.stringify(path)}` },
        tags: [TAGS.products],
      });
      const target = data.urlRedirects.nodes.find((r) => r.path === path)?.target;
      // Only follow redirects that stay on this site.
      return target && target.startsWith("/") && !target.startsWith("//") ? target : null;
    },
    null,
    `getRedirect(${path})`,
  );
}

export async function getProductRecommendations(productId: string): Promise<ProductCard[]> {
  return safe(
    async () => {
      const data = await shopifyFetch<{ productRecommendations: RawCard[] | null }>({
        query: getProductRecommendationsQuery,
        variables: { productId },
        tags: [TAGS.products],
      });
      return (data.productRecommendations ?? []).slice(0, 4).map(toCard);
    },
    [],
    "getProductRecommendations",
  );
}

export async function getShop(): Promise<ShopInfo | null> {
  return safe(
    async () => {
      const { shop } = await shopifyFetch<{
        shop: {
          name: string;
          description: string | null;
          privacyPolicy: Policy | null;
          refundPolicy: Policy | null;
          shippingPolicy: Policy | null;
          termsOfService: Policy | null;
          subscriptionPolicy: Policy | null;
        };
      }>({ query: getShopQuery, tags: [TAGS.shop] });
      const policies = [shop.shippingPolicy, shop.refundPolicy, shop.privacyPolicy, shop.termsOfService, shop.subscriptionPolicy].filter(
        (p): p is Policy => Boolean(p),
      );
      return { name: shop.name, description: shop.description, policies };
    },
    null,
    "getShop",
  );
}

/* ----------------------------------- cart ----------------------------------- */

type CartPayload = { cart: RawCart | null; userErrors: { field: string[] | null; message: string }[] };

function unwrapCart(payload: CartPayload): Cart {
  if (payload.userErrors.length) throw new ShopifyError(payload.userErrors.map((e) => e.message).join("; "));
  if (!payload.cart) throw new ShopifyError("Shopify did not return a cart.");
  return toCart(payload.cart);
}

export async function getCart(cartId: string): Promise<Cart | null> {
  if (!isShopifyConfigured) return null;
  try {
    const data = await shopifyFetch<{ cart: RawCart | null }>({
      query: getCartQuery,
      variables: { id: cartId },
      cache: "no-store",
    });
    return data.cart ? toCart(data.cart) : null;
  } catch (error) {
    console.error("[shopify] getCart failed:", error);
    return null;
  }
}

export async function createCart(lines: { merchandiseId: string; quantity: number }[] = []) {
  const data = await shopifyFetch<{ cartCreate: CartPayload }>({
    query: cartCreateMutation,
    variables: { lines },
    cache: "no-store",
  });
  return unwrapCart(data.cartCreate);
}

export async function addCartLines(cartId: string, lines: { merchandiseId: string; quantity: number }[]) {
  const data = await shopifyFetch<{ cartLinesAdd: CartPayload }>({
    query: cartLinesAddMutation,
    variables: { cartId, lines },
    cache: "no-store",
  });
  return unwrapCart(data.cartLinesAdd);
}

export async function updateCartLines(cartId: string, lines: { id: string; quantity: number }[]) {
  const data = await shopifyFetch<{ cartLinesUpdate: CartPayload }>({
    query: cartLinesUpdateMutation,
    variables: { cartId, lines },
    cache: "no-store",
  });
  return unwrapCart(data.cartLinesUpdate);
}

export async function removeCartLines(cartId: string, lineIds: string[]) {
  const data = await shopifyFetch<{ cartLinesRemove: CartPayload }>({
    query: cartLinesRemoveMutation,
    variables: { cartId, lineIds },
    cache: "no-store",
  });
  return unwrapCart(data.cartLinesRemove);
}

export { formatMoney, isOnSale } from "../format";

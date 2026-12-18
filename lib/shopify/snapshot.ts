import type { Collection } from "./types";

/**
 * The store's real collections (read from Shopify Admin on 2026-12-18), used
 * only until SHOPIFY_STOREFRONT_ACCESS_TOKEN is set so navigation still works
 * in previews. Once the token is configured, live Storefront data replaces it.
 */
const c = (handle: string, title: string): Collection => ({
  id: `snapshot:${handle}`,
  handle,
  title,
  description: "",
  image: null,
  seo: { title: null, description: null },
});

export const collectionSnapshot: Collection[] = [
  c("best-sellers", "Best Sellers"),
  c("blankets-throws", "Blankets & Throws"),
  c("candles-fragrance", "Candles & Fragrance"),
  c("cozy-lighting", "Cozy Lighting"),
  c("gifts", "Gifts"),
  c("home-decor", "Home Decor"),
  c("new-arrivals", "New Arrivals"),
  c("plushies", "Plushies"),
  c("seasonal-collections", "Seasonal Collections"),
];

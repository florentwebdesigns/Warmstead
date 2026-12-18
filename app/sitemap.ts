import type { MetadataRoute } from "next";
import { getCollections, getProducts } from "@/lib/shopify";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [collections, { products }] = await Promise.all([getCollections(), getProducts({ first: 250 })]);
  const staticPaths = ["", "/collections", "/collections/all", "/about", "/contact"];
  return [
    ...staticPaths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly" as const })),
    ...collections.map((c) => ({ url: `${site.url}/collections/${c.handle}`, changeFrequency: "weekly" as const })),
    ...products.map((p) => ({ url: `${site.url}/products/${p.handle}`, changeFrequency: "daily" as const })),
  ];
}

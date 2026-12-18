type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * next/image loader for Shopify's CDN. Shopify serves WebP/AVIF automatically
 * when the browser accepts it, so only the width needs to travel in the URL.
 * Local files (e.g. /og.jpg) pass through untouched.
 */
export default function shopifyImageLoader({ src, width }: LoaderArgs) {
  if (!src.startsWith("https://cdn.shopify.com")) return src;
  const url = new URL(src);
  url.searchParams.set("width", String(width));
  return url.toString();
}

/**
 * Cinematic backgrounds for the homepage and collection pages.
 * Films are served from /public/media as seamless ping-pong loops (no audio)
 * in two sizes; photos are served as-is. Anything not listed here falls back
 * to the collection's own photograph over the dark wood ground.
 */
import { collectionArt, fallbackArt, photos } from "./site";

export type Ambience =
  | { kind: "video"; src: string; srcSmall: string; poster: string; position?: string }
  | { kind: "image"; src: string; srcSmall: string; position?: string };

const film = (name: string, position?: string): Ambience => ({
  kind: "video",
  src: `/media/${name}-1280.mp4`,
  srcSmall: `/media/${name}-720.mp4`,
  poster: `/media/${name}-poster.jpg`,
  position,
});

/** A photo kept in Shopify Files, sized by Shopify's CDN instead of a local copy. */
const shopifyPhoto = (url: string, position?: string): Ambience => ({
  kind: "image",
  src: `${url}&width=1376`,
  srcSmall: `${url}&width=768`,
  position,
});

const photo = (name: string, position?: string): Ambience => ({
  kind: "image",
  src: `/media/${name}.jpg`,
  srcSmall: `/media/${name}-768.jpg`,
  position,
});

/** The candlelit film that runs behind the homepage below the hero. */
export const homeAmbience = film("ambient-candle", "50% 60%");

export const collectionAmbience: Record<string, Ambience> = {
  all: film("shop-all", "50% 55%"),
  "home-decor": film("home-decor", "50% 50%"),
  "candles-fragrance": film("ambient-candle", "50% 60%"),
  "cozy-lighting": photo("cozy-lighting", "40% 45%"),
  "blankets-throws": photo("blankets-throws", "55% 50%"),
  gifts: photo("gifts", "50% 55%"),
  "valentines-day-gifts": photo("valentines", "55% 50%"),
  "cozy-wear": shopifyPhoto(photos.restingWindow.src, "28% 50%"),
  "holiday-sale": shopifyPhoto(photos.holidayCandles.src, "50% 55%"),
};

/**
 * The still image a collection page opens on: the photo backdrop, the film's
 * poster frame, or (for collections without either) its collection photo.
 */
export function collectionCover(handle: string): { src: string; position?: string } {
  const a = collectionAmbience[handle];
  if (a?.kind === "video") return { src: a.poster, position: a.position };
  if (a?.kind === "image") return { src: a.srcSmall, position: a.position };
  const art = collectionArt[handle] ?? fallbackArt;
  return { src: art.photo.src, position: art.photo.position };
}

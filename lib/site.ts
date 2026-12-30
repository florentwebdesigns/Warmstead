/**
 * Brand-level content and art direction. Everything here is either Warmstead's
 * own copy or a photograph stored in the store's Shopify Files, so the site has
 * one source for imagery. Product and collection data always come from Shopify.
 */

const cdn = "https://cdn.shopify.com/s/files/1/0807/9563/1806/files";

export type Photo = { src: string; alt: string; width: number; height: number; position?: string };

export const photos = {
  valentineRose: {
    src: "/media/valentines.jpg",
    alt: "A single red rose and scattered petals on a walnut table by candlelight",
    width: 1600,
    height: 900,
    position: "55% 50%",
  },
  hero: {
    src: `${cdn}/photo-1779144639725-4963f5071a61.jpg?v=1797583005`,
    alt: "A caramel leather sofa, cream linen armchairs and a walnut coffee table in warm window light",
    width: 3600,
    height: 2401,
  },
  sunlitLeather: {
    src: `${cdn}/photo-1779144639439-00e6d853fd6f.jpg?v=1797583005`,
    alt: "Afternoon sunlight falling across a caramel leather sofa",
    width: 3200,
    height: 2134,
  },
  caramelSofa: {
    src: `${cdn}/photo-1549187774-b4e9b0445b41.jpg?v=1797583005`,
    alt: "A caramel leather sofa against a sunlit wall with soft leaf shadows",
    width: 3200,
    height: 2400,
  },
  leatherAndWood: {
    src: `${cdn}/photo-1795072984629-f377a5aab3f7.jpg?v=1797583005`,
    alt: "A worn leather lounge chair beside a small wooden table in golden light",
    width: 3200,
    height: 2133,
  },
  lampGlow: {
    src: `${cdn}/photo-1772208392358-19e96bee3a73.jpg?v=1797583005`,
    alt: "A textured sofa under the warm glow of a floor lamp",
    width: 3200,
    height: 2133,
  },
  readingChair: {
    src: `${cdn}/ws-reading-chair-fringed-throw.jpg?v=1797536882`,
    alt: "Someone reading in an armchair with a fringed wool throw beside a wooden side table",
    width: 2000,
    height: 1333,
  },
  candleGlow: {
    src: `${cdn}/ws-candle-glow.jpg?v=1797536882`,
    alt: "A lit candle in a glass jar on a wooden surface",
    width: 1467,
    height: 2200,
  },
  teddyWindow: {
    src: `${cdn}/ws-teddy-bear-window.jpg?v=1797536881`,
    alt: "A brown teddy bear sitting on a sunny window ledge",
    width: 1600,
    height: 2400,
  },
  bedsideLamp: {
    src: `${cdn}/ws-bedside-lamp-teak.jpg?v=1797536882`,
    alt: "A copper bedside lamp beside a teak headboard and white bedding",
    width: 2000,
    height: 1333,
    position: "25% 50%",
  },
  branchJug: {
    src: `${cdn}/ws-branch-in-jug.jpg?v=1797536883`,
    alt: "A budding branch in a glass jug on a round wooden side table",
    width: 1600,
    height: 2400,
  },
  tyingTwine: {
    src: `${cdn}/ws-tying-twine-gift.jpg?v=1797536883`,
    alt: "Hands tying twine around a wrapped holiday gift",
    width: 1600,
    height: 1067,
  },
  mugByTree: {
    src: `${cdn}/ws-mug-by-the-tree.jpg?v=1797536882`,
    alt: "Hands holding a warm drink over a knit blanket by a lit Christmas tree",
    width: 2000,
    height: 1333,
  },
  restingWindow: {
    src: `${cdn}/ws-resting-by-the-window.jpg?v=1797536883`,
    alt: "Someone in a cream knit resting by a sunlit window with a book",
    width: 2000,
    height: 1333,
  },
  knitting: {
    src: `${cdn}/ws-knitting-white-wool.jpg?v=1797536883`,
    alt: "Hands knitting with soft white wool",
    width: 1600,
    height: 1067,
  },
  slowMorning: {
    src: `${cdn}/ws-slow-morning-tray.jpg?v=1797536882`,
    alt: "A French press and cup on a woven tray on soft, unmade bedding",
    width: 1600,
    height: 1067,
  },
  giftBedside: {
    src: `${cdn}/ws-gift-bedside.jpg?v=1797536883`,
    alt: "A kraft-wrapped gift with white flowers on a bedside table",
    width: 2400,
    height: 1600,
  },
  holidayCandles: {
    src: `${cdn}/ws-holiday-candles.jpg?v=1797536883`,
    alt: "Three white pillar candles tied with red ribbon on dark wood",
    width: 1600,
    height: 1067,
  },
  hotCocoa: {
    src: `${cdn}/ws-hot-cocoa-hands.jpg?v=1797536883`,
    alt: "Hands warming around a mug of hot cocoa with marshmallows",
    width: 1600,
    height: 1067,
  },
  packagePineCones: {
    src: `${cdn}/ws-package-pine-cones.jpg?v=1797536882`,
    alt: "A package wrapped in kraft paper and twine beside pine cones",
    width: 1600,
    height: 1067,
  },
  bookOnLinen: {
    src: `${cdn}/ws-book-on-linen.jpg?v=1797536883`,
    alt: "An open book, glasses and small flowers on white bedding",
    width: 1600,
    height: 1067,
  },
  bedroomTeak: {
    src: `${cdn}/ws-bedroom-teak.jpg?v=1797536882`,
    alt: "A bright bedroom with a teak headboard, white bedding and a small lamp",
    width: 2000,
    height: 1333,
  },
} satisfies Record<string, Photo>;

/**
 * Lifestyle photography for each Shopify collection, used whenever the
 * collection has no image of its own in Shopify. Keyed by collection handle.
 */
export const collectionArt: Record<string, { photo: Photo; line: string }> = {
  "blankets-throws": { photo: photos.readingChair, line: "Wool, knit and fringe for the sofa, the bed and the long evenings." },
  "candles-fragrance": { photo: photos.candleGlow, line: "Slow-burning light and scent that makes a room feel lived in." },
  "cozy-lighting": { photo: photos.bedsideLamp, line: "Lamps and soft glow for the hours after the sun goes down." },
  "home-decor": { photo: photos.branchJug, line: "Quiet objects that make a shelf, a table or a corner feel finished." },
  gifts: { photo: photos.tyingTwine, line: "Thoughtful things, ready to wrap and give." },
  "valentines-day-gifts": { photo: photos.valentineRose, line: "Roses that never wilt, soft keepsakes and candlelit evenings for the one you love." },
  "cozy-wear": { photo: photos.restingWindow, line: "Soft layers and warm footwear for slow mornings and cold evenings." },
  plushies: { photo: photos.teddyWindow, line: "Soft company for little ones, and for the rest of us." },
  "seasonal-collections": { photo: photos.mugByTree, line: "What we reach for as the seasons turn." },
  "holiday-sale": { photo: photos.holidayCandles, line: "20% off a hand-picked edit. Prices are already marked down, through December 31." },
  "new-arrivals": { photo: photos.packagePineCones, line: "The newest little things to come home." },
  "best-sellers": { photo: photos.slowMorning, line: "A few favorites, picked by Warmstead." },
  all: { photo: photos.lampGlow, line: "Everything we carry, in one place." },
};

export const fallbackArt = { photo: photos.lampGlow, line: "" };

/** Collections highlighted on the home page, in order. Missing handles are skipped. */
/**
 * Order of the collection strip under the header. Collections not listed here
 * follow in title order; empty collections are hidden until they have products.
 * Best sellers stays off until real sales fill it.
 */
export const stripCollectionHandles = [
  "new-arrivals",
  "valentines-day-gifts",
  "cozy-wear",
  "blankets-throws",
  "cozy-lighting",
  "home-decor",
  "gifts",
  "seasonal-collections",
  "candles-fragrance",
  "plushies",
];
export const stripHiddenHandles = ["best-sellers", "holiday-sale"];

/** Collections kept in Shopify but hidden everywhere on the site (menus, /collections). Remove a handle to bring it back. */
export const retiredCollectionHandles = ["holiday-sale"];

/** Collections to show shoppers, in strip order: no empty ones, no Best sellers until it's earned. */
export function shopperCollections<T extends { handle: string; hasProducts?: boolean }>(collections: T[]): T[] {
  const rank = (h: string) => {
    const i = stripCollectionHandles.indexOf(h);
    return i === -1 ? stripCollectionHandles.length : i;
  };
  return collections
    .filter((c) => c.hasProducts !== false && !stripHiddenHandles.includes(c.handle))
    .sort((a, b) => rank(a.handle) - rank(b.handle));
}

export const featuredCollectionHandles = [
  "valentines-day-gifts",
  "blankets-throws",
  "cozy-wear",
  "cozy-lighting",
  "home-decor",
  "gifts",
  "new-arrivals",
  "candles-fragrance",
];

export const site = {
  name: "Warmstead",
  tagline: "Little Things. Cozier Living.",
  description:
    "Warmstead is a home and lifestyle shop for thoughtful home essentials, cozy comforts and gifts that make everyday living feel warmer.",
  // Falls back to the Vercel production domain, then localhost for development.
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  announcement: "Free US shipping on orders over $50",
  // Offer shown in the moving announcement ticker, or null for none. Make sure a matching discount is live in Shopify.
  promo: null as { label: string; href: string } | null,
  /**
   * Homepage sale card with a countdown. It shows only while endsAt is in the
   * future. The 20% holiday sale was ended early on 2026-12-30 at florent's
   * request (prices restored and the "holiday-sale" tag removed in Shopify).
   * For the next sale: mark prices down in Shopify, then set these values.
   */
  sale: {
    percent: 20,
    endsAt: "2026-12-30T01:30:00Z",
    endsLabel: "Ended",
    href: "/collections/holiday-sale",
  },
  /** Orders at or over this subtotal ship free in the US (automatic discount "Free US shipping over $50" in Shopify). */
  freeShippingOver: 50,
  /** Price points for "Shop by budget" on the homepage (US dollars, current selling prices). */
  budgets: [40, 60],
  // Customer support address shown on the contact page. NEXT_PUBLIC_SUPPORT_EMAIL overrides it.
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "officialwarmstead@gmail.com",
  /** Shopify customer accounts URL, e.g. https://shopify.com/12345/account */
  accountUrl: process.env.NEXT_PUBLIC_SHOPIFY_ACCOUNT_URL || "https://shopify.com/80795631806/account",
  socials: [
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "" },
    { label: "TikTok", href: process.env.NEXT_PUBLIC_TIKTOK_URL || "" },
    { label: "Pinterest", href: process.env.NEXT_PUBLIC_PINTEREST_URL || "" },
    { label: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "" },
  ].filter((s) => s.href),
};

export const mainNav = [
  { label: "Shop all", href: "/collections/all" },
  { label: "Collections", href: "/collections" },
  { label: "New arrivals", href: "/collections/new-arrivals" },
  { label: "Gifts", href: "/collections/gifts" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** True while the holiday discount in site.sale is running. */
export function saleActive(now = Date.now()) {
  return now < new Date(site.sale.endsAt).getTime();
}

import type { Money, ProductCard } from "./shopify/types";


export function isOnSale(card: ProductCard) {
  const compare = Number(card.compareAtPriceRange.minVariantPrice.amount);
  return compare > Number(card.priceRange.minVariantPrice.amount);
}

/** Whole-number percent saved between a compare-at price and the selling price. */
export function percentOff(price: Money | string, compareAt: Money | string) {
  const p = Number(typeof price === "string" ? price : price.amount);
  const c = Number(typeof compareAt === "string" ? compareAt : compareAt.amount);
  return c > p ? Math.round((1 - p / c) * 100) : 0;
}

export function formatMoney({ amount, currencyCode }: Money) {
  const value = Number(amount);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}

import type { Money, ProductCard } from "./shopify/types";


export function isOnSale(card: ProductCard) {
  const compare = Number(card.compareAtPriceRange.minVariantPrice.amount);
  return compare > Number(card.priceRange.minVariantPrice.amount);
}

export function formatMoney({ amount, currencyCode }: Money) {
  const value = Number(amount);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}

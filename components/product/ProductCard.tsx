"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { formatMoney, isOnSale, percentOff, splitTitle } from "@/lib/format";
import { Stars } from "./Stars";
import type { ProductCard as Card } from "@/lib/shopify/types";

export function ProductCard({ product, sizes = "(min-width: 1024px) 25vw, 50vw", priority = false }: { product: Card; sizes?: string; priority?: boolean }) {
  const { add, busyId } = useCart();
  const [added, setAdded] = useState(false);
  const sale = isOnSale(product);
  const off = sale ? percentOff(product.priceRange.minVariantPrice, product.compareAtPriceRange.minVariantPrice) : 0;
  const { minVariantPrice, maxVariantPrice } = product.priceRange;
  const from = minVariantPrice.amount !== maxVariantPrice.amount;
  const busy = product.singleVariantId !== null && busyId === product.singleVariantId;
  const { name } = splitTitle(product.title);

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-oat">
        <Link href={`/products/${product.handle}`} className="absolute inset-0 block" aria-label={name}>
          {product.featuredImage ? (
            <>
              <Image
                src={product.featuredImage.url}
                alt={product.featuredImage.altText ?? name}
                fill
                sizes={sizes}
                priority={priority}
                className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-hearth)] group-hover:scale-[1.035]"
              />
              {product.secondaryImage && (
                <Image
                  src={product.secondaryImage.url}
                  alt=""
                  fill
                  sizes={sizes}
                  className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <span className="absolute inset-0 grid place-items-center text-sm text-[#68452f]">Photo coming soon</span>
          )}
        </Link>
        <span className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {!product.availableForSale && <span className="bg-ivory/90 px-2.5 py-1 text-[#302016] text-[0.6875rem] tracking-[0.12em] uppercase">Sold out</span>}
          {product.availableForSale && sale && (
            <span className="rounded-full bg-[#b3261e] px-3 py-1 text-[0.75rem] font-semibold tracking-[0.04em] text-white shadow-sm">
              {off ? `${off}% off` : "Sale"}
            </span>
          )}
        </span>
        {product.singleVariantId && (
          <button
            type="button"
            onClick={async () => {
              const ok = await add(product.singleVariantId!);
              if (ok) {
                setAdded(true);
                window.setTimeout(() => setAdded(false), 1800);
              }
            }}
            disabled={busy}
            className="absolute inset-x-3 bottom-3 hidden translate-y-2 bg-ivory/95 py-3 text-[0.75rem] text-[#302016] font-medium tracking-[0.14em] uppercase opacity-0 backdrop-blur transition-all duration-500 ease-[var(--ease-hearth)] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[#302016] hover:text-[#f8f4ed] md:block"
            aria-label={`Add ${name} to bag`}
          >
            {busy ? "Adding…" : added ? "Added to bag" : "Quick add"}
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <h3 className="title min-w-0 text-[1.2rem] leading-snug line-clamp-3">
          <Link href={`/products/${product.handle}`} title={product.title}>
            {name}
          </Link>
        </h3>
        <p className="shrink-0 pt-0.5 text-[0.95rem] tabular-nums">
          {from && <span className="text-walnut">From </span>}
          <span className={sale ? "font-semibold text-sale" : ""}>{formatMoney(minVariantPrice)}</span>
          {sale && (
            <s className="ml-2 text-walnut/70">
              <span className="sr-only">was </span>
              {formatMoney(product.compareAtPriceRange.minVariantPrice)}
            </s>
          )}
        </p>
      </div>
      <Stars rating={product.rating} className="mt-1.5" />
      {product.singleVariantId && (
        <button
          type="button"
          onClick={() => add(product.singleVariantId!)}
          disabled={busy}
          className="link-quiet mt-2 self-start text-[0.75rem] font-medium tracking-[0.14em] uppercase md:hidden"
        >
          {busy ? "Adding…" : "Add to bag"}
        </button>
      )}
    </article>
  );
}

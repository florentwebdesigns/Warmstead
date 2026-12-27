"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { MinusIcon, PlusIcon } from "@/components/Icons";
import { useVariantPhoto } from "@/components/product/VariantPhoto";
import { formatMoney, percentOff } from "@/lib/format";
import type { Product } from "@/lib/shopify/types";

export function ProductForm({ product, initialVariantId }: { product: Product; initialVariantId?: string }) {
  const { add, busyId, error } = useCart();
  const { showPhoto } = useVariantPhoto();
  const realOptions = product.options.filter((o) => !(o.optionValues.length === 1 && o.optionValues[0].name === "Default Title"));

  const initial =
    product.variants.find((v) => v.id === initialVariantId) ??
    product.variants.find((v) => v.availableForSale) ??
    product.variants[0];
  const [selected, setSelected] = useState<Record<string, string>>(
    Object.fromEntries((initial?.selectedOptions ?? []).map((o) => [o.name, o.value])),
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = useMemo(
    () => product.variants.find((v) => v.selectedOptions.every((o) => selected[o.name] === o.value)) ?? null,
    [product.variants, selected],
  );

  // Is a value available given the other current selections?
  const isAvailable = (name: string, value: string) =>
    product.variants.some(
      (v) => v.availableForSale && v.selectedOptions.every((o) => (o.name === name ? o.value === value : selected[o.name] === o.value)),
    );

  const choose = (name: string, value: string) => {
    const next = { ...selected, [name]: value };
    setSelected(next);
    // Show the photo of what was picked, even if that exact color and size is not sold.
    const match =
      product.variants.find((v) => v.selectedOptions.every((o) => next[o.name] === o.value)) ??
      product.variants.find((v) => v.selectedOptions.some((o) => o.name === name && o.value === value));
    // A size with the same photo as before should leave the gallery where the shopper put it.
    const sharedPhoto = name !== "Color" && match?.image?.url === variant?.image?.url;
    if (match?.image && !sharedPhoto) showPhoto(match.image.url);
  };

  const price = variant?.price ?? product.priceRange.minVariantPrice;
  const compare = variant?.compareAtPrice;
  const onSale = compare && Number(compare.amount) > Number(price.amount);
  const max = variant?.quantityAvailable ?? 99;
  const lowStock = variant?.quantityAvailable != null && variant.quantityAvailable > 0 && variant.quantityAvailable <= 5;
  const busy = variant !== null && busyId === variant.id;

  return (
    <div>
      <p className="flex items-baseline gap-3 text-2xl tabular-nums">
        <span className={onSale ? "font-semibold text-sale" : ""}>{formatMoney(price)}</span>
        {onSale && (
          <>
            <s className="text-lg text-walnut/70">
              <span className="sr-only">was </span>
              {formatMoney(compare!)}
            </s>
            <span className="self-center rounded-full bg-[#b3261e] px-3 py-1 text-[0.75rem] font-semibold tracking-[0.04em] text-white">
              Save {percentOff(price, compare!)}%
            </span>
          </>
        )}
      </p>

      {realOptions.map((option) => (
        <fieldset key={option.id} className="mt-8">
          <legend className="mb-3 text-sm">
            {optionLabel(option.name, option.optionValues.map((v) => v.name))}: <span className="text-walnut">{selected[option.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {sortOptionValues(option.name, option.optionValues.map((v) => v.name)).map((value) => {
              const on = selected[option.name] === value;
              const ok = isAvailable(option.name, value);
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(option.name, value)}
                  className={`min-h-11 min-w-11 border px-4 text-sm transition-colors ${
                    on ? "border-espresso bg-espresso text-ivory" : "border-espresso/25 hover:border-espresso"
                  } ${ok ? "" : "text-espresso/40 line-through decoration-1"}`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="mt-9 flex gap-3">
        <div className="inline-flex items-center border border-espresso/25">
          <button type="button" className="grid size-12 place-items-center disabled:opacity-40" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">
            <MinusIcon />
          </button>
          <span className="w-8 text-center tabular-nums" aria-live="polite" aria-label="Quantity">
            {qty}
          </span>
          <button type="button" className="grid size-12 place-items-center disabled:opacity-40" onClick={() => setQty((q) => Math.min(max, q + 1))} disabled={qty >= max} aria-label="Increase quantity">
            <PlusIcon />
          </button>
        </div>
        <button
          type="button"
          className="btn btn-solid flex-1"
          disabled={!variant || !variant.availableForSale || busy}
          onClick={async () => {
            if (!variant) return;
            const ok = await add(variant.id, qty);
            if (ok) {
              setAdded(true);
              window.setTimeout(() => setAdded(false), 2000);
            }
          }}
        >
          {!variant ? "Unavailable" : !variant.availableForSale ? "Sold out" : busy ? "Adding…" : added ? "Added to bag" : "Add to bag"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-[1.5em] text-sm">
        {error ? <span className="text-caramel-deep">{error}</span> : lowStock ? <span className="text-walnut">Only {variant!.quantityAvailable} left</span> : null}
      </p>
    </div>
  );
}

/** Google needs the option named plain "Size", so say here when the values are EU shoe sizes such as 38-39. */
function optionLabel(name: string, values: string[]) {
  return name === "Size" && values.every((v) => /^(3[5-9]|4[0-9])-(3[5-9]|4[0-9])$/.test(v)) ? "Size (EU)" : name;
}

const APPAREL_ORDER = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "2XL", "XXXL", "3XL", "4XL", "5XL", "6XL"];

/** Size options come from suppliers in any order; show them smallest to largest. */
function sortOptionValues(name: string, values: string[]) {
  if (!/size/i.test(name)) return values;
  const rank = (v: string) => {
    const apparel = APPAREL_ORDER.indexOf(v.trim().toUpperCase());
    if (apparel !== -1) return apparel;
    const n = parseFloat(v);
    return Number.isNaN(n) ? null : 100 + n;
  };
  if (values.some((v) => rank(v) === null)) return values;
  return [...values].sort((a, b) => (rank(a) as number) - (rank(b) as number));
}

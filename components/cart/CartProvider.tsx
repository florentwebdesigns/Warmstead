"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useTransition } from "react";
import { addToCart, readCart, removeLine, setLineQuantity, type CartResult } from "@/lib/actions/cart";
import { track } from "@/lib/analytics";
import type { Cart } from "@/lib/shopify/types";

type CartContextValue = {
  cart: Cart | null;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  pending: boolean;
  /** Line id (or variant id while adding) currently being changed. */
  busyId: string | null;
  error: string | null;
  add: (variantId: string, quantity?: number) => Promise<boolean>;
  setQuantity: (lineId: string, quantity: number) => Promise<void>;
  remove: (lineId: string) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);

  // The cart lives in an httpOnly cookie; load it after hydration so every
  // page can stay statically rendered.
  useEffect(() => {
    let live = true;
    readCart().then((c) => live && setCart(c)).catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  const [isOpen, setOpen] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const run = useCallback(async (id: string, action: () => Promise<CartResult>) => {
    setBusyId(id);
    setError(null);
    return new Promise<CartResult>((resolve) => {
      startTransition(async () => {
        const result = await action();
        if (result.ok) setCart(result.cart);
        else setError(result.error);
        setBusyId(null);
        resolve(result);
      });
    });
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      pending,
      busyId,
      error,
      add: async (variantId, quantity = 1) => {
        const result = await run(variantId, () => addToCart(variantId, quantity));
        setOpen(true);
        if (result.ok) {
          const line = result.cart.lines.find((l) => l.merchandise.id === variantId);
          if (line) {
            const price = Number(line.cost.amountPerQuantity.amount);
            track("add_to_cart", {
              currency: line.cost.amountPerQuantity.currencyCode,
              value: price * quantity,
              items: [{ item_id: variantId, item_name: line.merchandise.product.title, price, quantity }],
            });
          }
        }
        return result.ok;
      },
      setQuantity: async (lineId, quantity) => {
        await run(lineId, () => setLineQuantity(lineId, quantity));
      },
      remove: async (lineId) => {
        await run(lineId, () => removeLine(lineId));
      },
    }),
    [cart, isOpen, pending, busyId, error, run],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

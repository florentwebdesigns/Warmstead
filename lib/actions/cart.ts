"use server";

import { cookies } from "next/headers";
import {
  addCartLines,
  createCart,
  getCart,
  isShopifyConfigured,
  removeCartLines,
  updateCartLines,
  type Cart,
} from "@/lib/shopify";

const CART_COOKIE = "ws_cart";

export type CartResult = { ok: true; cart: Cart } | { ok: false; error: string };

async function setCartCookie(id: string) {
  (await cookies()).set(CART_COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function readCart(): Promise<Cart | null> {
  const id = (await cookies()).get(CART_COOKIE)?.value;
  if (!id) return null;
  return getCart(id);
}

function failure(error: unknown): CartResult {
  console.error("[cart]", error);
  return { ok: false, error: "We couldn't update your bag. Please try again in a moment." };
}

export async function addToCart(merchandiseId: string, quantity = 1): Promise<CartResult> {
  if (!isShopifyConfigured) return { ok: false, error: "The shop isn't connected yet." };
  if (!merchandiseId.startsWith("gid://shopify/ProductVariant/")) return { ok: false, error: "That item isn't available." };
  const qty = Math.min(Math.max(Math.trunc(quantity) || 1, 1), 99);
  try {
    const existing = await readCart();
    const cart = existing
      ? await addCartLines(existing.id, [{ merchandiseId, quantity: qty }])
      : await createCart([{ merchandiseId, quantity: qty }]);
    if (!existing) await setCartCookie(cart.id);
    return { ok: true, cart };
  } catch (error) {
    return failure(error);
  }
}

export async function setLineQuantity(lineId: string, quantity: number): Promise<CartResult> {
  try {
    const existing = await readCart();
    if (!existing) return { ok: false, error: "Your bag has expired. Please add the item again." };
    const qty = Math.min(Math.max(Math.trunc(quantity), 0), 99);
    const cart = qty === 0 ? await removeCartLines(existing.id, [lineId]) : await updateCartLines(existing.id, [{ id: lineId, quantity: qty }]);
    return { ok: true, cart };
  } catch (error) {
    return failure(error);
  }
}

export async function removeLine(lineId: string): Promise<CartResult> {
  return setLineQuantity(lineId, 0);
}

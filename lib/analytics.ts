/**
 * Google tag (gtag.js) helpers. The tag only loads when
 * NEXT_PUBLIC_GOOGLE_TAG_IDS is set (comma-separated, e.g. "G-XXXX,AW-1234"),
 * so nothing is sent from local builds or before the IDs are configured.
 * Purchases are recorded on Shopify's checkout by the Google & YouTube app.
 */
export const googleTagIds = (process.env.NEXT_PUBLIC_GOOGLE_TAG_IDS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter((s) => /^(G|AW|GT)-[A-Z0-9]+$/i.test(s));

type GtagItem = { item_id: string; item_name: string; price?: number; quantity?: number };

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: "add_to_cart" | "begin_checkout" | "view_item", params: { currency: string; value: number; items: GtagItem[] }) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}

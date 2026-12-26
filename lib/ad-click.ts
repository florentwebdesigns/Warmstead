/**
 * Checkout runs on shop.warmstead.org, so the ad click a visitor arrived with
 * has to be carried from this site into the checkout link. Without it, Google
 * Ads and Shopify can't tell which ad or post led to an order.
 */
const STORAGE_KEY = "warmstead-ad-click";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const PARAMS = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

type Saved = { at: number; params: Record<string, string> };

function optedOut() {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

/** Remember the latest ad or campaign click. A visit without one keeps the last. */
export function saveAdClick(search: string) {
  try {
    if (optedOut()) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    const query = new URLSearchParams(search);
    const params: Record<string, string> = {};
    for (const name of PARAMS) {
      const value = query.get(name);
      if (value) params[name] = value.slice(0, 500);
    }
    if (Object.keys(params).length === 0) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ at: Date.now(), params } satisfies Saved));
  } catch {
    // Storage can be blocked. Shopping must work the same without it.
  }
}

/** The checkout link with the remembered click added, or unchanged if there is none. */
export function withAdClick(checkoutUrl: string) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw || optedOut()) return checkoutUrl;
    const saved = JSON.parse(raw) as Saved;
    if (!(Date.now() - saved.at < MAX_AGE_MS)) {
      localStorage.removeItem(STORAGE_KEY);
      return checkoutUrl;
    }
    const url = new URL(checkoutUrl);
    for (const name of PARAMS) {
      const value = saved.params[name];
      if (value) url.searchParams.set(name, value);
    }
    return url.toString();
  } catch {
    return checkoutUrl;
  }
}

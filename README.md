# Warmstead

**Little Things. Cozier Living.**

The custom storefront for Warmstead, a home, comfort and gifting brand. It is a
headless Next.js site: Shopify stays the commerce backend (products, prices,
inventory, cart, checkout, orders) and this app is the experience on top.

- Next.js 16 (App Router, React 19, TypeScript), Tailwind CSS 4, Motion
- Shopify Storefront API for catalog and cart, Shopify Checkout for payment
- Designed for Vercel

## How it works

| Area | Source |
| --- | --- |
| Collections, products, variants, prices, availability | Storefront API (cached 5 min, or instantly via webhook) |
| Cart | Storefront Cart API; cart id kept in an httpOnly cookie |
| Checkout and orders | Shopify's hosted checkout (`cart.checkoutUrl`) |
| Policies (shipping, refunds, privacy, terms) | Storefront API `shop` policies, edited in Shopify admin |
| Newsletter | Admin API `customerCreate` with email marketing consent (optional token) |
| Accounts | Shopify customer accounts (link set by env var) |
| Editorial photography | Shopify Files (`lib/site.ts`), hero video in `public/media` |

Nothing in the catalog is hard-coded. While the Storefront token is missing the
site still renders: navigation uses a snapshot of the store's real collection
names and product areas show an honest "coming soon" state.

"Most loved" on the home page only appears when the **Best Sellers** collection
in Shopify has products in it, so nothing is called a bestseller unless you put
it there from your sales data. "Just arrived" uses the **New Arrivals**
collection, falling back to the newest products.

## Setup

1. **Storefront token.** In Shopify admin install the
   [Headless](https://apps.shopify.com/headless) channel, create a storefront,
   and copy its **public access token**. Give it product, collection, cart and
   checkout permissions (and inventory, if you want low-stock messages).
2. Make sure products are published to the **Headless** sales channel, or they
   will not appear here.
3. Copy `.env.example` to `.env.local` and fill it in (see the table below).
4. `npm install` then `npm run dev`, and open http://localhost:3000.

### Environment variables

| Variable | Required | Secret | Purpose |
| --- | --- | --- | --- |
| `SHOPIFY_STORE_DOMAIN` | yes | no | `ddc13t-5t.myshopify.com` |
| `SHOPIFY_STOREFRONT_ACCESS_TOKEN` | yes | keep private | Storefront API token (used server-side only) |
| `NEXT_PUBLIC_SITE_URL` | recommended | no | Canonical site URL for SEO, sitemap and Open Graph. On Vercel it falls back to the production `.vercel.app` domain until you add your own |
| `SHOPIFY_STOREFRONT_API_VERSION` | no | no | Defaults to `2026-10` |
| `SHOPIFY_STOREFRONT_INVENTORY` | no | no | `true` if the token has the inventory scope |
| `SHOPIFY_ADMIN_ACCESS_TOKEN` | no | **yes** | Custom app token with `write_customers`, for newsletter sign-ups |
| `SHOPIFY_ADMIN_API_VERSION` | no | no | Defaults to `2026-10` |
| `SHOPIFY_WEBHOOK_SECRET` | no | **yes** | Verifies Shopify webhooks sent to `/api/revalidate` |
| `NEXT_PUBLIC_SHOPIFY_ACCOUNT_URL` | no | no | Shopify customer accounts URL |
| `NEXT_PUBLIC_GOOGLE_TAG_IDS` | no | no | Google tag IDs, comma-separated (e.g. `G-XXXX,AW-1234`). The tag loads only when set; purchases are tracked on checkout by the Google & YouTube app |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | no | no | Shown on the contact page. Overrides the default address in `lib/site.ts` |
| `NEXT_PUBLIC_INSTAGRAM_URL`, `_TIKTOK_URL`, `_PINTEREST_URL`, `_FACEBOOK_URL` | no | no | Footer social links (hidden when empty) |

Never prefix a secret with `NEXT_PUBLIC_`; those values are sent to the browser.

### Instant catalog updates (optional)

In Shopify admin → Settings → Notifications → Webhooks, add webhooks for
`products/create`, `products/update`, `products/delete`, `collections/create`,
`collections/update` and `collections/delete`, pointing to
`https://<your-site>/api/revalidate`, and set `SHOPIFY_WEBHOOK_SECRET` to the
signing secret Shopify shows there.

## Deploying to Vercel

1. Import this repository in Vercel (framework preset: Next.js).
2. Add the environment variables above for Production and Preview.
3. Every pull request gets its own preview URL; merging to `main` deploys production.
4. Point your domain at Vercel when you are ready to launch.

## Project map

```
app/                 routes (home, collections, products, search, about, contact, policies, account)
components/home/     home page sections
components/product/  product card, gallery and purchase form
components/cart/     cart state and drawer
components/layout/   announcement bar, header, footer
lib/shopify/         Storefront API client, queries, types
lib/actions/         server actions (cart, newsletter)
lib/site.ts          brand copy, editorial photography, navigation
public/media/        hero video and poster
DESIGN.md            the design system and the reasoning behind it
```

## Photography credits

Editorial photos are stored in Shopify Files. Interior photographs by Jason
Leung, Martin Péchy, @lowmurmer and Josh Sorenson on Unsplash (Unsplash
License). The hero film was supplied by Warmstead.

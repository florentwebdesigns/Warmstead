import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { TAGS } from "@/lib/shopify";

/**
 * Shopify webhook endpoint (products/*, collections/*). Verifies the HMAC with
 * SHOPIFY_WEBHOOK_SECRET, then refreshes the cached catalog immediately.
 */
export async function POST(req: Request) {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!secret) return new Response("Webhook secret not configured", { status: 501 });

  const body = await req.text();
  const signature = req.headers.get("x-shopify-hmac-sha256") ?? "";
  const digest = createHmac("sha256", secret).update(body, "utf8").digest("base64");
  const a = Buffer.from(digest);
  const b = Buffer.from(signature);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return new Response("Invalid signature", { status: 401 });

  const topic = req.headers.get("x-shopify-topic") ?? "";
  if (topic.startsWith("collections")) revalidateTag(TAGS.collections, "max");
  if (topic.startsWith("products") || topic.startsWith("inventory")) {
    revalidateTag(TAGS.products, "max");
    revalidateTag(TAGS.collections, "max");
  }
  return Response.json({ revalidated: true, topic });
}

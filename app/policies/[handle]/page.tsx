import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getShop } from "@/lib/shopify";

export const revalidate = 3600;

const known: Record<string, string> = {
  "shipping-policy": "Shipping policy",
  "refund-policy": "Returns and refunds",
  "privacy-policy": "Privacy policy",
  "terms-of-service": "Terms of service",
  "subscription-policy": "Subscription policy",
};

type Props = { params: Promise<{ handle: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  return { title: known[handle] ?? "Policy", alternates: { canonical: `/policies/${handle}` } };
}

export default async function PolicyPage({ params }: Props) {
  const { handle } = await params;
  if (!known[handle]) notFound();
  const shop = await getShop();
  const policy = shop?.policies.find((p) => p.handle === handle);

  return (
    <article className="wrap max-w-3xl pt-[calc(var(--header-h)+4rem)] pb-28">
      <h1 className="display text-[clamp(2.6rem,1.8rem+3vw,4.5rem)]">{policy?.title ?? known[handle]}</h1>
      {policy ? (
        <div className="prose-warm mt-10" dangerouslySetInnerHTML={{ __html: policy.body }} />
      ) : (
        <p className="lede mt-8 text-walnut">
          This policy is being finalized and will be published here shortly. If you have a question in the meantime, please{" "}
          <Link href="/contact" className="underline underline-offset-4">
            contact us
          </Link>
          .
        </p>
      )}
    </article>
  );
}

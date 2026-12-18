import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

/** Customer accounts are handled by Shopify; this route hands off to them. */
export default function AccountPage() {
  if (site.accountUrl) redirect(site.accountUrl);
  return (
    <div className="wrap max-w-2xl pt-[calc(var(--header-h)+5rem)] pb-28">
      <h1 className="display text-[clamp(2.6rem,1.8rem+3vw,4.5rem)]">Your account</h1>
      <p className="lede mt-6 text-walnut">
        Customer accounts are opening soon. You&rsquo;ll be able to see your orders and track deliveries here. Until then, every order confirmation email includes a link to check its status.
      </p>
      <Link href="/collections/all" className="btn btn-solid mt-10">
        Continue shopping
      </Link>
    </div>
  );
}

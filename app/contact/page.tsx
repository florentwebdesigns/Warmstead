import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { photos, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about an order, a product or a gift? Here's how to reach Warmstead.",
  alternates: { canonical: "/contact" },
};

const topics = [
  { title: "Orders and delivery", body: "Track an order or ask about delivery times.", href: "/policies/shipping-policy", link: "Shipping information" },
  { title: "Returns and refunds", body: "Something not quite right? Here's how returns work.", href: "/policies/refund-policy", link: "Returns policy" },
  { title: "Your account", body: "See past orders and manage your details.", href: "/account", link: "Go to your account" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Customer care" title="We're here to help." intro="Questions about an order, a product or a gift? We'd love to hear from you." photo={photos.slowMorning} />
      <section className="wrap grid gap-16 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display text-[clamp(2.2rem,1.6rem+2.4vw,3.6rem)]">Write to us</h2>
          {site.supportEmail ? (
            <>
              <p className="lede mt-5 text-walnut">Email is the quickest way to reach us. Include your order number if you have one.</p>
              <a href={`mailto:${site.supportEmail}`} className="title mt-8 inline-block text-[clamp(1.4rem,1.1rem+1vw,2rem)] break-all underline decoration-caramel decoration-1 underline-offset-8">
                {site.supportEmail}
              </a>
            </>
          ) : (
            <p className="lede mt-5 text-walnut">Our support inbox is being set up. In the meantime, the guides here answer the most common questions.</p>
          )}
        </div>
        <ul className="divide-y divide-espresso/15 border-y border-espresso/15 lg:col-span-6 lg:col-start-7">
          {topics.map((t) => (
            <li key={t.title} className="py-7">
              <h3 className="title text-2xl">{t.title}</h3>
              <p className="mt-2 text-walnut">{t.body}</p>
              <Link href={t.href} className="link-draw mt-4 inline-block text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
                {t.link}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

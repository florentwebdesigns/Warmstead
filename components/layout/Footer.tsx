import Link from "next/link";
import { HearthMark, Wordmark } from "@/components/Logo";
import { NewsletterForm } from "@/components/NewsletterForm";
import { site } from "@/lib/site";

const shop = [
  { label: "Shop all", href: "/collections/all" },
  { label: "New arrivals", href: "/collections/new-arrivals" },
  { label: "Cozy Wear", href: "/collections/cozy-wear" },
  { label: "Gifts", href: "/collections/gifts" },
  { label: "All collections", href: "/collections" },
];

const help = [
  { label: "Contact us", href: "/contact" },
  { label: "Shipping information", href: "/policies/shipping-policy" },
  { label: "Returns and refunds", href: "/policies/refund-policy" },
  { label: "Your account", href: "/account" },
];

const brand = [
  { label: "About Warmstead", href: "/about" },
  { label: "Privacy policy", href: "/policies/privacy-policy" },
  { label: "Terms of service", href: "/policies/terms-of-service" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 overflow-hidden bg-espresso text-oat" style={{ ["--flame" as string]: "var(--color-caramel)" }}>
      <div className="wrap grid gap-14 pt-20 pb-12 lg:grid-cols-[1.15fr_2fr] lg:gap-20 lg:pt-28">
        <div className="max-w-md">
          <HearthMark className="h-14 w-auto text-ivory" />
          <p className="title mt-8 text-[2rem] text-ivory">Little things. Cozier living.</p>
          <p className="mt-3 text-oat/80">Letters from Warmstead: new arrivals, gift ideas and slow-evening rituals. A few a month, never more.</p>
          <div className="mt-8">
            <NewsletterForm tone="light" id="footer-newsletter" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {[
            { title: "Shop", links: shop },
            { title: "Customer care", links: help },
            { title: "Warmstead", links: brand },
          ].map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="marker mb-5 text-caramel">{col.title}</h2>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-quiet text-oat/90 hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          {site.socials.length > 0 && (
            <nav aria-label="Social" className="col-span-2 sm:col-span-3">
              <ul className="flex flex-wrap gap-6 border-t border-oat/15 pt-8">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-quiet">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>

      <div className="wrap" aria-hidden="true">
        <Wordmark className="w-full text-ivory/[0.07]" />
      </div>

      <div className="wrap flex flex-col gap-3 border-t border-oat/15 py-7 text-sm text-oat/70 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} Warmstead. {site.tagline}
        </p>
        <p>Secure checkout by Shopify</p>
      </div>
    </footer>
  );
}

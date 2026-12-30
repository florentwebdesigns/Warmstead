import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { Reveal } from "@/components/motion/Reveal";
import { photos, saleActive, site } from "@/lib/site";
import { SaleCountdown } from "./SaleCountdown";

export type BudgetTier = { label: string; href: string; count: number };

/**
 * A compact selling band: the live holiday sale with a countdown, next to
 * "Shop by budget" links with real product counts. The sale card leaves the
 * page on its own once the discount ends.
 */
export function SaleBudget({ tiers }: { tiers: BudgetTier[] }) {
  const sale = saleActive() ? site.sale : null;
  if (!sale && tiers.length === 0) return null;

  return (
    <section aria-label={sale ? "Sale and shop by budget" : "Shop by budget"} className="py-[clamp(3rem,5vw,4.5rem)] text-ivory">
      <div className="wrap grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        {sale && (
          <Reveal className="relative isolate overflow-hidden lg:col-span-7">
            <Image src={photos.holidayCandles.src} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="-z-10 object-cover" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-hearth/90 via-hearth/70 to-hearth/30" />
            <div className="flex h-full flex-col justify-center gap-6 p-6 sm:p-9">
              <div>
                <p className="marker text-caramel">Sale</p>
                <h2 className="display mt-3 text-[clamp(2.2rem,1.6rem+2.2vw,3.5rem)] leading-[1.02]">{sale.percent}% off selected pieces</h2>
                <p className="mt-3 max-w-md text-oat">Sale prices are already marked down on the pieces in our Holiday Sale. No code needed. {sale.endsLabel}.</p>
              </div>
              <SaleCountdown endsAt={sale.endsAt} />
              <div>
                <Link href={sale.href} className="btn btn-caramel">
                  Shop the sale
                </Link>
              </div>
            </div>
          </Reveal>
        )}

        {tiers.length > 0 && (
          <Reveal delay={0.08} className={`flex flex-col border border-ivory/15 bg-hearth/35 p-6 backdrop-blur-sm sm:p-8 ${sale ? "lg:col-span-5" : "lg:col-span-12"}`}>
            <h2 className="title text-[1.6rem] leading-tight">Shop gifts by budget</h2>
            <p className="mt-2 text-[0.95rem] text-oat">Pick a price and see everything that fits.</p>
            <ul className="mt-6 flex flex-1 flex-col divide-y divide-ivory/15 border-y border-ivory/15">
              {tiers.map((t) => (
                <li key={t.href} className="flex-1">
                  <Link href={t.href} className="group flex h-full min-h-16 items-center justify-between gap-4 py-4 transition-colors hover:text-caramel">
                    <span className="title text-[1.35rem]">{t.label}</span>
                    <span className="flex items-center gap-3 text-sm text-oat tabular-nums">
                      {t.count} {t.count === 1 ? "piece" : "pieces"}
                      <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.8125rem] text-oat">Free US shipping over $50. Returns within 30 days.</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

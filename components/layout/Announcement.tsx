import Link from "next/link";
import { site } from "@/lib/site";

function Dot() {
  return <span aria-hidden="true" className="mx-6 inline-block size-1 shrink-0 rounded-full bg-caramel" />;
}

/** One pass of the ticker: the welcome line, the gift link and the current offer, if any. */
function Run() {
  return (
    <span className="flex shrink-0 items-center">
      <span>{site.announcement}</span>
      <Dot />
      <Link href="/collections/gifts" tabIndex={-1} className="link-quiet text-ivory">
        Shop gifts
      </Link>
      <Dot />
      {site.promo && (
        <>
          <Link href={site.promo.href} tabIndex={-1} className="link-quiet font-medium text-caramel">
            {site.promo.label}
          </Link>
          <Dot />
        </>
      )}
    </span>
  );
}

export function Announcement() {
  return (
    <div id="announcement" className="ticker-wrap relative z-[51] flex h-9 items-center overflow-hidden bg-hearth text-[0.75rem] tracking-[0.12em] text-oat">
      {/* Readable, focusable version for keyboards and screen readers. */}
      <p className="sr-only">
        {site.announcement}{" "}
        <Link href="/collections/gifts" className="focus:not-sr-only">Shop gifts</Link>.
        {site.promo && (
          <>
            {" "}
            <Link href={site.promo.href} className="focus:not-sr-only">{site.promo.label}</Link>.
          </>
        )}
      </p>
      <div aria-hidden="true" className="ticker flex w-max whitespace-nowrap">
        {Array.from({ length: 8 }, (_, i) => (
          <Run key={i} />
        ))}
      </div>
    </div>
  );
}

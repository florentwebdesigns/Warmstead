import Link from "next/link";
import { site } from "@/lib/site";

export function Announcement() {
  return (
    <div id="announcement" className="relative z-[51] flex h-9 items-center justify-center bg-hearth px-4 text-center text-[0.75rem] tracking-[0.12em] text-oat">
      <p>
        {site.announcement}
        <span aria-hidden="true" className="mx-3 hidden sm:inline-block size-1 translate-y-[-2px] rounded-full bg-caramel align-middle" />
        <Link href="/collections/gifts" className="link-quiet hidden text-ivory sm:inline">
          Shop gifts
        </Link>
      </p>
    </div>
  );
}

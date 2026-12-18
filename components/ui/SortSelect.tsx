"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronIcon } from "@/components/Icons";

export function SortSelect({ options, value }: { options: { value: string; label: string }[]; value: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  return (
    <label className="relative inline-flex items-center gap-3 text-sm">
      <span className="text-walnut">Sort by</span>
      <select
        value={value}
        onChange={(e) => {
          const next = new URLSearchParams(params.toString());
          next.set("sort", e.target.value);
          next.delete("after");
          router.push(`${pathname}?${next.toString()}`, { scroll: false });
        }}
        className="appearance-none border-b border-espresso/30 bg-transparent py-1.5 pr-6 font-medium outline-none focus:border-espresso [&>option]:text-[#302016]"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronIcon className="pointer-events-none absolute right-0 size-3.5" />
    </label>
  );
}

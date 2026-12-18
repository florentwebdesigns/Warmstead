"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Image as Img } from "@/lib/shopify/types";

export function ProductGallery({ images, title }: { images: Img[]; title: string }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  if (images.length === 0) {
    return <div className="grid aspect-[4/5] place-items-center bg-oat text-walnut">Photos coming soon</div>;
  }

  const go = (i: number) => {
    setActive(i);
    const el = track.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <div className="lg:grid lg:grid-cols-[4.5rem_1fr] lg:gap-5">
      {/* Thumbnails (desktop) */}
      {images.length > 1 && (
        <ul className="hidden flex-col gap-3 lg:flex" aria-label="Product photos">
          {images.map((img, i) => (
            <li key={img.url}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === active}
                className={`relative block aspect-[4/5] w-full overflow-hidden bg-oat transition-opacity ${i === active ? "opacity-100 ring-1 ring-espresso ring-offset-2 ring-offset-ivory" : "opacity-60 hover:opacity-100"}`}
              >
                <Image src={img.url} alt="" fill sizes="72px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div>
        <div
          ref={track}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
          onScroll={(e) => {
            const el = e.currentTarget;
            const i = Math.round(el.scrollLeft / el.clientWidth);
            if (i !== active) setActive(i);
          }}
        >
          {images.map((img, i) => (
            <div key={img.url} className="relative aspect-[4/5] w-full shrink-0 snap-start overflow-hidden bg-oat">
              <Image
                src={img.url}
                alt={img.altText ?? `${title}, photo ${i + 1}`}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        {images.length > 1 && (
          <div className="mt-4 flex justify-center gap-2 lg:hidden" aria-hidden="true">
            {images.map((img, i) => (
              <span key={img.url} className={`h-px transition-all duration-500 ${i === active ? "w-8 bg-espresso" : "w-4 bg-espresso/25"}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

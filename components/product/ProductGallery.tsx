"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useVariantPhoto } from "@/components/product/VariantPhoto";
import type { Image as Img } from "@/lib/shopify/types";

/**
 * One large photo with a single row of thumbnails underneath. Photos are shown
 * whole (never cropped) on a soft paper tile, so supplier shots on white and
 * styled lifestyle photos sit together calmly. The frame takes the shape of the
 * first photo, kept between portrait 4:5 and square.
 */
export function ProductGallery({ images, title }: { images: Img[]; title: string }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLUListElement>(null);

  const { pick } = useVariantPhoto();

  // Keep the active thumbnail in view as the main photo changes. Only the row
  // itself moves, so picking a color further down a phone screen never jumps the page.
  useEffect(() => {
    const row = thumbs.current;
    const el = row?.children[active] as HTMLElement | undefined;
    if (!row || !el) return;
    const box = row.getBoundingClientRect();
    const thumb = el.getBoundingClientRect();
    if (thumb.left < box.left) row.scrollBy({ left: thumb.left - box.left, behavior: "smooth" });
    else if (thumb.right > box.right) row.scrollBy({ left: thumb.right - box.right, behavior: "smooth" });
  }, [active]);

  // Jump straight to the photo of the color picked in the purchase form. Each pick
  // is handled once, so fresh page data never pulls the gallery back later.
  const handled = useRef(0);
  useEffect(() => {
    if (!pick || pick.count === handled.current) return;
    handled.current = pick.count;
    const el = track.current;
    const i = images.findIndex((img) => img.url === pick.url);
    if (el && i !== -1) el.scrollTo({ left: i * el.clientWidth, behavior: "instant" });
  }, [pick, images]);

  if (images.length === 0) {
    return <div className="grid aspect-[4/5] place-items-center bg-oat text-walnut">Photos coming soon</div>;
  }

  const first = images[0];
  const ratio = first.width && first.height ? Math.min(1, Math.max(0.8, first.width / first.height)) : 1;
  const many = images.length > 1;

  const go = (i: number) => {
    const next = (i + images.length) % images.length;
    setActive(next);
    const el = track.current?.children[next] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <div>
      <div className="group/gallery relative">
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
            <div key={img.url} className="relative w-full shrink-0 snap-start overflow-hidden bg-paper" style={{ aspectRatio: ratio }}>
              <Image
                src={img.url}
                alt={img.altText ?? `${title}, photo ${i + 1}`}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {many && (
          <>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-espresso shadow-sm transition-opacity hover:bg-ivory focus-visible:opacity-100 lg:grid lg:opacity-0 lg:group-hover/gallery:opacity-100"
            >
              <Chevron className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-espresso shadow-sm transition-opacity hover:bg-ivory focus-visible:opacity-100 lg:grid lg:opacity-0 lg:group-hover/gallery:opacity-100"
            >
              <Chevron />
            </button>
            <p className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-ivory/90 px-2.5 py-1 text-xs text-espresso tabular-nums">
              {active + 1} / {images.length}
            </p>
          </>
        )}
      </div>

      {many && (
        <ul ref={thumbs} className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Product photos">
          {images.map((img, i) => (
            <li key={img.url} className="shrink-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === active}
                className={`relative block size-16 overflow-hidden bg-paper transition-opacity lg:size-[4.5rem] ${i === active ? "opacity-100 ring-1 ring-espresso" : "opacity-55 hover:opacity-100"}`}
              >
                <Image src={img.url} alt="" fill sizes="72px" className="object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={`size-4 ${className}`}>
      <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

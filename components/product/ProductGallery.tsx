"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useVariantPhoto } from "@/components/product/VariantPhoto";
import type { Image as Img, ProductVideo } from "@/lib/shopify/types";

type Slide = { kind: "image"; img: Img } | { kind: "video"; video: ProductVideo };

/**
 * One large photo with a single row of thumbnails underneath. Photos are shown
 * whole (never cropped) on a soft paper tile, so supplier shots on white and
 * styled lifestyle photos sit together calmly. The frame takes the shape of the
 * first photo, kept between portrait 4:5 and square.
 */
export function ProductGallery({ images, videos = [], title }: { images: Img[]; videos?: ProductVideo[]; title: string }) {
  // Videos sit right after the lead photo, so the first thing shoppers see is still the product.
  const slides = useMemo<Slide[]>(() => {
    const list: Slide[] = images.map((img) => ({ kind: "image", img }));
    list.splice(Math.min(1, list.length), 0, ...videos.map((video): Slide => ({ kind: "video", video })));
    return list;
  }, [images, videos]);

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
    const i = slides.findIndex((s) => s.kind === "image" && s.img.url === pick.url);
    if (el && i !== -1) el.scrollTo({ left: i * el.clientWidth, behavior: "instant" });
  }, [pick, slides]);

  if (slides.length === 0) {
    return <div className="grid aspect-[4/5] place-items-center bg-oat text-walnut">Photos coming soon</div>;
  }

  const firstSlide = slides[0];
  const first = firstSlide.kind === "image" ? firstSlide.img : (firstSlide.video.poster ?? { width: 16, height: 9 });
  const ratio = first.width && first.height ? Math.min(1, Math.max(0.8, first.width / first.height)) : 1;
  const many = slides.length > 1;

  const go = (i: number) => {
    const next = (i + slides.length) % slides.length;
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
          {slides.map((slide, i) => (
            <div key={slideKey(slide, i)} className="relative w-full shrink-0 snap-start overflow-hidden bg-paper" style={{ aspectRatio: ratio }}>
              {slide.kind === "image" ? (
                <Image
                  src={slide.img.url}
                  alt={slide.img.altText ?? `${title}, photo ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-contain"
                />
              ) : (
                <GalleryVideo video={slide.video} active={i === active} label={slide.video.alt ?? `${title}, video`} />
              )}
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
              {active + 1} / {slides.length}
            </p>
          </>
        )}
      </div>

      {many && (
        <ul ref={thumbs} className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Product photos">
          {slides.map((slide, i) => (
            <li key={slideKey(slide, i)} className="shrink-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={slide.kind === "video" ? `Play video, item ${i + 1} of ${slides.length}` : `Show photo ${i + 1} of ${slides.length}`}
                aria-current={i === active}
                className={`relative block size-16 overflow-hidden bg-paper transition-opacity lg:size-[4.5rem] ${i === active ? "opacity-100 ring-1 ring-espresso" : "opacity-55 hover:opacity-100"}`}
              >
                {slide.kind === "image" ? (
                  <Image src={slide.img.url} alt="" fill sizes="72px" className="object-contain" />
                ) : (
                  <>
                    {slide.video.poster && <Image src={slide.video.poster.url} alt="" fill sizes="72px" className="object-cover" />}
                    <span className="absolute inset-0 grid place-items-center bg-espresso/25 text-ivory">
                      <PlayIcon />
                    </span>
                  </>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function slideKey(slide: Slide, i: number) {
  return slide.kind === "image" ? slide.img.url : `video-${i}-${slide.video.sources[0]?.url}`;
}

/**
 * A product video: muted, looping and inline, playing only while its slide is
 * showing. Shoppers who prefer reduced motion get the poster and controls instead.
 */
function GalleryVideo({ video, active, label }: { video: ProductVideo; active: boolean; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active && !still) el.play().catch(() => {});
    else el.pause();
  }, [active, still]);

  // MP4 first (plays everywhere), then the other formats Shopify generates.
  const sources = [...video.sources]
    .filter((s) => s.mimeType === "video/mp4")
    .sort((a, b) => Math.abs(a.height - 720) - Math.abs(b.height - 720));

  return (
    <video
      ref={ref}
      aria-label={label}
      poster={video.poster?.url}
      muted
      loop
      playsInline
      preload="metadata"
      controls={still}
      className="absolute inset-0 size-full object-contain"
    >
      {(sources.length ? sources : video.sources).map((s) => (
        <source key={s.url} src={s.url} type={s.mimeType} />
      ))}
    </video>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={`size-4 ${className}`}>
      <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

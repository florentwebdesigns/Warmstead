import Image from "next/image";
import type { Photo } from "@/lib/site";

/** Shared top band for inner pages: a warm photograph with the title set over it. */
export function PageHero({ title, intro, photo, imageUrl, kicker }: { title: string; intro?: string; photo: Photo; imageUrl?: string; kicker?: string }) {
  return (
    <section className="relative isolate flex min-h-[clamp(22rem,52vh,34rem)] items-end overflow-hidden bg-hearth pt-[var(--header-h)] text-ivory">
      <Image src={imageUrl ?? photo.src} alt="" fill priority sizes="100vw" className="-z-10 object-cover" style={{ objectPosition: imageUrl ? undefined : photo.position }} />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(30,20,13,0.82),rgba(30,20,13,0.25)_70%,rgba(30,20,13,0.45))]" />
      <div className="grain absolute inset-0 -z-10" />
      <div className="wrap pt-16 pb-12 md:pb-16">
        {kicker && (
          <p className="marker mb-5 flex items-center gap-4 text-oat">
            <span aria-hidden="true" className="h-px w-10 bg-caramel" />
            {kicker}
          </p>
        )}
        <h1 className="display max-w-[16ch] text-[clamp(2.8rem,1.6rem+4.6vw,6.25rem)]">{title}</h1>
        {intro && <p className="lede mt-5 max-w-xl text-oat">{intro}</p>}
      </div>
    </section>
  );
}

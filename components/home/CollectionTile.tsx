import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { ImageReveal } from "@/components/motion/Reveal";
import type { Photo } from "@/lib/site";

export function CollectionTile({
  handle,
  title,
  line,
  photo,
  imageUrl,
  imageAlt,
  className = "",
  ratio = "aspect-[4/5]",
  sizes,
  overlay = false,
}: {
  handle: string;
  title: string;
  line?: string;
  photo: Photo;
  imageUrl?: string;
  imageAlt?: string | null;
  className?: string;
  ratio?: string;
  sizes: string;
  overlay?: boolean;
}) {
  const src = imageUrl ?? photo.src;
  return (
    <Link href={`/collections/${handle}`} className={`group block ${className}`}>
      <ImageReveal className={`relative overflow-hidden bg-oat ${ratio}`}>
        <Image
          src={src}
          alt={imageAlt ?? photo.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-hearth)] group-hover:scale-[1.04]"
          style={{ objectPosition: imageUrl ? undefined : photo.position }}
        />
        {overlay && (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(30,20,13,0.7),rgba(30,20,13,0)_55%)]" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 text-ivory sm:p-8">
              <div>
                <h3 className="title text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)]">{title}</h3>
                {line && <p className="mt-2 max-w-sm text-sm text-oat/90">{line}</p>}
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ivory/50 transition-colors duration-500 group-hover:border-caramel group-hover:bg-caramel group-hover:text-hearth">
                <ArrowIcon />
              </span>
            </div>
          </>
        )}
      </ImageReveal>
      {!overlay && (
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="title text-[1.6rem]">{title}</h3>
            {line && <p className="mt-1.5 max-w-xs text-[0.95rem] text-walnut">{line}</p>}
          </div>
          <ArrowIcon className="mt-3 size-4 shrink-0 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
        </div>
      )}
    </Link>
  );
}

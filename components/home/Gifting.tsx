import Image from "next/image";
import Link from "next/link";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { photos } from "@/lib/site";

export function Gifting() {
  return (
    <section aria-labelledby="gifting-heading" className="relative overflow-hidden bg-walnut text-ivory" style={{ ["--flame" as string]: "var(--color-oat)" }}>
      <div className="wrap grid gap-14 py-[clamp(5rem,10vw,9rem)] lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Reveal>
            <p className="marker mb-6 flex items-center gap-4 text-oat">
              <span aria-hidden="true" className="h-px w-10 bg-caramel" />
              The gift edit
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="gifting-heading" className="display text-[clamp(2.6rem,1.6rem+3.4vw,5rem)]">
              Give the feeling of coming home.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede mt-6 max-w-md text-oat">
              Soft, warm and easy to love. Thoughtful presents for hosts, homebodies and anyone who deserves a slower evening.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/collections/gifts" className="btn btn-caramel">
              Shop thoughtful gifts
            </Link>
            <Link href="/collections/seasonal-collections" className="link-draw text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
              Seasonal favorites
            </Link>
          </Reveal>
        </div>

        <div className="order-1 grid grid-cols-6 grid-rows-[auto_auto] gap-4 lg:order-2 lg:col-span-7 lg:gap-6">
          <ImageReveal className="relative col-span-4 aspect-[4/5] overflow-hidden">
            <Image src={photos.tyingTwine.src} alt={photos.tyingTwine.alt} fill sizes="(min-width: 1024px) 38vw, 66vw" className="object-cover" />
            <div className="absolute inset-0 bg-[rgba(104,69,47,0.12)] mix-blend-multiply" />
          </ImageReveal>
          <div className="col-span-2 flex flex-col gap-4 pt-16 lg:gap-6 lg:pt-28">
            <ImageReveal className="relative aspect-[3/4] overflow-hidden">
              <Image src={photos.giftBedside.src} alt={photos.giftBedside.alt} fill sizes="20vw" className="object-cover object-[70%_50%]" />
            </ImageReveal>
            <ImageReveal className="relative aspect-square overflow-hidden">
              <Image src={photos.packagePineCones.src} alt={photos.packagePineCones.alt} fill sizes="20vw" className="object-cover" />
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { HearthMark } from "@/components/Logo";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { photos } from "@/lib/site";

export function BrandStory() {
  return (
    <section aria-labelledby="story-heading" className="py-[clamp(5rem,11vw,11rem)]">
      <div className="wrap">
        <div className="mx-auto max-w-[62rem] text-center">
          <Reveal>
            <HearthMark className="mx-auto h-12 w-auto text-espresso" />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="story-heading" className="sr-only">
              About Warmstead
            </h2>
            <p className="display mt-10 text-[clamp(2rem,1.2rem+3vw,4rem)] leading-[1.08]">
              A stead is a place, a home ground. Warmstead is ours: a shop for the little things that turn the place you live into the place you love to come back to.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lede mx-auto mt-8 max-w-xl text-walnut">
              We choose every piece for how it feels in the hand and how it makes a room feel at the end of the day. Nothing loud, nothing fussy. Just comfort, made simple.
            </p>
            <Link href="/about" className="btn btn-line mt-10">
              Read our story
            </Link>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-12 items-end gap-4 lg:mt-28 lg:gap-8">
          <ImageReveal className="relative col-span-12 aspect-[16/9] overflow-hidden md:col-span-8">
            <Image src={photos.caramelSofa.src} alt={photos.caramelSofa.alt} fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover object-[50%_60%]" />
            <div className="grain absolute inset-0" />
          </ImageReveal>
          <div className="col-span-12 md:col-span-4">
            <ImageReveal className="relative aspect-[4/5] overflow-hidden">
              <Image src={photos.leatherAndWood.src} alt={photos.leatherAndWood.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

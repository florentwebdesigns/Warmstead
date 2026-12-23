import Image from "next/image";
import Link from "next/link";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { photos } from "@/lib/site";

/**
 * "Why shop with Warmstead": one photo and the store's real promises.
 * Every point here must match the published policies; no ratings or claims
 * we can't back up.
 */
const promises = [
  { title: "30-day returns", body: "Not quite right? Return it within 30 days of delivery." },
  { title: "Flat $8 US shipping", body: "One simple rate, with tracking on every order." },
  { title: "Secure checkout", body: "Pay safely through Shopify with the methods you trust." },
];

export function BrandStory() {
  return (
    <section aria-labelledby="story-heading" className="py-[clamp(3.5rem,6vw,5.5rem)]">
      <div className="wrap grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <ImageReveal className="relative aspect-[16/10] overflow-hidden bg-hearth lg:col-span-7">
          <Image
            src={photos.packagePineCones.src}
            alt={photos.packagePineCones.alt}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </ImageReveal>

        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="story-heading" className="display text-[clamp(2.1rem,1.5rem+2vw,3.25rem)] leading-[1.05]">
              Why people shop with Warmstead
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="lede mt-5 text-oat">
              We choose every piece for how it feels and how it makes a room feel at the end of the day. If something isn&rsquo;t right, we&rsquo;ll make it right.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <dl className="mt-8 divide-y divide-ivory/15 border-y border-ivory/15">
              {promises.map((p) => (
                <div key={p.title} className="grid grid-cols-[10rem_1fr] gap-4 py-4 max-sm:grid-cols-1 max-sm:gap-1">
                  <dt className="title text-lg">{p.title}</dt>
                  <dd className="text-[0.95rem] text-oat">{p.body}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="link-draw mt-8 inline-block text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
              Read our story
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

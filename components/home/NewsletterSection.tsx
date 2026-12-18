import Image from "next/image";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Reveal } from "@/components/motion/Reveal";
import { photos } from "@/lib/site";

export function NewsletterSection() {
  return (
    <section aria-labelledby="newsletter-heading" className="relative isolate overflow-hidden bg-oat">
      <div className="wrap grid items-stretch gap-0 lg:grid-cols-2">
        <div className="flex flex-col justify-center py-[clamp(4.5rem,8vw,8rem)] lg:pr-20">
          <Reveal>
            <h2 id="newsletter-heading" className="display text-[clamp(2.4rem,1.6rem+3vw,4.5rem)]">
              A little more cozy in your inbox.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede mt-5 max-w-md text-walnut">First look at new arrivals, gift guides before the holidays, and the occasional note on slowing down.</p>
          </Reveal>
          <Reveal delay={0.18} className="mt-10 max-w-md">
            <NewsletterForm id="home-newsletter" />
            <p className="mt-2 text-xs text-walnut">Unsubscribe any time with one click.</p>
          </Reveal>
        </div>
        <div className="relative -mx-[var(--gutter)] min-h-[22rem] lg:mx-0 lg:mr-[calc(var(--gutter)*-1)]">
          <Image src={photos.hotCocoa.src} alt={photos.hotCocoa.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[rgba(183,124,77,0.14)] mix-blend-multiply" />
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Warmstead is a home and lifestyle shop built on one idea: comfort is made of little things.",
  alternates: { canonical: "/about" },
};

const beliefs = [
  { title: "Small is enough", body: "You don't need a new room to feel at home in it. A softer throw, a warmer bulb, a candle you look forward to lighting. Little things change how a space feels." },
  { title: "Chosen for the feeling", body: "We look for pieces that are pleasant to touch, easy to live with and calm to look at. If it doesn't make an evening better, it doesn't make the shop." },
  { title: "Made to be given", body: "Many of the things we carry end up as gifts. We think about how they arrive, how they're wrapped and how they'll feel to the person opening them." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="About Warmstead" title="Little things. Cozier living." intro="A home and lifestyle shop for the comforts that make ordinary days feel a little more special." photo={photos.sunlitLeather} />

      <section className="wrap grid gap-14 py-20 md:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="display text-[clamp(2.4rem,1.6rem+3vw,4.5rem)]">The feeling of coming home.</h2>
        </Reveal>
        <div className="space-y-6 text-[1.075rem] lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="lede">
              There&rsquo;s a moment at the end of the day when the door closes behind you, the lamp goes on and the room exhales. Warmstead exists for that moment.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-walnut">
              The name comes from <em>stead</em>, an old word for a place, a home ground. We gather the throws, candles, lighting, decor and gifts that make that place warmer, and we keep the shop small enough that every piece earns its spot.
            </p>
          </Reveal>
        </div>
      </section>

      <ImageReveal className="relative mx-auto aspect-[21/9] w-full max-w-[110rem] overflow-hidden">
        <Image src={photos.hero.src} alt={photos.hero.alt} fill sizes="100vw" className="object-cover" />
        <div className="grain absolute inset-0" />
      </ImageReveal>

      <section className="wrap py-20 md:py-32">
        <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
          {beliefs.map((b, i) => (
            <Reveal as="li" key={b.title} delay={i * 0.08} className="border-t border-espresso/20 pt-8">
              <h3 className="title text-[1.9rem]">{b.title}</h3>
              <p className="mt-4 text-walnut">{b.body}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-20 flex flex-wrap gap-4">
          <Link href="/collections/all" className="btn btn-solid">
            Explore the collection
          </Link>
          <Link href="/contact" className="btn btn-line">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}

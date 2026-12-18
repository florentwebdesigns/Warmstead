import Image from "next/image";
import Link from "next/link";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { photos } from "@/lib/site";

const notes = [
  { title: "Light", body: "A low lamp, a candle on the sill. Warm light tells a room it's time to slow down." },
  { title: "Texture", body: "Wool against linen, leather softened by years. Comfort you can feel before you sit." },
  { title: "Ritual", body: "The same mug, the same chair, the same blanket. Small habits that make a home yours." },
];

export function Editorial() {
  return (
    <section aria-labelledby="editorial-heading" className="relative overflow-hidden py-[clamp(5rem,10vw,10rem)]">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-7">
          <ImageReveal from="left" className="relative aspect-[4/3] overflow-hidden bg-oat lg:aspect-[5/4]">
            <Image src={photos.sunlitLeather.src} alt={photos.sunlitLeather.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            <div className="grain absolute inset-0" />
          </ImageReveal>
          <ImageReveal className="absolute -bottom-12 right-4 hidden aspect-[3/4] w-[34%] overflow-hidden border-[10px] border-ivory bg-oat shadow-[0_40px_80px_-40px_rgba(30,20,13,0.55)] sm:block lg:-right-16">
            <Image src={photos.candleGlow.src} alt={photos.candleGlow.alt} fill sizes="22vw" className="object-cover" />
          </ImageReveal>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <Reveal>
            <h2 id="editorial-heading" className="display text-[clamp(2.6rem,1.7rem+3.2vw,4.75rem)]">
              Comfort lives in the little things.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lede mt-6 text-walnut">
              Nobody remembers a room for its square footage. They remember the throw that was always within reach and the light at the end of the afternoon.
            </p>
          </Reveal>
          <dl className="mt-10 divide-y divide-espresso/15 border-y border-espresso/15">
            {notes.map((n, i) => (
              <Reveal key={n.title} delay={0.15 + i * 0.08} className="grid grid-cols-[6.5rem_1fr] gap-4 py-5">
                <dt className="title text-xl text-caramel-deep">{n.title}</dt>
                <dd className="text-[0.975rem]">{n.body}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.3}>
            <Link href="/about" className="link-draw mt-9 inline-block text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
              Our philosophy
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

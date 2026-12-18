import { Hero } from "@/components/home/Hero";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { Editorial } from "@/components/home/Editorial";
import { Bestsellers } from "@/components/home/Bestsellers";
import { Gifting } from "@/components/home/Gifting";
import { BrandStory } from "@/components/home/BrandStory";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { FilmBackdrop } from "@/components/ambient/FilmBackdrop";
import { homeAmbience } from "@/lib/ambience";
import { getCollectionProducts, getCollections, getProducts } from "@/lib/shopify";
import { featuredCollectionHandles, site } from "@/lib/site";

export const revalidate = 300;

export default async function HomePage() {
  const [collections, arrivals, bestsellers] = await Promise.all([
    getCollections(),
    getCollectionProducts("new-arrivals", { first: 8, sort: "newest" }),
    getCollectionProducts("best-sellers", { first: 5 }),
  ]);

  // Prefer the merchant's "New Arrivals" collection; fall back to the newest products.
  const latest = arrivals?.products.length ? arrivals.products : (await getProducts({ first: 8, sort: "newest" })).products;

  const featured = featuredCollectionHandles
    .map((h) => collections.find((c) => c.handle === h))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    slogan: site.tagline,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <FilmBackdrop media={homeAmbience}>
        <FeaturedCollections collections={featured} />
        <ProductShowcase products={latest} href={arrivals?.products.length ? "/collections/new-arrivals" : "/collections/all"} />
        <Editorial />
        <Bestsellers products={bestsellers?.products ?? []} />
        <Gifting />
        <BrandStory />
        <NewsletterSection />
      </FilmBackdrop>
    </>
  );
}

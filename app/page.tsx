import { Hero } from "@/components/home/Hero";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { SaleBudget, type BudgetTier } from "@/components/home/SaleBudget";
import { Gifting } from "@/components/home/Gifting";
import { BrandStory } from "@/components/home/BrandStory";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { FilmBackdrop } from "@/components/ambient/FilmBackdrop";
import { homeAmbience } from "@/lib/ambience";
import { getCollectionProducts, getCollections, getProducts } from "@/lib/shopify";
import { shopperCollections, site } from "@/lib/site";

export const revalidate = 300;

export default async function HomePage() {
  const [collections, arrivals, gifts, everything] = await Promise.all([
    getCollections(),
    getCollectionProducts("new-arrivals", { first: 8, sort: "newest" }),
    getCollectionProducts("gifts", { first: 4 }),
    getProducts({ first: 100 }),
  ]);

  // Shop by budget: real counts from the catalog, priced before discounts.
  const prices = everything.products.map((p) => Number(p.priceRange.minVariantPrice.amount));
  const tiers: BudgetTier[] = [
    ...site.budgets.map((max) => ({ label: `Under $${max}`, href: `/collections/all?max=${max}&sort=price-asc`, count: prices.filter((p) => p <= max).length })),
    { label: "Shop everything", href: "/collections/all", count: prices.length },
  ].filter((t) => t.count > 0);

  // Prefer the merchant's "New Arrivals" collection; fall back to the newest products.
  const latest = arrivals?.products.length ? arrivals.products : (await getProducts({ first: 8, sort: "newest" })).products;

  // The sale card below already leads to the Holiday Sale, so the tile row skips it.
  const featured = shopperCollections(collections).filter((c) => c.handle !== "holiday-sale");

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
        <ProductShowcase products={latest} href={arrivals?.products.length ? "/collections/new-arrivals" : "/collections/all"} />
        <FeaturedCollections collections={featured} />
        <SaleBudget tiers={tiers} />
        <Gifting products={gifts?.products ?? []} />
        <BrandStory />
        <NewsletterSection />
      </FilmBackdrop>
    </>
  );
}

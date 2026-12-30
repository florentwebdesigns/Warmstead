import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductForm } from "@/components/product/ProductForm";
import { VariantPhotoProvider } from "@/components/product/VariantPhoto";
import { Stars } from "@/components/product/Stars";
import { ProductCard } from "@/components/product/ProductCard";
import { descriptionSummary, parseDescription } from "@/lib/description";
import { splitTitle } from "@/lib/format";
import { getProduct, getProductRecommendations, getRedirect } from "@/lib/shopify";
import { site } from "@/lib/site";
import type { Product } from "@/lib/shopify/types";

export const revalidate = 300;

type Props = {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ variant?: string | string[] }>;
};

/** Google Shopping links carry ?variant=ID; find that color and size so the page opens on it. */
function findLinkedVariant(product: Product, id: string | string[] | undefined) {
  if (typeof id !== "string") return undefined;
  return product.variants.find((v) => v.id === `gid://shopify/ProductVariant/${id}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) return { title: "Product not found" };
  const img = product.featuredImage;
  return {
    title: product.seo.title || product.title,
    description: product.seo.description || descriptionSummary(product.descriptionHtml),
    alternates: { canonical: `/products/${handle}` },
    openGraph: img ? { images: [{ url: img.url, width: img.width ?? undefined, height: img.height ?? undefined, alt: img.altText ?? product.title }] } : undefined,
  };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const { handle } = await params;
  const { variant: variantId } = await searchParams;
  const product = await getProduct(handle);
  if (!product) {
    const moved = await getRedirect(`/products/${handle}`);
    if (moved) permanentRedirect(moved);
    notFound();
  }
  const recommendations = await getProductRecommendations(product.id);
  const description = parseDescription(product.descriptionHtml);
  const titleParts = splitTitle(product.title);
  const linked = findLinkedVariant(product, variantId);
  const productUrl = `${site.url}/products/${product.handle}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images.map((i) => i.url),
    brand: product.vendor ? { "@type": "Brand", name: product.vendor } : undefined,
    aggregateRating: product.rating
      ? { "@type": "AggregateRating", ratingValue: product.rating.value, bestRating: product.rating.max, reviewCount: product.rating.count }
      : undefined,
    // A link to one color and size must state that exact price, or Google flags a price mismatch.
    offers: linked
      ? {
          "@type": "Offer",
          priceCurrency: linked.price.currencyCode,
          price: linked.price.amount,
          availability: linked.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          url: `${productUrl}?variant=${variantId}`,
        }
      : {
          "@type": "AggregateOffer",
          priceCurrency: product.priceRange.minVariantPrice.currencyCode,
          lowPrice: product.priceRange.minVariantPrice.amount,
          highPrice: product.priceRange.maxVariantPrice.amount,
          availability: product.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          url: productUrl,
        },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap pt-[calc(var(--header-h)+2rem)] pb-20 md:pb-28">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-walnut">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="link-quiet">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/collections/all" className="link-quiet">
                Shop all
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-espresso">
              {titleParts.name}
            </li>
          </ol>
        </nav>

        <VariantPhotoProvider key={linked?.id}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-7">
              <ProductGallery key={linked?.id} images={linkedImageFirst(product.images, linked?.image)} videos={product.videos} title={titleParts.name} />
            </div>
            <div className="min-w-0 lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                {product.productType && <p className="marker mb-4 text-walnut">{product.productType}</p>}
                <h1>
                  <span className="display block text-[clamp(2.1rem,1.6rem+1.6vw,2.95rem)]">{titleParts.name}</span>
                  {titleParts.details && (
                    <span className="mt-3 block text-[1.0125rem] leading-snug text-walnut">{titleParts.details}</span>
                  )}
                </h1>
                <Stars rating={product.rating} size="md" className="mt-3" />
                {description.intro && (
                  <div className="prose-warm mt-5 text-[1.0125rem] text-walnut" dangerouslySetInnerHTML={{ __html: description.intro }} />
                )}
                <div className="mt-6">
                  <ProductForm key={linked?.id} product={product} initialVariantId={linked?.id} />
                </div>
                <div className="mt-10 border-t border-espresso/15">
                  {description.sections.map((section, i) => (
                    <InfoSection key={`${section.title}-${i}`} title={section.title} open={i === 0}>
                      <div className="prose-warm text-[0.975rem]" dangerouslySetInnerHTML={{ __html: section.html }} />
                    </InfoSection>
                  ))}
                  <InfoSection title="Shipping and returns">
                    <p className="text-[0.975rem] text-walnut">
                      Free US shipping on orders over $50, otherwise a flat $8. Estimated delivery is 8 to 18 business days. Unused items can be returned within 30 days of delivery. Read our{" "}
                      <Link href="/policies/shipping-policy" className="underline underline-offset-4">
                        shipping policy
                      </Link>{" "}
                      and{" "}
                      <Link href="/policies/refund-policy" className="underline underline-offset-4">
                        returns policy
                      </Link>{" "}
                      for the details.
                    </p>
                  </InfoSection>
                </div>
              </div>
            </div>
          </div>
        </VariantPhotoProvider>
      </div>

      {recommendations.length > 0 && (
        <section aria-labelledby="pairs-heading" className="bg-linen py-20 md:py-28">
          <div className="wrap">
            <h2 id="pairs-heading" className="display mb-12 text-[clamp(2.2rem,1.6rem+2.4vw,3.6rem)]">
              Pairs well with
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
              {recommendations.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

/** Lead with the photo of the linked color, so shoppers see what they clicked on. */
function linkedImageFirst(images: Product["images"], first: Product["images"][number] | null | undefined) {
  return first ? [first, ...images.filter((i) => i.url !== first.url)] : images;
}

/** One collapsible row in the product information list. */
function InfoSection({ title, open = false, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-espresso/15">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 title text-lg [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="text-2xl leading-none font-light transition-transform duration-300 group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}

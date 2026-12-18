import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductForm } from "@/components/product/ProductForm";
import { ProductCard } from "@/components/product/ProductCard";
import { getProduct, getProductRecommendations } from "@/lib/shopify";
import { site } from "@/lib/site";

export const revalidate = 300;

type Props = { params: Promise<{ handle: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) return { title: "Product not found" };
  const img = product.featuredImage;
  return {
    title: product.seo.title || product.title,
    description: product.seo.description || product.description.slice(0, 160),
    alternates: { canonical: `/products/${handle}` },
    openGraph: img ? { images: [{ url: img.url, width: img.width ?? undefined, height: img.height ?? undefined, alt: img.altText ?? product.title }] } : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) notFound();
  const recommendations = await getProductRecommendations(product.id);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images.map((i) => i.url),
    brand: product.vendor ? { "@type": "Brand", name: product.vendor } : undefined,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      lowPrice: product.priceRange.minVariantPrice.amount,
      highPrice: product.priceRange.maxVariantPrice.amount,
      availability: product.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${site.url}/products/${product.handle}`,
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
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} title={product.title} />
          </div>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              {product.productType && <p className="marker mb-4 text-walnut">{product.productType}</p>}
              <h1 className="display text-[clamp(2.4rem,1.8rem+2.4vw,3.9rem)]">{product.title}</h1>
              <div className="mt-6">
                <ProductForm product={product} />
              </div>
              {product.descriptionHtml && (
                <details open className="group mt-8 border-t border-espresso/15 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between title text-xl">
                    Details
                    <span aria-hidden="true" className="text-2xl font-light transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="prose-warm mt-4 text-[0.975rem]" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
                </details>
              )}
              <details className="group border-y border-espresso/15 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between title text-xl">
                  Shipping and returns
                  <span aria-hidden="true" className="text-2xl font-light transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[0.975rem] text-walnut">
                  Shipping costs and delivery times are shown at checkout. Read our{" "}
                  <Link href="/policies/shipping-policy" className="underline underline-offset-4">
                    shipping policy
                  </Link>{" "}
                  and{" "}
                  <Link href="/policies/refund-policy" className="underline underline-offset-4">
                    returns policy
                  </Link>{" "}
                  for the details.
                </p>
              </details>
            </div>
          </div>
        </div>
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

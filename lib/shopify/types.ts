export type Money = { amount: string; currencyCode: string };

export type Image = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
};

/** A product video uploaded in Shopify (Media), with its playable files and poster frame. */
export type ProductVideo = {
  alt: string | null;
  sources: { url: string; mimeType: string; width: number; height: number }[];
  poster: Image | null;
};

export type SelectedOption = { name: string; value: string };

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable: number | null;
  selectedOptions: SelectedOption[];
  price: Money;
  compareAtPrice: Money | null;
  image: Image | null;
};

export type ProductOption = {
  id: string;
  name: string;
  optionValues: { name: string }[];
};

/** Average review score from the reviews app, e.g. 4.6 out of 5 from 12 reviews. */
export type Rating = { value: number; max: number; count: number };

export type ProductCard = {
  id: string;
  handle: string;
  title: string;
  availableForSale: boolean;
  featuredImage: Image | null;
  secondaryImage: Image | null;
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money };
  compareAtPriceRange: { minVariantPrice: Money; maxVariantPrice: Money };
  /** Only set when the product has exactly one variant, so it can be added straight from a card. */
  singleVariantId: string | null;
  rating: Rating | null;
};

export type Product = ProductCard & {
  description: string;
  descriptionHtml: string;
  vendor: string;
  productType: string;
  tags: string[];
  options: ProductOption[];
  variants: ProductVariant[];
  images: Image[];
  videos: ProductVideo[];
  seo: { title: string | null; description: string | null };
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: Image | null;
  seo: { title: string | null; description: string | null };
  /** False when the collection has no products available on this storefront. */
  hasProducts?: boolean;
};

export type CollectionWithProducts = Collection & {
  products: ProductCard[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
};

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money; amountPerQuantity: Money; compareAtAmountPerQuantity: Money | null };
  merchandise: {
    id: string;
    title: string;
    availableForSale: boolean;
    quantityAvailable: number | null;
    selectedOptions: SelectedOption[];
    image: Image | null;
    product: { handle: string; title: string };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money; totalAmount: Money };
  lines: CartLine[];
};

export type Policy = { handle: string; title: string; body: string; url: string };

export type ShopInfo = {
  name: string;
  description: string | null;
  policies: Policy[];
};

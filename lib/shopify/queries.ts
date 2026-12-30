/**
 * Storefront API documents. Kept as plain strings so there is no codegen step;
 * the shapes are mirrored by the raw types in ./index.ts.
 *
 * `quantityAvailable` needs the `unauthenticated_read_product_inventory` scope,
 * so it is only requested when SHOPIFY_STOREFRONT_INVENTORY=true (see README).
 */
const inventory = process.env.SHOPIFY_STOREFRONT_INVENTORY === "true" ? "quantityAvailable" : "";

const image = /* GraphQL */ `
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`;

export const productCardFragment = /* GraphQL */ `
  fragment ProductCardFields on Product {
    id
    handle
    title
    availableForSale
    featuredImage { ...ImageFields }
    cardImages: images(first: 2) { nodes { ...ImageFields } }
    priceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    compareAtPriceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    cardVariants: variants(first: 2) { nodes { id availableForSale } }
    ratingField: metafield(namespace: "reviews", key: "rating") { value }
    ratingCountField: metafield(namespace: "reviews", key: "rating_count") { value }
  }
  ${image}
`;

const productFragment = /* GraphQL */ `
  fragment ProductFields on Product {
    ...ProductCardFields
    description
    descriptionHtml
    vendor
    productType
    tags
    seo { title description }
    options(first: 3) { id name optionValues { name } }
    gallery: images(first: 20) { nodes { ...ImageFields } }
    videoMedia: media(first: 10) {
      nodes {
        mediaContentType
        alt
        ... on Video {
          sources { url mimeType width height }
          previewImage { ...ImageFields }
        }
      }
    }
    variants(first: 100) {
      nodes {
        id
        title
        availableForSale
        ${inventory}
        selectedOptions { name value }
        price { amount currencyCode }
        compareAtPrice { amount currencyCode }
        image { ...ImageFields }
      }
    }
  }
  ${productCardFragment}
`;

const collectionFragment = /* GraphQL */ `
  fragment CollectionFields on Collection {
    id
    handle
    title
    description
    image { ...ImageFields }
    seo { title description }
  }
`;

const cartFragment = /* GraphQL */ `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount { amount currencyCode }
      totalAmount { amount currencyCode }
    }
    lines(first: 100) {
      nodes {
        id
        quantity
        cost {
          totalAmount { amount currencyCode }
          amountPerQuantity { amount currencyCode }
          compareAtAmountPerQuantity { amount currencyCode }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            availableForSale
            ${inventory}
            selectedOptions { name value }
            image { ...ImageFields }
            product { handle title }
          }
        }
      }
    }
  }
  ${image}
`;

export const getCollectionsQuery = /* GraphQL */ `
  query Collections {
    collections(first: 50, sortKey: TITLE) {
      nodes { ...CollectionFields products(first: 1) { nodes { id } } }
    }
  }
  ${collectionFragment}
  ${image}
`;

export const getCollectionProductsQuery = /* GraphQL */ `
  query CollectionProducts(
    $handle: String!
    $first: Int!
    $after: String
    $sortKey: ProductCollectionSortKeys
    $reverse: Boolean
  ) {
    collection(handle: $handle) {
      ...CollectionFields
      products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse) {
        nodes { ...ProductCardFields }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
  ${collectionFragment}
  ${productCardFragment}
`;

export const getProductsQuery = /* GraphQL */ `
  query Products(
    $first: Int!
    $after: String
    $query: String
    $sortKey: ProductSortKeys
    $reverse: Boolean
  ) {
    products(first: $first, after: $after, query: $query, sortKey: $sortKey, reverse: $reverse) {
      nodes { ...ProductCardFields }
      pageInfo { hasNextPage endCursor }
    }
  }
  ${productCardFragment}
`;

export const getProductQuery = /* GraphQL */ `
  query Product($handle: String!) {
    product(handle: $handle) { ...ProductFields }
  }
  ${productFragment}
`;

export const getProductRecommendationsQuery = /* GraphQL */ `
  query ProductRecommendations($productId: ID!) {
    productRecommendations(productId: $productId) { ...ProductCardFields }
  }
  ${productCardFragment}
`;

export const getShopQuery = /* GraphQL */ `
  query Shop {
    shop {
      name
      description
      privacyPolicy { handle title body url }
      refundPolicy { handle title body url }
      shippingPolicy { handle title body url }
      termsOfService { handle title body url }
      subscriptionPolicy { handle title body url }
    }
  }
`;

export const getCartQuery = /* GraphQL */ `
  query Cart($id: ID!) {
    cart(id: $id) { ...CartFields }
  }
  ${cartFragment}
`;

export const cartCreateMutation = /* GraphQL */ `
  mutation CartCreate($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart { ...CartFields }
      userErrors { field message }
    }
  }
  ${cartFragment}
`;

export const cartLinesAddMutation = /* GraphQL */ `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ...CartFields }
      userErrors { field message }
    }
  }
  ${cartFragment}
`;

export const cartLinesUpdateMutation = /* GraphQL */ `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ...CartFields }
      userErrors { field message }
    }
  }
  ${cartFragment}
`;

export const cartLinesRemoveMutation = /* GraphQL */ `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ...CartFields }
      userErrors { field message }
    }
  }
  ${cartFragment}
`;

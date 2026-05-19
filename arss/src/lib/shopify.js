import { MOCK_PRODUCTS, normalizeProduct } from './mockData'

const SHOPIFY_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN
const USE_MOCK = !SHOPIFY_DOMAIN || !STOREFRONT_TOKEN

async function shopifyFetch(query, variables = {}) {
  if (USE_MOCK) return null

  const response = await fetch(`https://${SHOPIFY_DOMAIN}/api/2024-04/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  })

  if (!response.ok) throw new Error(`Shopify API error: ${response.status}`)
  const json = await response.json()
  if (json.errors) throw new Error(json.errors[0].message)
  return json.data
}

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $after: String, $query: String) {
    products(first: $first, after: $after, query: $query) {
      pageInfo { hasNextPage endCursor }
      edges {
        node {
          id handle title vendor productType tags
          description
          priceRange {
            minVariantPrice { amount currencyCode }
          }
          images(first: 4) {
            edges { node { url altText } }
          }
          variants(first: 20) {
            edges {
              node {
                id title availableForSale
                price { amount currencyCode }
              }
            }
          }
        }
      }
    }
  }
`

const PRODUCT_BY_HANDLE_QUERY = `
  query GetProduct($handle: String!) {
    productByHandle(handle: $handle) {
      id handle title vendor productType tags
      description
      priceRange {
        minVariantPrice { amount currencyCode }
      }
      images(first: 8) {
        edges { node { url altText } }
      }
      variants(first: 20) {
        edges {
          node {
            id title availableForSale
            price { amount currencyCode }
          }
        }
      }
    }
  }
`

const CREATE_CART_MUTATION = `
  mutation CartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart {
        id checkoutUrl
        lines(first: 50) {
          edges {
            node {
              id quantity
              merchandise {
                ... on ProductVariant {
                  id title
                  product { title }
                  price { amount currencyCode }
                  image { url altText }
                }
              }
            }
          }
        }
        cost {
          totalAmount { amount currencyCode }
          subtotalAmount { amount currencyCode }
        }
      }
    }
  }
`

export async function getProducts({ first = 20, query = '' } = {}) {
  if (USE_MOCK) {
    return MOCK_PRODUCTS.map(normalizeProduct)
  }

  const data = await shopifyFetch(PRODUCTS_QUERY, { first, query })
  return data.products.edges.map(e => normalizeProduct(e.node))
}

export async function getProductByHandle(handle) {
  if (USE_MOCK) {
    const product = MOCK_PRODUCTS.find(p => p.handle === handle)
    if (!product) return null
    return normalizeProduct(product)
  }

  const data = await shopifyFetch(PRODUCT_BY_HANDLE_QUERY, { handle })
  if (!data?.productByHandle) return null
  return normalizeProduct(data.productByHandle)
}

export async function createShopifyCart(lines) {
  if (USE_MOCK) {
    return { checkoutUrl: '#', id: 'mock-cart' }
  }

  const data = await shopifyFetch(CREATE_CART_MUTATION, { lines })
  return data.cartCreate.cart
}

export function formatPrice(amount, currency = 'GBP') {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount)
}

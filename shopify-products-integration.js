import fetch from 'node-fetch';

// Shopify Store & API Credentials
const SHOPIFY_STORE = process.env.SHOPIFY_STORE; // e.g. "your-store.myshopify.com"
const SHOPIFY_ADMIN_API_ACCESS_TOKEN = process.env.SHOPIFY_ADMIN_API_ACCESS_TOKEN;

const SHOPIFY_API_ENDPOINT = `https://${SHOPIFY_STORE}/admin/api/2026-04`;

// Basic fetch wrapper for Shopify Admin API
async function shopifyRequest(path, method = 'GET', body = null) {
  const url = `${SHOPIFY_API_ENDPOINT}${path}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': SHOPIFY_ADMIN_API_ACCESS_TOKEN,
    },
  };
  if (body) options.body = JSON.stringify(body);
  const response = await fetch(url, options);
  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`Shopify API error: ${response.status} - ${errorData}`);
  }
  return await response.json();
}

// Create a product (title, description, price, image) in Shopify
export async function createProduct(product) {
  const productPayload = {
    product: {
      title: product.title,
      body_html: product.description,
      variants: [{ price: product.price }],
      images: product.image ? [{ src: product.image }] : [],
    },
  };

  const data = await shopifyRequest('/products.json', 'POST', productPayload);
  return data.product;
}

// Get list of products (will be limited or paginated)
export async function getProducts(limit = 10) {
  const data = await shopifyRequest(`/products.json?limit=${limit}`);
  return data.products;
}

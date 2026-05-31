import { NextResponse } from 'next/server';
import { createProduct, getProducts } from '../../../shopify-products-integration';

// POST creates 3 sample products (idempotent-ish, does not duplicate if run multiple times since no check - for simplicity)
export async function POST(request) {
  const sampleProducts = [
    {
      title: 'Bold Pop Coral Sneakers',
      description: '<p>Comfort meets style in these coral-themed sneakers.</p>',
      price: '79.99',
      image: 'https://cdn.shopify.com/s/files/1/0550/8471/4521/products/coral-sneakers.jpg',
    },
    {
      title: 'Electric Yellow Backpack',
      description: '<p>Carry your essentials with a burst of electric yellow.</p>',
      price: '49.50',
      image: 'https://cdn.shopify.com/s/files/1/0550/8471/4521/products/electric-yellow-backpack.jpg',
    },
    {
      title: 'Deep Navy Hoodie',
      description: '<p>Stay warm and stylish with this deep navy hoodie.</p>',
      price: '65.00',
      image: 'https://cdn.shopify.com/s/files/1/0550/8471/4521/products/deep-navy-hoodie.jpg',
    },
  ];

  const createdProducts = [];
  for (const p of sampleProducts) {
    try {
      const created = await createProduct(p);
      createdProducts.push(created);
    } catch (error) {
      console.error('Error creating product:', error);
    }
  }

  return NextResponse.json({ createdProducts });
}

// GET fetches the products from Shopify to display
export async function GET() {
  try {
    const products = await getProducts(3);
    return NextResponse.json({ products });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

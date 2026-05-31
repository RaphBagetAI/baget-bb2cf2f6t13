import { useEffect, useState } from 'react';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (res.ok) {
          setProducts(data.products);
        } else {
          setError(data.error || 'Failed to fetch products');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen bg-warm-white font-dm-sans p-6">
      <h1 className="text-deep-navy text-4xl font-bold mb-8 font-space-grotesk">
        bb2cf2f6T13 Storefront
      </h1>

      {loading && <p className="text-deep-navy">Loading products...</p>}
      {error && <p className="text-corail">Error: {error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map(product => (
          <div key={product.id} className="rounded-xl shadow-pop card p-4 bg-warm-white">
            {product.images && product.images[0] && (
              <img
                src={product.images[0].src}
                alt={product.title}
                className="rounded-xl mb-4 object-cover w-full h-48"
                loading="lazy"
              />
            )}
            <h2 className="text-coral text-xl font-semibold mb-2 font-space-grotesk">
              {product.title}
            </h2>
            <div
              className="text-deep-navy mb-4 text-sm"
              dangerouslySetInnerHTML={{ __html: product.body_html }}
            ></div>
            <p className="text-electric-yellow font-bold text-lg">${product.variants[0].price}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

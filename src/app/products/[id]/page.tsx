'use client';

import { products } from '@/data/products';
import { notFound } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === parseInt(params.id));
  const { addToCart } = useCart();

  if (!product) {
    notFound();
  }

  return (
    <main className="container mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <img src={product.image} alt={product.name} className="w-full h-auto object-cover rounded-lg" />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-500 text-2xl mb-4">${product.price.toFixed(2)}</p>
          <p className="mb-4">{product.description}</p>
          <button onClick={() => addToCart(product)} className="bg-blue-500 text-white px-4 py-2 rounded-lg">Add to Cart</button>
        </div>
      </div>
    </main>
  );
}

// src/features/products/pages/ProductDetails.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// import useProduct from '../hooks/useProduct';
import useProduct from "../../../hooks/useproduct"

export default function ProductDetails() {
  const { id } = useParams(); // route param
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);

  if (loading) return <div className="p-8">Loading product...</div>;
  if (error) return (
    <div className="p-8">
      <div>Failed to load product.</div>
      <button onClick={() => navigate(-1)} className="mt-3 px-3 py-1 border rounded">Go back</button>
    </div>
  );
  if (!product) return <div className="p-8">Product not found.</div>;

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <button onClick={() => navigate(-1)} className="mb-4 text-sm text-blue-600">← Back</button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <img src={product.images[0]} alt={product.name} className="w-full h-[400px] object-cover rounded" />
        </div>

        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <div className="mt-2 text-xl font-semibold">₹{product.price}</div>
          <p className="mt-4">{product.description ?? product.longDescription}</p>

          <div className="mt-6 flex gap-3">
            <button className="px-4 py-2 rounded bg-blue-600 text-white">Add to cart</button>
            <button className="px-4 py-2 rounded border">Wishlist</button>
          </div>
        </div>
      </div>
    </main>
  );
}

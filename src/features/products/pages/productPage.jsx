// src/features/products/pages/ProductsPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductList from './ProductList';
import useProducts from '../../../hooks/useProducts';

export default function ProductPage() {
  const [page, setPage] = useState(1);
  const { items, total, loading, error } = useProducts({ page, limit: 20, q: '' });
  const navigate = useNavigate();

  console.log('[Page ProductsPage] items prop from hook length:', items?.length, 'first:', items?.[0]);


  function handleOpen(product) {
    // navigate to details route
    navigate(`/products/${product.id || product._id}`);
  }

  function handleAddToCart(product) {
    // simple placeholder — implement cart later
    console.log('add to cart', product.id || product._id);
  }

  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <ProductList
        items={items}
        isLoading={loading}
        isError={!!error}
        onItemClick={handleOpen}
        onAddToCart={handleAddToCart}
      />

      {/* Basic pagination UI */}
      <div className="mt-6 flex items-center gap-3">
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>
        <div>Page {page}</div>
        <button onClick={() => setPage(p => p + 1)} disabled={items.length === 0}>
          Next
        </button>
        <div className="ml-auto">Total: {total}</div>
      </div>
    </section>
  );
}

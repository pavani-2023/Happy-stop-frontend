import React from 'react'
import ProductCard from '../components/ProductCard'

export default function ProductList({
  items = [],
  isLoading = false,
  isError = false,
  renderItem,
  onAddToCart,
  onItemClick
}) {
  console.log('[ProductList] items received:', items?.length, items?.[0] && Object.keys(items[0]));

  if (isLoading) return <div className="p-8">Loading products...</div>;
  if (isError) return <div className="p-8">Failed to load products.</div>;
  if (!items.length) return <div className="p-8">No products found.</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((p) => (
        <div key={p.id || p._id}>
          {renderItem ? renderItem(p) : (
            <ProductCard
              product={p}
              onClick={onItemClick}
              onAddToCart={onAddToCart}
            />
          )}
        </div>
      ))}
    </div>
  );
}
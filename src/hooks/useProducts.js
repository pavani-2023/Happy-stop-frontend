// src/features/products/hooks/useProducts.js
import { useEffect, useState} from 'react';
import { fetchProducts } from '../features/products/api/ProductsApi'; 



export default function useProducts({ page = 1, limit = 20, q = '' } = {}) {
  const [items, setItems] = useState([]);    // array of products
  const [total, setTotal] = useState(0);     // total count from API
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);




  useEffect(() => {
    let alive = true;            // simple guard to avoid state after unmount
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchProducts({ page, limit, q });
          // right after const res = await fetchProducts(...)
console.log('[HOOK useProducts] res =>', res);
console.log('[HOOK useProducts] setting items.length =>', (res?.items ?? res?.products ?? []).length);
        // fetchProducts (per last version I gave) returns { items: [...], total, ... }
        if (!alive) return;
        setItems(res.items ?? []);
        setTotal(res.total ?? 0);
      } catch (err) {
        if (!alive) return;
        setError(err);
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }
    load();
    return () => { alive = false; };
  }, [page, limit, q]);

  return { items, total, loading, error };
}


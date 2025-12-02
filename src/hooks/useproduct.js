// src/features/products/hooks/useProduct.js
import { useEffect, useState, useRef } from 'react';
import { fetchProductById } from '../features/products/api/ProductsApi';

export default function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    if (!id) {
      setProduct(null);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchProductById(id, { signal: controller.signal });
        if (!mountedRef.current || cancelled) return;
        setProduct(res);
      } catch (err) {
        if (!mountedRef.current || cancelled) return;
        if (err.name === 'CanceledError' || err.message === 'canceled') return;
        setError(err);
      } finally {
        if (mountedRef.current && !cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [id]);

  return { product, loading, error };
}

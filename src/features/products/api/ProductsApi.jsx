// src/features/products/api/productApi.jsx
import axios from "axios";

const API_BASE = "https://dummyjson.com/products";

/**
 * fetchProducts - returns { items: Array, total: number, skip, limit }
 * DummyJSON returns: { products: [...], total, skip, limit }
 */
export async function fetchProducts({ page = 1, limit = 20, q = "" } = {}) {
  const skip = Math.max(0, (page - 1) * limit);

  const res = await axios.get(API_BASE, { params: { limit, skip, q } });
  // inside fetchProducts, right after axios.get(...)
console.log('[API] fetchProducts response:', res?.data);

  // res.data looks like { products: [...], total: 194, skip: 0, limit: 30 }

  const api = res.data ?? {};
  console.log(api)

  return {
    items: api.products ?? [],
    total: api.total ?? 0,
    skip: api.skip ?? skip,
    limit: api.limit ?? limit,
    raw: api // optional, for debugging
  };
}

/**
 * fetchProductById - returns single product object
 */
export async function fetchProductById(id) {
  if (id == null) throw new Error("fetchProductById: id required");
  const res = await axios.get(`${API_BASE}/${id}`);
  return res.data; // the product object
}

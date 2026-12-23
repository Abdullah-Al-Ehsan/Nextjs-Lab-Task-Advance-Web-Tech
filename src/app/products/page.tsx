"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProductList from "@/custom_components/ProductList";
import { api, getErrorMessages, unwrap } from "@/lib/api";
import type { Product } from "../../Types/product";

const newestFirst = (list: Product[]) =>
  [...list].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt) || b.id - a.id);

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/products");
        const list = unwrap<Product[]>(res.data);
        setProducts(newestFirst(list));
        setCategories([...new Set(list.map((p) => p.category))]);
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleSearch(event: React.SyntheticEvent) {
    event.preventDefault();
    setLoading(true);
    setErrors([]);
    try {
      const text = keyword.trim();
      const res = text
        ? await api.get("/products/search", { params: { keyword: text } })
        : await api.get("/products");
      setProducts(newestFirst(unwrap<Product[]>(res.data)));
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>Products</h1>
      <Link href="/products/new">Add Product</Link>
      <form onSubmit={handleSearch}>
        <input aria-label="Search products" placeholder="Search..." value={keyword}
          onChange={(e) => setKeyword(e.target.value)} />
        <button type="submit">Search</button>
      </form>
      <p style={{ display: "flex", gap: "0.75rem" }}>
        {categories.map((category) => (
          <Link key={category} href={`/products/category/${encodeURIComponent(category)}`}>
            {category}
          </Link>
        ))}
      </p>
      <ProductList products={products} loading={loading} errors={errors} setProducts={setProducts} />
    </div>
  );
}
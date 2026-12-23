"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/custom_components/Button";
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link href="/products/new" className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark">
          Add Product
        </Link>
      </div>
      <form onSubmit={handleSearch} className="flex gap-2">
        <input aria-label="Search products" placeholder="Search..." value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white p-2 focus:ring-2 focus:ring-brand focus:outline-none dark:border-zinc-600 dark:bg-zinc-900" />
        <Button type="submit">Search</Button>
      </form>
      <p className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Link key={category} href={`/products/category/${encodeURIComponent(category)}`}
            className="rounded-full border border-zinc-300 px-3 py-1 text-sm hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-800">
            {category}
          </Link>
        ))}
      </p>
      <ProductList products={products} loading={loading} errors={errors} setProducts={setProducts} />
    </div>
  );
}
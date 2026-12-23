"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ProductList from "@/custom_components/ProductList";
import { api, getErrorMessages, unwrap } from "@/lib/api";
import type { Product } from "../../../../Types/product";

export default function CategoryPage() {
  const params = useParams<{ category: string }>();
  const category = decodeURIComponent(params.category);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/products/category/${encodeURIComponent(category)}`);
        setProducts(unwrap<Product[]>(res.data));
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [category]);

  return (
    <div>
      <h1 className="text-3xl font-bold">Category: {category}</h1>
      <Link href="/products" className="text-brand underline hover:text-brand-dark dark:text-teal-300">Back to products</Link>
      <ProductList products={products} loading={loading} errors={errors} setProducts={setProducts} />
    </div>
  );
}
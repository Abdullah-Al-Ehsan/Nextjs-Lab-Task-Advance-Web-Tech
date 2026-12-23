"use client";

import { useEffect, useState } from "react";
import ErrorAlert from "@/custom_components/ErrorAlert";
import { api, getErrorMessages, unwrap } from "@/lib/api";
import type { Product } from "../Types/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/products");
        setProducts(unwrap<Product[]>(res.data));
      } catch (error) {
        setErrors(getErrorMessages(error));
      }
    }
    load();
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold text-blue-600">Product Inventory</h1>
      <p>Keep track of everything in your store.</p>
      <ErrorAlert messages={errors} />
      {!products && errors.length === 0 && <p>Loading...</p>}
      {products && (
        <ul>
          <li>Total products: {products.length}</li>
          <li>Active products: {products.filter((p) => p.isActive).length}</li>
          <li>Total stock: {products.reduce((sum, p) => sum + p.stock, 0)}</li>
        </ul>
      )}
    </div>
  );
}
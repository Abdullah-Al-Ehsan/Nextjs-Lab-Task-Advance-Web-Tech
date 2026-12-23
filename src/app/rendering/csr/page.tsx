
"use client";

import { useEffect, useState } from "react";
import ErrorAlert from "@/custom_components/ErrorAlert";
import RenderInfo from "@/custom_components/RenderInfo";
import { api, getErrorMessages, unwrap } from "@/lib/api";
import type { Product } from "../../../Types/product";

export default function CsrPage() {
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
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">CSR</h1>
      <ErrorAlert messages={errors} />
      {!products && errors.length === 0 && <p>Loading...</p>}
      {products && (
        <>
          <RenderInfo label="Browser got the data at" />
          <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>
        </>
      )}
    </div>
  );
}
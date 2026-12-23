"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ErrorAlert from "@/custom_components/ErrorAlert";
import ProductForm, { type ProductFormValues } from "@/custom_components/ProductForm";
import { api, getErrorMessages, unwrap } from "@/lib/api";
import type { Product } from "../../../../Types/product";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [initial, setInitial] = useState<ProductFormValues | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/products/${id}`);
        const p = unwrap<Product>(res.data);
        setInitial({
          name: p.name,
          description: p.description ?? "",
          price: String(p.price),
          stock: String(p.stock),
          category: p.category,
          isActive: p.isActive,
        });
      } catch (error) {
        setErrors(getErrorMessages(error));
      }
    }
    load();
  }, [id]);

  async function replaceProduct(values: ProductFormValues) {
    setErrors([]);
    try {
      await api.put(`/products/${id}`, {
        name: values.name,
        description: values.description,
        price: Number(values.price),
        stock: Number(values.stock),
        category: values.category,
        isActive: values.isActive,
      });
      router.push(`/products/${id}`);
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Edit product</h1>
      <ErrorAlert messages={errors} />
      {initial && <ProductForm initialValues={initial} onSubmit={replaceProduct} submitLabel="Save changes" errors={errors} />}
      {!initial && errors.length === 0 && <p>Loading...</p>}
    </div>
  );
}
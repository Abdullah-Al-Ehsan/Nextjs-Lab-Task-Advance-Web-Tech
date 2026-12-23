"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ErrorAlert from "@/custom_components/ErrorAlert";
import ProductForm, { type ProductFormValues } from "@/custom_components/ProductForm";
import { api, getErrorMessages } from "@/lib/api";

const empty: ProductFormValues = { name: "", description: "", price: "", stock: "", category: "", isActive: true };

export default function NewProductPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);

  async function createProduct(values: ProductFormValues) {
    setErrors([]);
    try {
      await api.post("/products", {
        name: values.name,
        price: Number(values.price),
        category: values.category,
        isActive: values.isActive,
        ...(values.description && { description: values.description }),
        ...(values.stock !== "" && { stock: Number(values.stock) }),
      });
      router.push("/products");
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Add product</h1>
      <ErrorAlert messages={errors} />
      <ProductForm initialValues={empty} onSubmit={createProduct} submitLabel="Create product" errors={errors} />
    </div>
  );
}
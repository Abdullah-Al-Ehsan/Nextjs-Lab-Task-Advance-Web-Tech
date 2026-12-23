"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ErrorAlert from "@/custom_components/ErrorAlert";
import PriceStockForm from "@/custom_components/PriceStockForm";
import ToggleActiveButton from "@/custom_components/ToggleActiveButton";
import { api, getErrorMessages, unwrap } from "@/lib/api";
import type { Product } from "./../../../Types/product";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(unwrap<Product>(res.data));
      } catch (error) {
        setErrors(getErrorMessages(error));
      }
    }
    load();
  }, [id]);

  async function reload() {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(unwrap<Product>(res.data));
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  if (errors.length > 0) return <ErrorAlert messages={errors} />;
  if (!product) return <p>Loading...</p>;

  return (
    <div className="max-w-lg space-y-2">
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p>ID: {product.id}</p>
      <p>Description: {product.description ?? "No description"}</p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created: {new Date(product.createdAt).toLocaleDateString("en-GB")}</p>
      <p>Updated: {new Date(product.updatedAt).toLocaleDateString("en-GB")}</p>
      <ToggleActiveButton id={product.id} onToggled={setProduct} />
      <PriceStockForm key={product.updatedAt} product={product} onUpdated={reload} />
      <div className="flex gap-4 pt-2 text-brand underline dark:text-teal-300">
        <Link href={`/products/${product.id}/edit`} className="hover:text-brand-dark">Edit</Link>
        <Link href="/products" className="hover:text-brand-dark">Back to products</Link>
      </div>
    </div>
  );
}
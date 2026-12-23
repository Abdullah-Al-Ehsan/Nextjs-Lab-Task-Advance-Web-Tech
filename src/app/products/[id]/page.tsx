"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ErrorAlert from "@/custom_components/ErrorAlert";
import { api, getErrorMessages, unwrap } from "@/lib/api";
import type { Product } from "../../../Types/product";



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

  if (errors.length > 0) return <ErrorAlert messages={errors} />;
  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>ID: {product.id}</p>
      <p>Description: {product.description ?? "No description"}</p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created: {new Date(product.createdAt).toLocaleDateString("en-GB")}</p>
      <p>Updated: {new Date(product.updatedAt).toLocaleDateString("en-GB")}</p>
      <Link href="/products">Back to products</Link>
    </div>
  );
}
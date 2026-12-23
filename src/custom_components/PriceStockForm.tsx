"use client";

import { useState } from "react";
import ErrorAlert from "./ErrorAlert";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "../Types/product";

type Props = { product: Product; onUpdated: () => Promise<void> };

export default function PriceStockForm({ product, onUpdated }: Props) {
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [errors, setErrors] = useState<string[]>([]);

  async function handleSubmit(event: React.SyntheticEvent) {
    event.preventDefault();
    setErrors([]);
    try {
      await api.patch(`/products/${product.id}`, { price: Number(price), stock: Number(stock) });
      await onUpdated();
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <ErrorAlert messages={errors} />
      <label>Price <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} /></label>
      <label> Stock <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} /></label>
      <button type="submit">Update</button>
    </form>
  );
}
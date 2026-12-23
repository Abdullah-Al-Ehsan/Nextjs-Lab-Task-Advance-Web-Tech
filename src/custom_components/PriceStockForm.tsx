"use client";

import { useState } from "react";
import Button from "./Button";
import ErrorAlert from "./ErrorAlert";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "../Types/product";

type Props = { product: Product; onUpdated: () => Promise<void> };

const input = "mt-1 block w-full rounded-lg border border-zinc-300 bg-white p-2 focus:ring-2 focus:ring-brand focus:outline-none dark:border-zinc-600 dark:bg-zinc-900";

export default function PriceStockForm({ product, onUpdated }: Props) {
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const invalid = (field: string) =>
    errors.some((m) => m.toLowerCase().startsWith(field)) ? "border-red-500 dark:border-red-500" : "";

  async function handleSubmit(event: React.SyntheticEvent) {
    event.preventDefault();
    setErrors([]);
    setSaving(true);
    try {
      await api.patch(`/products/${product.id}`, { price: Number(price), stock: Number(stock) });
      await onUpdated();
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <ErrorAlert messages={errors} />
      <div className="grid gap-3 sm:grid-cols-2">
        <label>Price
          <input type="number" className={`${input} ${invalid("price")}`} value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
        <label>Stock
          <input type="number" className={`${input} ${invalid("stock")}`} value={stock} onChange={(e) => setStock(e.target.value)} />
        </label>
      </div>
      <Button type="submit" disabled={saving}>Update</Button>
    </form>
  );
}
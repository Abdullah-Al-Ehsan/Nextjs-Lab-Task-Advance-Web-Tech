"use client";

import { useState } from "react";
import Button from "./Button";

export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

type Props = {
  initialValues: ProductFormValues;
  onSubmit: (values: ProductFormValues) => Promise<void>;
  submitLabel: string;
  errors: string[];
};

const fields = [
  { key: "name", label: "Name", type: "text" },
  { key: "description", label: "Description (optional)", type: "text" },
  { key: "price", label: "Price", type: "number" },
  { key: "stock", label: "Stock (optional)", type: "number" },
  { key: "category", label: "Category", type: "text" },
] as const;

export default function ProductForm({ initialValues, onSubmit, submitLabel, errors }: Props) {
  const [values, setValues] = useState(initialValues);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.SyntheticEvent) {
    event.preventDefault();
    setSaving(true);
    await onSubmit(values); // the page handles errors with try/catch
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-lg space-y-4">
      {fields.map((field) => {
        const invalid = errors.some((m) => m.toLowerCase().startsWith(field.key));
        return (
          <div key={field.key}>
            <label htmlFor={field.key} className="mb-1 block text-sm font-medium">{field.label}</label>
            <input id={field.key} type={field.type} value={values[field.key]} aria-invalid={invalid}
              onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
              className={`w-full rounded-lg border bg-white p-2 focus:ring-2 focus:ring-brand focus:outline-none dark:bg-zinc-900 ${invalid ? "border-red-500" : "border-zinc-300 dark:border-zinc-600"}`} />
          </div>
        );
      })}
      <label className="flex items-center gap-2">
        <input type="checkbox" className="size-4 accent-brand" checked={values.isActive}
          onChange={(e) => setValues({ ...values, isActive: e.target.checked })} /> Active
      </label>
      <Button type="submit" disabled={saving}>{saving ? "Saving..." : submitLabel}</Button>
    </form>
  );
}
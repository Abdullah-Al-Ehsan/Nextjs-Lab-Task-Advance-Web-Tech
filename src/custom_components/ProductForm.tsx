"use client";

import { useState } from "react";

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
};

const fields = [
  { key: "name", label: "Name", type: "text" },
  { key: "description", label: "Description (optional)", type: "text" },
  { key: "price", label: "Price", type: "number" },
  { key: "stock", label: "Stock (optional)", type: "number" },
  { key: "category", label: "Category", type: "text" },
] as const;

export default function ProductForm({ initialValues, onSubmit, submitLabel }: Props) {
  const [values, setValues] = useState(initialValues);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.SyntheticEvent) {
    event.preventDefault();
    setSaving(true);
    await onSubmit(values);
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {fields.map((field) => (
        <p key={field.key}>
          <label htmlFor={field.key}>{field.label}</label><br />
          <input id={field.key} type={field.type} value={values[field.key]}
            onChange={(e) => setValues({ ...values, [field.key]: e.target.value })} />
        </p>
      ))}
      <label>
        <input type="checkbox" checked={values.isActive}
          onChange={(e) => setValues({ ...values, isActive: e.target.checked })} /> Active
      </label>
      <p><button type="submit" disabled={saving}>{saving ? "Saving..." : submitLabel}</button></p>
    </form>
  );
}
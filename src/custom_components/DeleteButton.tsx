"use client";

import { api, getErrorMessages } from "@/lib/api";

type Props = { id: number; name: string; onDeleted: (id: number) => void };

export default function DeleteButton({ id, name, onDeleted }: Props) {
  async function remove() {
    if (!confirm(`Delete ${name}?`)) return;
    try {
      await api.delete(`/products/${id}`);
      onDeleted(id);
    } catch (error) {
      alert(getErrorMessages(error).join("\n"));
    }
  }

  return <button type="button" onClick={remove}>Delete</button>;
}
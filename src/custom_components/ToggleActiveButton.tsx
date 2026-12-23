"use client";

import Button from "./Button";
import { api, getErrorMessages, unwrap } from "@/lib/api";
import type { Product } from "../Types/product";

type Props = { id: number; onToggled: (product: Product) => void };

export default function ToggleActiveButton({ id, onToggled }: Props) {
  async function toggle() {
    try {
      await api.patch(`/products/${id}/toggle`);
      const res = await api.get(`/products/${id}`);
      onToggled(unwrap<Product>(res.data));
    } catch (error) {
      alert(getErrorMessages(error).join("\n"));
    }
  }

  return <Button variant="secondary" onClick={toggle}>Toggle Active</Button>;
}
import ErrorAlert from "./ErrorAlert";
import { api, getErrorMessages, unwrap } from "@/lib/api";
import type { Product } from "../Types/product";

export default async function ProductNames() {
  let products: Product[] = [];
  let errors: string[] = [];

  try {
    const res = await api.get("/products");
    products = unwrap<Product[]>(res.data);
  } catch (error) {
    errors = getErrorMessages(error);
  }

  if (errors.length > 0) return <ErrorAlert messages={errors} />;
  return <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;
}
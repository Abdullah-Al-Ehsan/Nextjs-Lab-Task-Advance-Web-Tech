import Link from "next/link";
import type { Product } from "../Types/product";
import DeleteButton from "./DeleteButton";
import ToggleActiveButton from "./ToggleActiveButton";

type Props = {
  product: Product;
  onToggled: (product: Product) => void;
  onDeleted: (id: number) => void;
};

export default function ProductCard({ product, onToggled, onDeleted }: Props) {
  return (
    <article className={`flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 ${product.isActive ? "" : "opacity-60"}`}>
      <h2 className="text-xl font-bold">{product.name}</h2>
      <div className="flex flex-wrap gap-2 text-xs font-medium">
        <span className={`rounded-full px-2 py-1 ${product.isActive ? "bg-green-100 text-green-800" : "bg-zinc-200 text-zinc-700"}`}>
          {product.isActive ? "Active" : "Inactive"}
        </span>
        {product.stock < 10 && <span className="rounded-full bg-red-100 px-2 py-1 text-red-800">Low stock</span>}
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{product.description || "No description"}</p>
      <p>Category: {product.category}</p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
        <Link className="mr-auto text-brand underline hover:text-brand-dark dark:text-teal-300" href={`/products/${product.id}`}>
          View details
        </Link>
        <ToggleActiveButton id={product.id} onToggled={onToggled} />
        <DeleteButton id={product.id} name={product.name} onDeleted={onDeleted} />
      </div>
    </article>
  );
}
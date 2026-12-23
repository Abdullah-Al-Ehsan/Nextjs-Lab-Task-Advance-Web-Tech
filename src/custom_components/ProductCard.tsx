
import Link from "next/link";
import type { Product } from "../Types/product";
import styles from "./ProductCard.module.css";
import ToggleActiveButton from "./ToggleActiveButton";
import DeleteButton from "./DeleteButton";

type Props = {
  product: Product;
  onToggled: (product: Product) => void;
  onDeleted: (id: number) => void;
};

export default function ProductCard({ product, onToggled, onDeleted }: Props) {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link className={styles.link} href={`/products/${product.id}`}>View details</Link>
      <ToggleActiveButton id={product.id} onToggled={onToggled} />
      <DeleteButton id={product.id} name={product.name} onDeleted={onDeleted} />
    </article>
  );
}
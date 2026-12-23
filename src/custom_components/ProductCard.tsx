import Link from "next/link";
import type { Product } from "../Types/product";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link className={styles.link} href={`/products/${product.id}`}>View details</Link>
    </article>
  );
}

import ProductCard from "./ProductCard";
import styles from "./ProductCard.module.css";
import ErrorAlert from "./ErrorAlert";
import type { Product } from "../Types/product";

type Props = { products: Product[]; loading: boolean; errors: string[] };

export default function ProductList({ products, loading, errors }: Props) {
  if (loading) return <p>Loading...</p>;
  if (errors.length > 0) return <ErrorAlert messages={errors} />;
  if (products.length === 0) return <p>No products yet</p>;

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
import ProductCard from "./ProductCard";
import styles from "./ProductCard.module.css";
import ErrorAlert from "./ErrorAlert";
import type { Product } from "../Types/product";

type Props = {
  products: Product[];
  loading: boolean;
  errors: string[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
};

export default function ProductList({ products, loading, errors, setProducts }: Props) {
  function replace(updated: Product) {
    setProducts((list) => list.map((p) => (p.id === updated.id ? updated : p)));
  }
  function removeFromList(id: number) {
    setProducts((list) => list.filter((p) => p.id !== id));
  }

  if (loading) return <p>Loading...</p>;
  if (errors.length > 0) return <ErrorAlert messages={errors} />;
  if (products.length === 0) return <p>No products yet</p>;

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onToggled={replace} onDeleted={removeFromList} />
      ))}
    </div>
  );
}
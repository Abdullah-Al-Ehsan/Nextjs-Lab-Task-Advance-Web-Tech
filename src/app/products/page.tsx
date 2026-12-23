
import ProductCard from "@/custom_components/ProductCard";
import styles from "@/custom_components/ProductCard.module.css";
import { products } from "../../Data/products";

export default function ProductsPage() {
  return (
    <div>
      <h1>Products</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
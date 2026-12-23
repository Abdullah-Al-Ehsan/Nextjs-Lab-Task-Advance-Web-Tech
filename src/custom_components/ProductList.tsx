import ProductCard from "./ProductCard";
import ErrorAlert from "./ErrorAlert";
import Skeletons from "./Skeletons";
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

  if (loading) return <Skeletons />;
  if (errors.length > 0) return <ErrorAlert messages={errors} />;
  if (products.length === 0) return <p>No products yet</p>;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onToggled={replace} onDeleted={removeFromList} />
      ))}
    </div>
  );
}
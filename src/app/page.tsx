import { products } from "../Data/products";

export default function HomePage() {
  const activeCount = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div>
      <h1>Product Inventory</h1>
      <p>Keep track of everything in your store.</p>
      <ul>
        <li>Total products: {products.length}</li>
        <li>Active products: {activeCount}</li>
        <li>Total stock: {totalStock}</li>
      </ul>
    </div>
  );
}
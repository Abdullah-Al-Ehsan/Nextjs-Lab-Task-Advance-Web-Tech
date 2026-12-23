
import type { Product } from "../Types/product";

const date = "2026-01-15T10:00:00.000Z";
const base = { isActive: true, createdAt: date, updatedAt: date };

export const products: Product[] = [
  { ...base, id: 1, name: "iPhone 15", description: "Apple smartphone", price: 999.99, stock: 25, category: "Electronics" },
  { ...base, id: 2, name: "Laptop", description: "14 inch laptop", price: 1200, stock: 8, category: "Electronics" },
  { ...base, id: 3, name: "Office Chair", description: "Comfortable chair", price: 150, stock: 40, category: "Furniture" },
  { ...base, id: 4, name: "Desk", description: null, price: 220, stock: 12, category: "Furniture" },
  { ...base, id: 5, name: "Notebook", description: "200 pages", price: 3.5, stock: 500, category: "Stationery" },
  { ...base, id: 6, name: "Old Printer", description: "Discontinued model", price: 80, stock: 2, category: "Electronics", isActive: false },
];
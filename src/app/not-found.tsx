import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 className="text-3xl font-bold">404 - Page not found</h1>
      <Link href="/products" className="text-brand underline hover:text-brand-dark dark:text-teal-300">Back to products</Link>
    </div>
  );
}
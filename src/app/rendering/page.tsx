import Link from "next/link";

export default function RenderingPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Rendering</h1>
      <ul className="space-y-2 text-brand underline dark:text-teal-300">
        {["csr", "ssr", "ssg"].map((mode) => (
          <li key={mode}>
            <Link href={`/rendering/${mode}`} className="hover:text-brand-dark">{mode.toUpperCase()}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
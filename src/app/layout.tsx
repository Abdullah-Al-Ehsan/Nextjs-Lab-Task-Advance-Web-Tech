import type { Metadata } from "next";
import Navbar from "@/custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Inventory",
  description: "A dashboard to manage products",
};

const themeScript = `try { if (localStorage.getItem("theme") === "dark") document.documentElement.classList.add("dark") } catch {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Navbar />
        <main className="mx-auto max-w-6xl space-y-4 px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
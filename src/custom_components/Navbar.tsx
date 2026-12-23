"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/rendering", label: "Rendering" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b border-zinc-200 dark:border-zinc-700">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 p-4">
        <span className="mr-auto font-bold text-brand dark:text-teal-300">Inventory</span>
        <ThemeToggle />
        <Button variant="secondary" className="sm:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          Menu
        </Button>
        <ul className={`${open ? "flex" : "hidden"} order-last w-full flex-col gap-1 sm:order-none sm:flex sm:w-auto sm:flex-row`}>
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${active ? "font-bold text-brand dark:text-teal-300" : ""}`}>
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
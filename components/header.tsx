"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

const item =
  "block px-2 py-2.5 text-muted transition-colors hover:text-ink aria-[current=page]:text-ink max-[400px]:px-1.5 max-[400px]:text-[0.9375rem] sm:px-3.5";

export function Header() {
  const pathname = usePathname();
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          aria-label="Eto Olei, home"
          className="py-2 text-lg font-semibold tracking-tight whitespace-nowrap"
        >
          Eto<span className="max-sm:hidden"> Olei</span>
        </Link>
        <nav aria-label="Main" className="flex items-center">
          <ul className="flex">
            <li>
              <Link href="/projects" aria-current={current("/projects")} className={item}>
                Projects
              </Link>
            </li>
            <li>
              <Link href="/about" aria-current={current("/about")} className={item}>
                About
              </Link>
            </li>
            <li>
              <a href={site.cv} className={item}>
                CV
              </a>
            </li>
            <li>
              <Link href="/#contact" className={item}>
                Contact
              </Link>
            </li>
          </ul>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

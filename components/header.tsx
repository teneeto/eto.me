"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

const pages = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
] as const;

const item =
  "block px-1.5 py-2.5 font-semibold underline-offset-[0.35em] decoration-2 hover:underline max-[400px]:px-1 max-[400px]:text-[0.9375rem] sm:px-3";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="mx-auto max-w-[76rem] px-3 sm:px-6">
        <div className="header-card py-1 pr-1.5 pl-3.5 sm:pl-5">
          <Link
            href="/"
            aria-label="Eto Olei, home"
            className="py-1.5 font-display text-2xl whitespace-nowrap"
          >
            Eto<span className="max-sm:hidden"> Olei</span>
          </Link>
          <nav aria-label="Main" className="flex items-center">
            <ul className="flex">
              {pages.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    className={`${item} aria-[current=page]:underline`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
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
      </div>
    </header>
  );
}

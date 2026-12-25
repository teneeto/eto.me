import Link from "next/link";
import { site } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "CV", href: site.cv },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <Link
          href="/#main"
          aria-label="Eto Olei, back to the top"
          className="py-2 text-lg font-semibold tracking-tight whitespace-nowrap"
        >
          Eto<span className="max-sm:hidden"> Olei</span>
        </Link>
        <nav aria-label="Main" className="flex items-center">
          <ul className="flex">
            {links.map(({ label, href }) => (
              <li key={label}>
                {/* Plain links: every target is a place on this page or a file. */}
                <a
                  href={href}
                  className="block px-2 py-2.5 text-muted transition-colors hover:text-ink max-[400px]:px-1.5 max-[400px]:text-[0.9375rem] sm:px-3.5"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

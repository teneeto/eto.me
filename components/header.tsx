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
    <header className="flex items-center justify-between gap-3">
      <Link href="/#main" className="py-2 font-semibold max-[400px]:sr-only">
        {site.name}
      </Link>
      <nav
        aria-label="Main"
        className="flex items-center gap-x-4 max-[400px]:w-full max-[400px]:justify-between max-[400px]:gap-x-1 sm:gap-x-6"
      >
        {links.map(({ label, href }) => (
          <a key={label} href={href} className="py-2 text-muted transition-colors hover:text-ink">
            {label}
          </a>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}

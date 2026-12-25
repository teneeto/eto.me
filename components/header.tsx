import Link from "next/link";

const pages = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
] as const;

export function Header({ current }: { current?: "/projects" | "/about" }) {
  return (
    <header className="shell flex items-center justify-between gap-4 py-4 sm:py-6">
      <Link
        href="/"
        className="py-2 text-xl font-extrabold whitespace-nowrap [font-stretch:118%] sm:text-2xl"
      >
        Eto Olei
      </Link>
      <nav aria-label="Main">
        <ul className="-mr-2 flex sm:gap-3">
          {pages.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={href === current ? "page" : undefined}
                className="block px-2 py-2.5 font-medium decoration-2 underline-offset-[0.35em] hover:underline aria-[current=page]:underline sm:px-3"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

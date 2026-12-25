import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-aubergine text-paper">
      <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <Link href="/projects" className="link block py-2">
              Projects
            </Link>
          </li>
          <li>
            <Link href="/about" className="link block py-2">
              About
            </Link>
          </li>
          <li>
            <a href={site.cv} className="link block py-2">
              CV
            </a>
          </li>
          {site.social.map(({ label, href }) => (
            <li key={href}>
              <a href={href} rel="me noopener" className="link block py-2">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8">
        <p className="text-muted">
          © {new Date().getFullYear()} {site.fullName}
        </p>
        <ul className="flex gap-x-6">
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

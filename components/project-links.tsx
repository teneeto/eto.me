import type { Project } from "@/lib/projects";

export function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-x-6">
      {project.links.map(({ label, href }) => (
        <li key={href}>
          <a href={href} aria-label={`${project.name}: ${label}`} className="link block py-2 font-semibold">
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

import Image from "next/image";
import type { Project } from "@/lib/projects";
import { ProjectLinks } from "./project-links";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="grid items-center gap-6 md:grid-cols-[1.25fr_1fr] md:gap-12 md:even:grid-cols-[1fr_1.25fr] md:even:[&>img]:order-last">
      <Image
        src={project.image}
        alt={project.imageAlt}
        width={1280}
        height={726}
        sizes="(min-width: 1248px) 620px, (min-width: 768px) 52vw, 90vw"
        className="h-auto w-full rounded-2xl border-2 border-(--line)"
      />
      <div>
        <h3 className="text-[1.75rem]">{project.name}</h3>
        <p className="mt-1 text-muted">{project.role}</p>
        <p className="mt-4 max-w-[38rem]">{project.summary}</p>
        <p className="mt-3 text-[0.9375rem] text-muted">{project.stack.join(", ")}</p>
        <div className="mt-3">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
